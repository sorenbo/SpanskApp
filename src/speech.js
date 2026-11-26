import { getCachedAudio, getSetting, putCachedAudio } from './db.js';

const GEMINI_INTERACTIONS_URL = 'https://generativelanguage.googleapis.com/v1beta/interactions';

export const ADULT_VOICES = [
  { id: 'Gacrux', label: 'Gacrux (Voksen kvinde, moden og klar)' },
  { id: 'Sulafat', label: 'Sulafat (Voksen kvinde, varm og rolig)' },
  { id: 'Kore', label: 'Kore (Voksen kvinde, fast og professionel)' },
  { id: 'Orus', label: 'Orus (Voksen mand, fast og naturlig)' },
  { id: 'Charon', label: 'Charon (Voksen mand, rolig og informativ)' },
  { id: 'Schedar', label: 'Schedar (Voksen mand, afbalanceret)' }
];

let currentAudio = null;

export function stopAllAudio() {
  if (currentAudio) {
    try {
      currentAudio.pause();
      currentAudio.currentTime = 0;
    } catch (_) {}
    currentAudio = null;
  }
  if ('speechSynthesis' in window) {
    try {
      window.speechSynthesis.cancel();
    } catch (_) {}
  }
}

function extractTextFromInteraction(data) {
  if (!data) return '';
  if (typeof data.output_text === 'string') return data.output_text;
  const steps = data.steps || [];
  let text = '';
  for (const step of steps) {
    if (step.type === 'model_output' && Array.isArray(step.content)) {
      for (const block of step.content) {
        if (block.type === 'text' && block.text) {
          text += block.text;
        }
      }
    }
  }
  return text.trim();
}

function extractAudioFromInteraction(data) {
  const steps = data?.steps || [];
  for (let i = steps.length - 1; i >= 0; i--) {
    const step = steps[i];
    if (step.type === 'model_output' && Array.isArray(step.content)) {
      for (let j = step.content.length - 1; j >= 0; j--) {
        const block = step.content[j];
        if (block.type === 'audio' && block.data) {
          return {
            data: block.data,
            mimeType: block.mime_type || 'audio/wav'
          };
        }
      }
    }
  }
  return null;
}

function playBase64Audio(base64, mimeType = 'audio/wav', rate = 1.0) {
  return new Promise((resolve, reject) => {
    stopAllAudio();
    const binary = atob(base64);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
    const blob = new Blob([bytes], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const audio = new Audio(url);
    audio.playbackRate = rate;
    currentAudio = audio;
    audio.onended = () => {
      URL.revokeObjectURL(url);
      if (currentAudio === audio) currentAudio = null;
      resolve();
    };
    audio.onerror = (e) => {
      URL.revokeObjectURL(url);
      if (currentAudio === audio) currentAudio = null;
      reject(e);
    };
    audio.play().catch(reject);
  });
}

function pickBestMexicanBrowserVoice() {
  if (!('speechSynthesis' in window)) return null;
  const voices = window.speechSynthesis.getVoices() || [];
  const esMX = voices.filter((v) => v.lang.toLowerCase() === 'es-mx');
  // Prefer non-novelty adult voices like Paulina, Juan, Angelica, Monica, Sabina, Raul
  const preferredNames = ['paulina', 'juan', 'raul', 'angelica', 'sabina', 'google español de estados unidos', 'paloma', 'dalia', 'jorge'];
  for (const name of preferredNames) {
    const match = esMX.find((v) => v.name.toLowerCase().includes(name));
    if (match) return match;
  }
  if (esMX.length) return esMX[0];
  const esLatam = voices.find((v) => /es-(419|us|co|ar|cl|pe)/i.test(v.lang));
  if (esLatam) return esLatam;
  return voices.find((v) => v.lang.toLowerCase().startsWith('es')) || null;
}

function speakWithBrowserTTS(text, rate = 1.0) {
  return new Promise((resolve) => {
    stopAllAudio();
    if (!('speechSynthesis' in window)) {
      resolve({ engine: 'none' });
      return;
    }
    const utter = new SpeechSynthesisUtterance(text);
    const voice = pickBestMexicanBrowserVoice();
    if (voice) utter.voice = voice;
    utter.lang = voice?.lang || 'es-MX';
    utter.rate = Math.max(0.7, Math.min(1.2, rate * 0.96));
    utter.pitch = 0.96; // Undgå skinger/barnlig stemme
    utter.onend = () => resolve({ engine: 'browser', voice: voice?.name || 'es-MX' });
    utter.onerror = () => resolve({ engine: 'browser', voice: voice?.name || 'es-MX' });
    window.speechSynthesis.speak(utter);
  });
}

export async function speakSpanish(text, { voice = null, rate = null, style = null } = {}) {
  const apiKey = (await getSetting('geminiApiKey', '')).trim();
  const chosenVoice = voice || (await getSetting('ttsVoice', 'Gacrux')) || 'Gacrux';
  const playbackRate = rate ?? (await getSetting('speechSpeed', 1.0)) ?? 1.0;

  if (!apiKey) {
    return speakWithBrowserTTS(text, playbackRate);
  }

  const cacheKey = `single:${chosenVoice}:${text}`;
  const cached = await getCachedAudio(cacheKey);
  if (cached?.base64) {
    await playBase64Audio(cached.base64, cached.mimeType, playbackRate);
    return { engine: 'gemini-cache', voice: chosenVoice };
  }

  try {
    const res = await fetch(GEMINI_INTERACTIONS_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-goog-api-key': apiKey
      },
      body: JSON.stringify({
        model: 'gemini-3.8-flash-tts',
        input: [
          {
            type: 'user_input',
            content: [
              {
                type: 'text',
                text,
                annotations: [
                  {
                    type: 'speech_metadata',
                    style:
                      style ||
                      'Adult Mexican Spanish speaker, natural everyday conversational pace, warm, respectful and clear articulation'
                  }
                ]
              }
            ]
          }
        ],
        response_format: { type: 'audio' },
        generation_config: {
          speech_config: [{ voice: chosenVoice }]
        }
      })
    });

    if (!res.ok) {
      throw new Error(`TTS HTTP ${res.status}`);
    }
    const json = await res.json();
    const audio = extractAudioFromInteraction(json);
    if (!audio?.data) throw new Error('Intet lydoutput fra Gemini TTS');

    await putCachedAudio(cacheKey, audio.mimeType, audio.data);
    await playBase64Audio(audio.data, audio.mimeType, playbackRate);
    return { engine: 'gemini', voice: chosenVoice };
  } catch (err) {
    console.warn('Gemini TTS fallback til browser:', err);
    return speakWithBrowserTTS(text, playbackRate);
  }
}

export async function speakDialogue(turns, { rate = null } = {}) {
  const apiKey = (await getSetting('geminiApiKey', '')).trim();
  const voiceFemale = (await getSetting('ttsVoice', 'Gacrux')) || 'Gacrux';
  const voiceMale = (await getSetting('ttsVoice2', 'Orus')) || 'Orus';
  const playbackRate = rate ?? (await getSetting('speechSpeed', 1.0)) ?? 1.0;

  if (!apiKey) {
    for (const turn of turns) {
      await speakWithBrowserTTS(turn.es, playbackRate);
    }
    return { engine: 'browser' };
  }

  const speakersMap = new Map();
  for (const t of turns) {
    if (!speakersMap.has(t.speaker)) {
      speakersMap.set(t.speaker, t.gender === 'male' ? voiceMale : voiceFemale);
    }
  }
  const speakerConfigs = Array.from(speakersMap.entries()).map(([speaker, voice]) => ({
    speaker,
    voice
  }));

  const cacheKey = `dlg:${speakerConfigs.map((s) => `${s.speaker}=${s.voice}`).join(',')}:${turns.map((t) => t.es).join('|')}`;
  const cached = await getCachedAudio(cacheKey);
  if (cached?.base64) {
    await playBase64Audio(cached.base64, cached.mimeType, playbackRate);
    return { engine: 'gemini-cache' };
  }

  try {
    const content = turns.map((t) => ({
      type: 'text',
      text: t.es,
      annotations: [
        {
          type: 'speech_metadata',
          speaker: t.speaker,
          style:
            t.gender === 'male'
              ? 'Adult Mexican man speaking naturally in an everyday conversation, calm and clear'
              : 'Adult Mexican woman speaking naturally in an everyday conversation, warm and clear'
        }
      ]
    }));

    const res = await fetch(GEMINI_INTERACTIONS_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-goog-api-key': apiKey
      },
      body: JSON.stringify({
        model: 'gemini-3.8-flash-tts',
        input: [{ type: 'user_input', content }],
        response_format: { type: 'audio' },
        generation_config: {
          speech_config: { speakers: speakerConfigs }
        }
      })
    });

    if (!res.ok) throw new Error(`Multi-TTS HTTP ${res.status}`);
    const json = await res.json();
    const audio = extractAudioFromInteraction(json);
    if (!audio?.data) throw new Error('Intet dialog-lydoutput');

    await putCachedAudio(cacheKey, audio.mimeType, audio.data);
    await playBase64Audio(audio.data, audio.mimeType, playbackRate);
    return { engine: 'gemini' };
  } catch (err) {
    console.warn('Gemini Dialogue TTS fallback:', err);
    for (const turn of turns) {
      await speakWithBrowserTTS(turn.es, playbackRate);
    }
    return { engine: 'browser' };
  }
}

// ================= MICROPHONE RECORDING + WAV ENCODING =================
function audioBufferToWavBase64(audioBuffer) {
  const numChannels = 1;
  const targetRate = 16000;
  const sourceRate = audioBuffer.sampleRate;
  const sourceData = audioBuffer.getChannelData(0);

  // Downsample to 16kHz mono for compact upload
  const ratio = sourceRate / targetRate;
  const newLength = Math.max(1, Math.floor(sourceData.length / ratio));
  const samples = new Int16Array(newLength);
  for (let i = 0; i < newLength; i++) {
    const srcIdx = Math.min(sourceData.length - 1, Math.floor(i * ratio));
    const s = Math.max(-1, Math.min(1, sourceData[srcIdx]));
    samples[i] = s < 0 ? s * 0x8000 : s * 0x7fff;
  }

  const buffer = new ArrayBuffer(44 + samples.length * 2);
  const view = new DataView(buffer);
  const writeStr = (offset, str) => {
    for (let i = 0; i < str.length; i++) view.setUint8(offset + i, str.charCodeAt(i));
  };

  writeStr(0, 'RIFF');
  view.setUint32(4, 36 + samples.length * 2, true);
  writeStr(8, 'WAVE');
  writeStr(12, 'fmt ');
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true);
  view.setUint16(22, numChannels, true);
  view.setUint32(24, targetRate, true);
  view.setUint32(28, targetRate * numChannels * 2, true);
  view.setUint16(32, numChannels * 2, true);
  view.setUint16(34, 16, true);
  writeStr(36, 'data');
  view.setUint32(40, samples.length * 2, true);

  let offset = 44;
  for (let i = 0; i < samples.length; i++, offset += 2) {
    view.setInt16(offset, samples[i], true);
  }

  const bytes = new Uint8Array(buffer);
  let binary = '';
  const chunk = 0x8000;
  for (let i = 0; i < bytes.length; i += chunk) {
    binary += String.fromCharCode.apply(null, bytes.subarray(i, i + chunk));
  }
  return btoa(binary);
}

async function blobToBase64(blob) {
  const arr = await blob.arrayBuffer();
  const bytes = new Uint8Array(arr);
  let binary = '';
  const chunk = 0x8000;
  for (let i = 0; i < bytes.length; i += chunk) {
    binary += String.fromCharCode.apply(null, bytes.subarray(i, i + chunk));
  }
  return btoa(binary);
}

export class VoiceRecorder {
  constructor() {
    this.mediaRecorder = null;
    this.stream = null;
    this.chunks = [];
    this.recognition = null;
    this.browserTranscript = '';
  }

  async start() {
    this.chunks = [];
    this.browserTranscript = '';

    if (!navigator.mediaDevices?.getUserMedia) {
      throw new Error('Mikrofon understøttes ikke i denne browser (kræver HTTPS eller localhost).');
    }
    this.stream = await navigator.mediaDevices.getUserMedia({
      audio: { echoCancellation: true, noiseSuppression: true }
    });

    const preferredTypes = ['audio/webm;codecs=opus', 'audio/webm', 'audio/mp4', 'audio/ogg'];
    let mimeType = '';
    for (const t of preferredTypes) {
      if (window.MediaRecorder && MediaRecorder.isTypeSupported(t)) {
        mimeType = t;
        break;
      }
    }

    this.mediaRecorder = mimeType
      ? new MediaRecorder(this.stream, { mimeType })
      : new MediaRecorder(this.stream);

    this.mediaRecorder.ondataavailable = (e) => {
      if (e.data && e.data.size > 0) this.chunks.push(e.data);
    };
    this.mediaRecorder.start();

    // Start Web Speech API in parallel as free-tier fallback
    const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (SpeechRec) {
      try {
        this.recognition = new SpeechRec();
        this.recognition.lang = 'es-MX';
        this.recognition.interimResults = true;
        this.recognition.continuous = true;
        let finalStr = '';
        this.recognition.onresult = (event) => {
          let interim = '';
          for (let i = event.resultIndex; i < event.results.length; i++) {
            const res = event.results[i];
            if (res.isFinal) finalStr += res[0].transcript + ' ';
            else interim += res[0].transcript;
          }
          this.browserTranscript = (finalStr + interim).trim();
        };
        this.recognition.onerror = () => {};
        this.recognition.start();
      } catch (_) {}
    }
  }

  async stop() {
    if (this.recognition) {
      try {
        this.recognition.stop();
      } catch (_) {}
    }

    const blob = await new Promise((resolve) => {
      if (!this.mediaRecorder || this.mediaRecorder.state === 'inactive') {
        resolve(new Blob(this.chunks, { type: 'audio/webm' }));
        return;
      }
      this.mediaRecorder.onstop = () => {
        const type = this.mediaRecorder.mimeType || 'audio/webm';
        resolve(new Blob(this.chunks, { type }));
      };
      this.mediaRecorder.stop();
    });

    if (this.stream) {
      this.stream.getTracks().forEach((t) => t.stop());
      this.stream = null;
    }

    // Try decoding to 16kHz WAV for universal Gemini compatibility
    let base64 = '';
    let mimeType = blob.type.split(';')[0] || 'audio/webm';
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        const ctx = new AudioCtx();
        const arrayBuf = await blob.arrayBuffer();
        const decoded = await ctx.decodeAudioData(arrayBuf);
        base64 = audioBufferToWavBase64(decoded);
        mimeType = 'audio/wav';
        await ctx.close();
      }
    } catch (_) {
      base64 = await blobToBase64(blob);
    }

    if (!base64) {
      base64 = await blobToBase64(blob);
    }

    return {
      blob,
      blobUrl: URL.createObjectURL(blob),
      base64,
      mimeType,
      browserTranscript: this.browserTranscript
    };
  }
}

// ================= TEXT & GRAMMAR LOCAL SIMILARITY HELPERS =================
export function normalizeSpanish(str) {
  return (str || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[¿?¡!.,;:()"'«»]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function wordOverlapScore(a, b) {
  const wa = new Set(normalizeSpanish(a).split(' ').filter(Boolean));
  const wb = new Set(normalizeSpanish(b).split(' ').filter(Boolean));
  if (!wa.size || !wb.size) return 0;
  let matches = 0;
  for (const w of wa) {
    if (wb.has(w)) matches++;
  }
  return Math.round((matches / Math.max(wa.size, wb.size)) * 100);
}

// ================= AI & LOCAL SPEAKING EVALUATION =================
export async function evaluateSpokenSpanish({
  audioBase64,
  audioMimeType,
  browserTranscript,
  manualTranscript = '',
  mode = 'shadow', // 'shadow' | 'reply' | 'roleplay'
  targetEs = '',
  partnerPromptEs = '',
  instructionDa = '',
  keyWords = [],
  roleplaySystemPrompt = '',
  conversationHistory = []
}) {
  const apiKey = (await getSetting('geminiApiKey', '')).trim();
  const transcriptText = (manualTranscript || browserTranscript || '').trim();

  if (apiKey && audioBase64) {
    try {
      const schema = {
        type: 'object',
        properties: {
          transcript: { type: 'string' },
          pronunciationScore: { type: 'integer' },
          grammarScore: { type: 'integer' },
          naturalnessScore: { type: 'integer' },
          pronunciationFeedbackDa: { type: 'string' },
          grammarFeedbackDa: { type: 'string' },
          correctedSpanish: { type: 'string' },
          mexicanTipDa: { type: 'string' },
          partnerReplyEs: { type: 'string' },
          partnerReplyDa: { type: 'string' }
        },
        required: [
          'transcript',
          'pronunciationScore',
          'grammarScore',
          'naturalnessScore',
          'pronunciationFeedbackDa',
          'grammarFeedbackDa',
          'correctedSpanish',
          'mexicanTipDa',
          'partnerReplyEs',
          'partnerReplyDa'
        ]
      };

      const contextLines = [
        'Du er en erfaren, voksen og konstruktiv lærer i mexicansk spansk (niveau B1) for en dansktalende elev.',
        'Lyt grundigt til elevens lydoptagelse.',
        'Bedøm både udtale (vokaler, r/rr, j/g, b/v, tryk, flydende mexicansk intonation) og grammatik (tider, køn/tal, præpositioner, konjunktiv hvor relevant).'
      ];

      if (mode === 'shadow') {
        contextLines.push(`Øvelse: Gentagelse (Shadowing). Målsætning: "${targetEs}"`);
      } else if (mode === 'reply') {
        contextLines.push(`Øvelse: Svar i en samtale. Samtalepartner sagde: "${partnerPromptEs}". Opgave til eleven: "${instructionDa}". Nøgleord: ${keyWords.join(', ')}`);
      } else if (mode === 'roleplay') {
        contextLines.push(`Øvelse: Live rollespil. Din rolle: ${roleplaySystemPrompt}`);
        if (conversationHistory.length) {
          contextLines.push(
            'Tidligere replikker:\n' +
              conversationHistory.slice(-6).map((h) => `${h.role === 'user' ? 'Elev' : 'Partner'}: ${h.es}`).join('\n')
          );
        }
        contextLines.push('Svar også som rollespilspartner i partnerReplyEs (naturligt mexicansk spansk, 2-3 sætninger) og oversæt dit svar til dansk i partnerReplyDa.');
      }

      contextLines.push('Giv al feedback på klart, voksent dansk (aldrig barnligt). Scoren skal være 0-100 og ærlig: hvis lydoptagelsen er tom/utydelig, giv lav score og sig det venligt.');

      const res = await fetch(GEMINI_INTERACTIONS_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-goog-api-key': apiKey
        },
        body: JSON.stringify({
          model: 'gemini-4-hydrogen',
          input: [
            { type: 'text', text: contextLines.join('\n') },
            { type: 'audio', data: audioBase64, mime_type: audioMimeType || 'audio/wav' }
          ],
          response_format: {
            type: 'text',
            mime_type: 'application/json',
            schema
          }
        })
      });

      if (!res.ok) throw new Error(`Gemini Audio Eval HTTP ${res.status}`);
      const data = await res.json();
      const rawText = extractTextFromInteraction(data);
      const parsed = JSON.parse(rawText);
      return {
        engine: 'gemini',
        ...parsed
      };
    } catch (err) {
      console.warn('Gemini audio eval fejl, bruger lokal fallback:', err);
    }
  }

  // ===== LOCAL / BROWSER FALLBACK =====
  if (!transcriptText) {
    return {
      engine: 'local-no-stt',
      transcript: '',
      pronunciationScore: 70,
      grammarScore: 70,
      naturalnessScore: 70,
      pronunciationFeedbackDa:
        'Din stemme blev optaget, men denne browser leverede ikke automatisk tale-til-tekst uden Gemini API-nøgle. Afspil din egen optagelse og sammenlign med den spanske stemme.',
      grammarFeedbackDa:
        'Tip: Indtast en gratis Gemini API-nøgle under Indstillinger for at få præcis AI-lytanalyse af din udtale og grammatik.',
      correctedSpanish: targetEs || partnerPromptEs || '',
      mexicanTipDa: 'Du kan også skrive, hvad du sagde, i feltet nedenfor for at få tjekket grammatikken.',
      partnerReplyEs: mode === 'roleplay' ? '¡Muy bien! Cuéntame un poco más sobre eso, por favor.' : '',
      partnerReplyDa: mode === 'roleplay' ? 'Rigtig godt! Fortæl mig lidt mere om det.' : ''
    };
  }

  const ref = targetEs || '';
  const overlap = ref ? wordOverlapScore(transcriptText, ref) : 78;
  const norm = normalizeSpanish(transcriptText);
  const kwHits = keyWords.filter((k) => norm.includes(normalizeSpanish(k))).length;
  const kwScore = keyWords.length ? Math.round((kwHits / keyWords.length) * 100) : 82;

  const pronunciationScore = mode === 'shadow'
    ? Math.min(98, Math.max(35, overlap))
    : Math.min(95, Math.max(60, Math.round(65 + transcriptText.split(' ').length * 2.5)));

  const grammarScore = mode === 'shadow'
    ? Math.min(98, Math.max(40, overlap))
    : Math.min(95, Math.max(55, Math.round((kwScore * 0.5) + 45)));

  return {
    engine: 'browser-stt',
    transcript: transcriptText,
    pronunciationScore,
    grammarScore,
    naturalnessScore: Math.round((pronunciationScore + grammarScore) / 2),
    pronunciationFeedbackDa:
      mode === 'shadow'
        ? `Browserens es-MX genkendelse opfattede ${overlap}% match med målsætningen. Lyt efter runde vokaler og tryk på næstsidste stavelse.`
        : `Du fik talt ${transcriptText.split(' ').length} ord, som blev genkendt på mexicansk spansk.`,
    grammarFeedbackDa:
      keyWords.length && kwHits < keyWords.length
        ? `Du ramte ${kwHits} af ${keyWords.length} nøgleord (${keyWords.join(', ')}). Prøv gerne at flette alle nøgleord ind i dit svar.`
        : 'Fin sætningsopbygning! Med en Gemini API-nøgle i Indstillinger får du detaljerede grammatiske rettelser.',
    correctedSpanish: ref || transcriptText,
    mexicanTipDa: 'Brug gerne bindeord som "pues", "la verdad" eller "fíjate que" for at lyde endnu mere mexicansk.',
    partnerReplyEs: mode === 'roleplay' ? 'Entiendo perfectamente. ¿Y qué te parece si lo manejamos así para avanzar mejor?' : '',
    partnerReplyDa: mode === 'roleplay' ? 'Jeg forstår fuldt ud. Hvad siger du til, at vi håndterer det sådan for at komme bedre videre?' : ''
  };
}

// ================= TEXT ROLEPLAY TURN (GEMINI OR LOCAL) =================
export async function evaluateTextRoleplayTurn({
  userSpanish,
  roleplaySystemPrompt,
  conversationHistory = []
}) {
  const apiKey = (await getSetting('geminiApiKey', '')).trim();
  if (apiKey) {
    try {
      const schema = {
        type: 'object',
        properties: {
          grammarScore: { type: 'integer' },
          naturalnessScore: { type: 'integer' },
          grammarFeedbackDa: { type: 'string' },
          correctedSpanish: { type: 'string' },
          partnerReplyEs: { type: 'string' },
          partnerReplyDa: { type: 'string' }
        },
        required: [
          'grammarScore',
          'naturalnessScore',
          'grammarFeedbackDa',
          'correctedSpanish',
          'partnerReplyEs',
          'partnerReplyDa'
        ]
      };

      const historyText = conversationHistory
        .slice(-8)
        .map((h) => `${h.role === 'user' ? 'Elev' : 'Partner'}: ${h.es}`)
        .join('\n');

      const prompt = [
        roleplaySystemPrompt,
        'Du hjælper samtidig en dansktalende B1-elev med grammatik og naturligt mexicansk spansk.',
        historyText ? `Samtale indtil nu:\n${historyText}` : '',
        `Elevens nye replik: "${userSpanish}"`,
        'Evaluér grammatikken (0-100) og naturligheden (0-100) med konkret dansk feedback, vis en rettet/naturlig mexicansk udgave, og svar som din rolle i partnerReplyEs (2-3 sætninger) + dansk oversættelse i partnerReplyDa.'
      ]
        .filter(Boolean)
        .join('\n\n');

      const res = await fetch(GEMINI_INTERACTIONS_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-goog-api-key': apiKey
        },
        body: JSON.stringify({
          model: 'gemini-4-hydrogen',
          input: prompt,
          response_format: {
            type: 'text',
            mime_type: 'application/json',
            schema
          }
        })
      });

      if (!res.ok) throw new Error(`Roleplay HTTP ${res.status}`);
      const json = await res.json();
      return { engine: 'gemini', ...JSON.parse(extractTextFromInteraction(json)) };
    } catch (err) {
      console.warn('Gemini text roleplay fallback:', err);
    }
  }

  return {
    engine: 'local',
    grammarScore: 80,
    naturalnessScore: 78,
    grammarFeedbackDa: 'Godt svar! Tilføj evt. Gemini API-nøgle i Indstillinger for fuld dynamisk samtale og rettelser.',
    correctedSpanish: userSpanish,
    partnerReplyEs: '¡Qué bien! Cuéntame un poco más: ¿qué propones para el siguiente paso?',
    partnerReplyDa: 'Hvor godt! Fortæl mig lidt mere: hvad foreslår du som næste skridt?'
  };
}

// ================= WRITTEN EXERCISE EVALUATION =================
export async function evaluateWrittenExercise({
  userAnswer,
  promptDa,
  expectedEs = '',
  acceptedVariants = [],
  requiredConcepts = [],
  sampleEs = ''
}) {
  const clean = (userAnswer || '').trim();
  if (!clean) {
    return {
      score: 0,
      isPass: false,
      feedbackDa: 'Skriv et svar på spansk først.',
      correctedSpanish: expectedEs || sampleEs
    };
  }

  const apiKey = (await getSetting('geminiApiKey', '')).trim();
  if (apiKey) {
    try {
      const schema = {
        type: 'object',
        properties: {
          score: { type: 'integer' },
          isPass: { type: 'boolean' },
          feedbackDa: { type: 'string' },
          correctedSpanish: { type: 'string' },
          accentNoteDa: { type: 'string' }
        },
        required: ['score', 'isPass', 'feedbackDa', 'correctedSpanish', 'accentNoteDa']
      };

      const prompt = [
        'Bedøm en dansktalende B1-elevs skriftlige spanske svar (mexicansk spansk).',
        `Opgave: ${promptDa}`,
        expectedEs ? `Referencesvar: ${expectedEs}` : `Eksempelsvar: ${sampleEs}`,
        requiredConcepts.length ? `Forventede nøgleord/begreber: ${requiredConcepts.join(', ')}` : '',
        `Elevens svar: "${clean}"`,
        'Giv score 0-100, isPass (true hvis >= 65), konkret dansk feedback på grammatik/ordvalg, en naturlig mexicansk rette-version, og evt. kommentar om accenttegn (á, é, í, ó, ú, ñ).'
      ]
        .filter(Boolean)
        .join('\n');

      const res = await fetch(GEMINI_INTERACTIONS_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-goog-api-key': apiKey
        },
        body: JSON.stringify({
          model: 'gemini-4-hydrogen',
          input: prompt,
          response_format: {
            type: 'text',
            mime_type: 'application/json',
            schema
          }
        })
      });

      if (!res.ok) throw new Error(`Write eval HTTP ${res.status}`);
      const json = await res.json();
      return { engine: 'gemini', ...JSON.parse(extractTextFromInteraction(json)) };
    } catch (err) {
      console.warn('Gemini writing eval fallback:', err);
    }
  }

  // Local deterministic + fuzzy evaluation
  const normUser = normalizeSpanish(clean);
  const allTargets = [expectedEs, ...acceptedVariants, sampleEs].filter(Boolean);
  let bestOverlap = 0;
  for (const t of allTargets) {
    bestOverlap = Math.max(bestOverlap, wordOverlapScore(clean, t));
  }

  const hits = requiredConcepts.filter((c) => normUser.includes(normalizeSpanish(c))).length;
  const conceptPct = requiredConcepts.length ? (hits / requiredConcepts.length) * 100 : 80;
  const score = Math.round(bestOverlap * 0.55 + conceptPct * 0.45);
  const isPass = score >= 60;

  return {
    engine: 'local',
    score,
    isPass,
    feedbackDa: isPass
      ? `Godt klaret (${score}%). Du fik ${hits}/${requiredConcepts.length} nøgleudtryk med.`
      : `Næsten der (${score}%). Sørg for at bruge nøgleudtrykkene: ${requiredConcepts.join(', ')}.`,
    correctedSpanish: expectedEs || sampleEs,
    accentNoteDa: 'Husk spanske accenttegn (fx á, é, í, ó, ú) og ¿...? ved spørgsmål.'
  };
}
