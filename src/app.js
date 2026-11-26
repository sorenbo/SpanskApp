import { LESSONS, ROLEPLAY_SCENARIOS, THEMES } from './curriculum.js';
import {
  addCustomWord,
  exportDatabaseJSON,
  getAllLessonProgress,
  getAllSettings,
  getAllVocabulary,
  importDatabaseJSON,
  initDatabase,
  markLessonCompleted,
  recordWordExposure,
  recordWordsExposureBatch,
  reviewVocabularyCard,
  setSetting
} from './db.js';
import {
  ADULT_VOICES,
  VoiceRecorder,
  evaluateSpokenSpanish,
  evaluateTextRoleplayTurn,
  evaluateWrittenExercise,
  speakDialogue,
  speakSpanish,
  stopAllAudio
} from './speech.js';
import {
  StudyTimer,
  computeDailyScoreBreakdown,
  recordExerciseResult,
  syncMissedDaysAndGetSummary
} from './tracker.js';

const state = {
  activeTab: 'today',
  settings: {},
  trackerSummary: null,
  vocab: [],
  lessonProgress: {},
  // Active Lesson Runner
  activeLesson: null,
  lessonStage: 0, // 0=words, 1=dialogue, 2=listening, 3=speaking, 4=writing, 5=summary
  lessonSubIdx: 0,
  lessonScores: [],
  listeningAnswered: null,
  speakingResult: null,
  writingResult: null,
  isRecording: false,
  lastRecording: null,
  // Roleplay
  activeRoleplay: null,
  roleplayHistory: [],
  roleplaySending: false,
  // Anki & Vocab
  vocabMode: 'anki', // 'anki' | 'db'
  ankiQueue: [],
  ankiIdx: 0,
  ankiFlipped: false,
  ankiPracticeAll: false,
  vocabSearch: '',
  vocabFilter: 'all',
  // PWA install prompt
  deferredInstallPrompt: null
};

const timer = new StudyTimer((secs) => {
  updateHeaderTimer(secs);
});
let recorder = new VoiceRecorder();

function esc(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function showToast(msg) {
  const container = document.getElementById('toast-container');
  const el = document.createElement('div');
  el.className = 'toast';
  el.textContent = msg;
  container.appendChild(el);
  setTimeout(() => {
    el.remove();
  }, 3200);
}

function formatMMSS(totalSeconds) {
  const m = Math.floor(totalSeconds / 60);
  const s = totalSeconds % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

function updateHeaderTimer(secs) {
  const goalMins = Number(state.settings.dailyGoalMinutes || 15);
  const goalSecs = goalMins * 60;
  const pill = document.getElementById('header-timer-pill');
  const txt = document.getElementById('header-timer-text');
  if (!pill || !txt) return;
  txt.textContent = `${formatMMSS(secs)} / ${String(goalMins).padStart(2, '0')}:00`;
  pill.classList.toggle('goal-met', secs >= goalSecs);
}

function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme || 'auto');
}

function updateEngineBadge() {
  const el = document.getElementById('engine-status-label');
  if (!el) return;
  const hasKey = Boolean((state.settings.geminiApiKey || '').trim());
  el.textContent = hasKey
    ? `Gemini AI (${state.settings.ttsVoice || 'Gacrux'})`
    : 'Browser es-MX stemme';
}

async function refreshState() {
  const [settings, summary, vocab, lessonProgress] = await Promise.all([
    getAllSettings(),
    syncMissedDaysAndGetSummary(),
    getAllVocabulary(),
    getAllLessonProgress()
  ]);
  state.settings = settings;
  state.trackerSummary = summary;
  state.vocab = vocab;
  state.lessonProgress = lessonProgress;

  applyTheme(settings.theme || 'auto');
  updateEngineBadge();
  updateHeaderTimer(Math.max(timer.todaySeconds, summary.todayLog.activeSeconds || 0));
}

function render() {
  const container = document.getElementById('app-content');
  if (!container) return;

  // Keep nav highlight synced
  document.querySelectorAll('.nav-btn').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.tab === state.activeTab);
  });

  timer.setStudyingMode(Boolean(state.activeLesson || state.activeRoleplay || state.vocabMode === 'anki'));

  if (state.activeTab === 'lessons' && state.activeLesson) {
    container.innerHTML = renderLessonRunner();
    bindLessonRunnerEvents();
    return;
  }

  switch (state.activeTab) {
    case 'today':
      container.innerHTML = renderTodayView();
      bindTodayEvents();
      break;
    case 'lessons':
      container.innerHTML = renderLessonsListView();
      bindLessonsListEvents();
      break;
    case 'conversation':
      container.innerHTML = renderConversationView();
      bindConversationEvents();
      break;
    case 'vocab':
      container.innerHTML = renderVocabView();
      bindVocabEvents();
      break;
    case 'tracker':
      container.innerHTML = renderTrackerView();
      break;
  }
}

// ================= VIEW 1: TODAY =================
function renderTodayView() {
  const s = state.trackerSummary;
  const b = computeDailyScoreBreakdown(
    { ...s.todayLog, activeSeconds: Math.max(timer.todaySeconds, s.todayLog.activeSeconds || 0) },
    s.goalMinutes
  );

  const pct = Math.min(100, Math.round((b.activeMinutes / s.goalMinutes) * 100));
  const r = 40;
  const circ = 2 * Math.PI * r;
  const dashOffset = circ - (pct / 100) * circ;

  const learnedWords = state.vocab.filter((w) => w.learned);
  const dueAnki = learnedWords.filter((w) => (w.nextReviewAt || 0) <= Date.now());
  const nextLesson = LESSONS.find((l) => !state.lessonProgress[l.id]) || LESSONS[0];
  const nextTheme = THEMES.find((t) => t.id === nextLesson.themeId);

  return `
    <section class="card hero-card">
      <div class="ring-wrap">
        <svg width="96" height="96" viewBox="0 0 96 96">
          <circle cx="48" cy="48" r="${r}" fill="none" stroke="var(--border)" stroke-width="8"></circle>
          <circle cx="48" cy="48" r="${r}" fill="none" stroke="${b.goalMet ? 'var(--success)' : 'var(--primary)'}" stroke-width="8" stroke-linecap="round" stroke-dasharray="${circ}" stroke-dashoffset="${dashOffset}"></circle>
        </svg>
        <div class="ring-center">
          <div class="ring-value">${Math.floor(b.activeMinutes)}/${s.goalMinutes}m</div>
          <div class="ring-label">i dag</div>
        </div>
      </div>
      <div class="col">
        <div class="row-between">
          <h2>Dagens mål</h2>
          <span class="badge ${b.goalMet ? 'badge-success' : 'badge-warn'}">${esc(b.statusLabel)}</span>
        </div>
        <p class="small muted mt-4">
          Dagens score: <strong>${b.totalScore} pt</strong>
          ${b.goalMet ? `(inkl. +${b.extraBonus} ekstra tidsbonus)` : `(${b.penaltyPoints > 0 ? `-${b.penaltyPoints} pt manglende tid indtil 15m nås` : ''})`}
        </p>
        <div class="row-actions mt-8">
          <span class="badge badge-teal">Streak: ${s.streak} dag${s.streak === 1 ? '' : 'e'}</span>
          <span class="badge badge-primary">Kvalitet: ${b.avgQuality}%</span>
        </div>
      </div>
    </section>

    <div class="stat-grid">
      <div class="stat-box">
        <div class="stat-num">${learnedWords.length}</div>
        <div class="stat-lbl">Lærte ord</div>
      </div>
      <div class="stat-box">
        <div class="stat-num">${dueAnki.length}</div>
        <div class="stat-lbl">Anki klar</div>
      </div>
      <div class="stat-box">
        <div class="stat-num">${s.avg7DayScore}</div>
        <div class="stat-lbl">7-dages snit</div>
      </div>
    </div>

    ${
      !(state.settings.geminiApiKey || '').trim()
        ? `<div class="card-subtle small">
            <strong>Tip til naturtro lyd &amp; udtalescore:</strong> Appen virker med det samme via browserens <code>es-MX</code>-stemme. Vil du have voksne mexicanske studiestemmer og ægte AI-bedømmelse af din udtale og grammatik, kan du tilføje din Gemini API-nøgle under <strong>Indstillinger (⚙)</strong>.
           </div>`
        : ''
    }

    <section class="card">
      <div class="row-between">
        <span class="badge badge-primary">${esc(nextTheme?.title || 'B1')}</span>
        <span class="xs muted">Lektion ${nextLesson.number} af ${LESSONS.length}</span>
      </div>
      <h2 class="mt-8">${esc(nextLesson.title)}</h2>
      <p class="small muted mt-4">${esc(nextLesson.summary)}</p>
      <p class="xs muted mt-8">Indeholder: ${nextLesson.words.length} nye ord • Dialog med lyd • Lytteøvelse • Tale &amp; udtalescore • Skriftlig øvelse</p>
      <button class="btn btn-primary btn-full mt-12" id="btn-start-today-lesson" data-lesson="${nextLesson.id}">
        Start dagens lektion
      </button>
    </section>

    <section class="card">
      <h3>Hurtige daglige træninger</h3>
      <div class="row-gap mt-12">
        <button class="btn btn-teal col" id="btn-quick-roleplay">
          Samtalesimulator
        </button>
        <button class="btn btn-secondary col" id="btn-quick-anki">
          Anki (${dueAnki.length} klar)
        </button>
      </div>
    </section>
  `;
}

function bindTodayEvents() {
  document.getElementById('btn-start-today-lesson')?.addEventListener('click', (e) => {
    const id = e.currentTarget.dataset.lesson;
    startLesson(id);
  });
  document.getElementById('btn-quick-roleplay')?.addEventListener('click', () => {
    state.activeTab = 'conversation';
    render();
  });
  document.getElementById('btn-quick-anki')?.addEventListener('click', () => {
    state.activeTab = 'vocab';
    state.vocabMode = 'anki';
    prepareAnkiQueue();
    render();
  });
}

// ================= VIEW 2: LESSONS LIST =================
function renderLessonsListView() {
  const completedCount = Object.keys(state.lessonProgress).length;
  let html = `
    <div class="card">
      <div class="row-between">
        <div>
          <h1>Undervisningsforløb (B1)</h1>
          <p class="small muted mt-4">Hverdagssituationer i Mexico – arbejde, rejse, mad og samtale</p>
        </div>
        <span class="badge badge-teal">${completedCount}/${LESSONS.length}</span>
      </div>
    </div>
  `;

  for (const theme of THEMES) {
    const themeLessons = LESSONS.filter((l) => l.themeId === theme.id);
    html += `
      <section class="theme-block">
        <div class="theme-header">
          <span class="theme-dot" style="background:${theme.color}"></span>
          <div>
            <h3>${esc(theme.title)}</h3>
            <p class="xs muted">${esc(theme.subtitle)}</p>
          </div>
        </div>
    `;
    for (const lesson of themeLessons) {
      const prog = state.lessonProgress[lesson.id];
      html += `
        <div class="lesson-card" data-start-lesson="${lesson.id}">
          <div class="col">
            <div class="row-actions">
              <span class="xs muted">Lektion ${lesson.number}</span>
              ${prog ? `<span class="badge badge-success">Gennemført (${prog.bestScore}%)</span>` : ''}
            </div>
            <h3 class="mt-4">${esc(lesson.title)}</h3>
            <p class="xs muted mt-4">${esc(lesson.summary)}</p>
          </div>
          <span class="btn btn-sm ${prog ? 'btn-secondary' : 'btn-primary'}">${prog ? 'Øv igen' : 'Start'}</span>
        </div>
      `;
    }
    html += `</section>`;
  }
  return html;
}

function bindLessonsListEvents() {
  document.querySelectorAll('[data-start-lesson]').forEach((card) => {
    card.addEventListener('click', () => {
      startLesson(card.dataset.startLesson);
    });
  });
}

// ================= LESSON RUNNER =================
async function startLesson(lessonId) {
  const lesson = LESSONS.find((l) => l.id === lessonId);
  if (!lesson) return;
  stopAllAudio();
  state.activeTab = 'lessons';
  state.activeLesson = lesson;
  state.lessonStage = 0;
  state.lessonSubIdx = 0;
  state.lessonScores = [];
  state.listeningAnswered = null;
  state.speakingResult = null;
  state.writingResult = null;
  state.lastRecording = null;

  // Register first word exposure immediately
  if (lesson.words[0]) {
    await recordWordExposure(lesson.words[0].id, { markLearned: true });
  }
  await refreshState();
  render();
}

function renderLessonRunner() {
  const L = state.activeLesson;
  const st = state.lessonStage;
  const stageNames = ['Nye ord', 'Dialog', 'Lytte', 'Tale', 'Skrive'];

  const segs = stageNames
    .map((_, idx) => `<div class="step-seg ${idx < st ? 'done' : idx === st ? 'active' : ''}"></div>`)
    .join('');

  let body = '';

  if (st === 0) {
    // Stage 0: New Words one by one
    const w = L.words[state.lessonSubIdx];
    const dbWord = state.vocab.find((v) => v.id === w.id);
    const shownCount = dbWord?.timesShown || 1;
    body = `
      <div class="card">
        <div class="row-between">
          <span class="badge badge-primary">Nyt ord ${state.lessonSubIdx + 1}/${L.words.length}</span>
          <span class="xs muted">Vist ${shownCount} gang${shownCount === 1 ? '' : 'e'} i DB</span>
        </div>
        <div class="word-showcase mt-12">
          <div class="es-big">${esc(w.es)}</div>
          <div class="mt-4"><strong>${esc(w.da)}</strong> <span class="badge badge-teal">${esc(w.category)}</span></div>
        </div>

        <div class="card-subtle mt-12">
          <div class="xs muted">Eksempelsætning:</div>
          <p class="mt-4"><strong>${esc(w.exampleEs)}</strong></p>
          <p class="small muted mt-4">${esc(w.exampleDa)}</p>
          <div class="row-actions mt-8">
            <button class="btn btn-sm btn-primary" id="btn-play-word-sentence">▶ Hør hel sætning</button>
            <button class="btn btn-sm btn-secondary" id="btn-play-word-slow">0.85x Langsomt</button>
            <button class="btn btn-sm btn-secondary" id="btn-play-word-only">Kun ord</button>
          </div>
        </div>

        <div class="info-box mt-12 small">
          <strong>Mexicansk note:</strong> ${esc(w.mexicanNote)}
        </div>

        <div class="row-gap mt-16">
          ${
            state.lessonSubIdx > 0
              ? `<button class="btn btn-secondary" id="btn-prev-sub">Forrige</button>`
              : ''
          }
          <button class="btn btn-primary col" id="btn-next-sub">
            ${state.lessonSubIdx + 1 < L.words.length ? 'Næste ord' : 'Videre til samtaledialog'}
          </button>
        </div>
      </div>
    `;
  } else if (st === 1) {
    // Stage 1: Dialogue
    const linesHtml = L.dialogue
      .map(
        (d, i) => `
      <div class="dialogue-line">
        <div class="row-between">
          <span class="dialogue-speaker">${esc(d.speaker)}</span>
          <button class="btn btn-sm btn-secondary" data-play-dlg-line="${i}">▶</button>
        </div>
        <p class="mt-4"><strong>${esc(d.es)}</strong></p>
        <p class="xs muted mt-4">${esc(d.da)}</p>
      </div>
    `
      )
      .join('');

    body = `
      <div class="card">
        <span class="badge badge-teal">Mexicansk hverdagsdialog</span>
        <h2 class="mt-8">Lyt til hele samtalen</h2>
        <p class="small muted mt-4">Bemærk hvordan de nye ord bruges i naturlig samtale mellem to voksne.</p>
        <div class="row-actions mt-12">
          <button class="btn btn-primary" id="btn-play-full-dialogue">▶ Afspil hele dialogen</button>
          <button class="btn btn-secondary" id="btn-play-full-dialogue-slow">0.85x</button>
        </div>
        <div class="mt-12">${linesHtml}</div>
        <button class="btn btn-primary btn-full mt-16" id="btn-next-sub">Videre til lytteøvelser</button>
      </div>
    `;
  } else if (st === 2) {
    // Stage 2: Listening
    const item = L.listening[state.lessonSubIdx];
    const answered = state.listeningAnswered;
    const optsHtml = item.options
      .map((opt, idx) => {
        let cls = 'option-btn';
        if (answered !== null) {
          if (idx === item.correctIndex) cls += ' correct';
          else if (idx === answered) cls += ' wrong';
        }
        return `<button class="${cls} mt-8" data-listen-opt="${idx}" ${answered !== null ? 'disabled' : ''}>${esc(opt)}</button>`;
      })
      .join('');

    body = `
      <div class="card">
        <span class="badge badge-primary">Lytteforståelse ${state.lessonSubIdx + 1}/${L.listening.length}</span>
        <h2 class="mt-8">Lyt til sætningen og vælg det rigtige svar</h2>
        <div class="row-actions mt-12">
          <button class="btn btn-primary" id="btn-play-listen">▶ Afspil sætning</button>
          <button class="btn btn-secondary" id="btn-play-listen-slow">0.85x Langsomt</button>
        </div>
        <p class="mt-12"><strong>${esc(item.questionDa)}</strong></p>
        <div class="mt-8">${optsHtml}</div>
        ${
          answered !== null
            ? `<div class="info-box mt-12 small">
                <div><strong>Afspillet spansk:</strong> ${esc(item.audioEs)}</div>
               </div>
               <button class="btn btn-primary btn-full mt-12" id="btn-next-sub">Næste øvelse</button>`
            : ''
        }
      </div>
    `;
  } else if (st === 3) {
    // Stage 3: Speaking (Shadowing + Conversational Reply)
    const item = L.speaking[state.lessonSubIdx];
    const res = state.speakingResult;
    const isShadow = item.mode === 'shadow';

    body = `
      <div class="card">
        <span class="badge badge-teal">Taleøvelse ${state.lessonSubIdx + 1}/${L.speaking.length}</span>
        <h2 class="mt-8">${isShadow ? 'Gentag sætningen på spansk' : 'Svar på spansk i samtalen'}</h2>

        ${
          isShadow
            ? `<p class="small muted mt-4">${esc(item.promptDa)}</p>
               <div class="card-subtle mt-12">
                 <div class="es-big" style="font-size:18px">${esc(item.targetEs)}</div>
                 <p class="small muted mt-4">${esc(item.targetDa)}</p>
                 <div class="row-actions mt-8">
                   <button class="btn btn-sm btn-secondary" id="btn-play-speak-ref">▶ Hør udtale</button>
                   <button class="btn btn-sm btn-secondary" id="btn-play-speak-slow">0.85x</button>
                 </div>
               </div>`
            : `<div class="card-subtle mt-12">
                 <div class="xs muted">Din samtalepartner siger:</div>
                 <p class="mt-4"><strong>${esc(item.partnerEs)}</strong></p>
                 <p class="xs muted mt-4">${esc(item.partnerDa)}</p>
                 <button class="btn btn-sm btn-secondary mt-8" id="btn-play-speak-ref">▶ Hør spørgsmålet</button>
               </div>
               <div class="info-box mt-12 small">
                 <strong>Din opgave:</strong> ${esc(item.instructionDa)}
               </div>`
        }

        <div class="mt-12">
          <button class="mic-btn ${state.isRecording ? 'recording' : ''}" id="btn-toggle-mic">
            ${state.isRecording ? '⏹ Stop optagelse &amp; bedøm' : '🎙 Tryk for at tale spansk'}
          </button>
        </div>

        ${
          state.lastRecording?.blobUrl
            ? `<div class="mt-8 row-between">
                 <span class="xs muted">Din optagelse:</span>
                 <audio controls src="${state.lastRecording.blobUrl}" style="height:32px;max-width:220px"></audio>
               </div>`
            : ''
        }

        ${
          !(state.settings.geminiApiKey || '').trim()
            ? `<div class="mt-12">
                 <label class="field-label" for="manual-speak-text">Valgfri backup hvis browserens talegenkendelse ikke fanger alt:</label>
                 <div class="row-gap">
                   <input type="text" id="manual-speak-text" class="text-input" placeholder="Skriv evt. hvad du sagde for grammatiktjek..." />
                   <button class="btn btn-secondary" id="btn-eval-manual-speak">Tjek</button>
                 </div>
               </div>`
            : ''
        }

        ${
          res
            ? `<div class="card-subtle mt-12">
                 <div class="score-dual">
                   <div class="score-box">
                     <div class="stat-num">${res.pronunciationScore}%</div>
                     <div class="stat-lbl">Udtale-score</div>
                   </div>
                   <div class="score-box">
                     <div class="stat-num">${res.grammarScore}%</div>
                     <div class="stat-lbl">Grammatik-score</div>
                   </div>
                 </div>
                 ${res.transcript ? `<p class="small mt-12"><strong>Opfattet:</strong> "${esc(res.transcript)}"</p>` : ''}
                 <p class="small mt-8"><strong>Udtale:</strong> ${esc(res.pronunciationFeedbackDa)}</p>
                 <p class="small mt-4"><strong>Grammatik:</strong> ${esc(res.grammarFeedbackDa)}</p>
                 ${
                   res.correctedSpanish
                     ? `<p class="small mt-8"><strong>Naturligt mexicansk forslag:</strong> <em>${esc(res.correctedSpanish)}</em></p>`
                     : ''
                 }
                 ${res.mexicanTipDa ? `<p class="xs muted mt-4">💡 ${esc(res.mexicanTipDa)}</p>` : ''}
               </div>
               <button class="btn btn-primary btn-full mt-12" id="btn-next-sub">Fortsæt</button>`
            : `<button class="btn btn-secondary btn-full mt-12" id="btn-skip-speak">Spring taleøvelse over (hvis mikrofon mangler)</button>`
        }
      </div>
    `;
  } else if (st === 4) {
    // Stage 4: Writing
    const item = L.writing[state.lessonSubIdx];
    const res = state.writingResult;

    body = `
      <div class="card">
        <span class="badge badge-primary">Skriftlig øvelse ${state.lessonSubIdx + 1}/${L.writing.length}</span>
        <h2 class="mt-8">Skriv på mexicansk spansk</h2>
        <p class="mt-8">${esc(item.promptDa)}</p>
        <textarea id="input-writing-answer" class="text-input mt-12" placeholder="Skriv dit svar på spansk her..."></textarea>
        <div class="row-actions mt-8">
          <button class="btn btn-sm btn-secondary" data-accent="á">á</button>
          <button class="btn btn-sm btn-secondary" data-accent="é">é</button>
          <button class="btn btn-sm btn-secondary" data-accent="í">í</button>
          <button class="btn btn-sm btn-secondary" data-accent="ó">ó</button>
          <button class="btn btn-sm btn-secondary" data-accent="ú">ú</button>
          <button class="btn btn-sm btn-secondary" data-accent="ñ">ñ</button>
          <button class="btn btn-sm btn-secondary" data-accent="¿">¿</button>
        </div>
        ${
          !res
            ? `<button class="btn btn-primary btn-full mt-12" id="btn-submit-writing">Tjek mit skriftlige svar</button>`
            : `<div class="card-subtle mt-12">
                 <div class="row-between">
                   <strong>Resultat</strong>
                   <span class="badge ${res.isPass ? 'badge-success' : 'badge-warn'}">${res.score}%</span>
                 </div>
                 <p class="small mt-8">${esc(res.feedbackDa)}</p>
                 <p class="small mt-8"><strong>Godt mexicansk svar:</strong> ${esc(res.correctedSpanish)}</p>
                 ${res.accentNoteDa ? `<p class="xs muted mt-4">${esc(res.accentNoteDa)}</p>` : ''}
                 <button class="btn btn-sm btn-secondary mt-8" id="btn-play-writing-sample">▶ Hør udtalen af svaret</button>
               </div>
               <button class="btn btn-primary btn-full mt-12" id="btn-next-sub">
                 ${state.lessonSubIdx + 1 < L.writing.length ? 'Næste skriftlige opgave' : 'Afslut lektion'}
               </button>`
        }
      </div>
    `;
  } else {
    // Stage 5: Summary
    const avg = state.lessonScores.length
      ? Math.round(state.lessonScores.reduce((a, b) => a + b, 0) / state.lessonScores.length)
      : 85;
    body = `
      <div class="card" style="text-align:center">
        <span class="badge badge-success">Lektion gennemført</span>
        <h1 class="mt-8">${esc(L.title)}</h1>
        <div class="stat-num mt-12" style="font-size:36px;color:var(--primary)">${avg}%</div>
        <p class="small muted">Gennemsnitsscore for dagens øvelser</p>
        <div class="info-box mt-16 small" style="text-align:left">
          <strong>${L.words.length} ord</strong> er registreret og opdateret i din orddatabase med visningstællere og Anki-repetitionsplan.
        </div>
        <button class="btn btn-primary btn-full mt-16" id="btn-finish-lesson">Tilbage til oversigt</button>
      </div>
    `;
  }

  return `
    <div class="row-between">
      <button class="btn btn-sm btn-secondary" id="btn-exit-lesson">← Afslut</button>
      <span class="small muted">${esc(L.title)}</span>
    </div>
    <div class="step-bar">${segs}</div>
    ${body}
  `;
}

function bindLessonRunnerEvents() {
  const L = state.activeLesson;

  document.getElementById('btn-exit-lesson')?.addEventListener('click', async () => {
    stopAllAudio();
    state.activeLesson = null;
    await refreshState();
    render();
  });

  if (state.lessonStage === 0) {
    const w = L.words[state.lessonSubIdx];
    document.getElementById('btn-play-word-sentence')?.addEventListener('click', () => speakSpanish(w.exampleEs));
    document.getElementById('btn-play-word-slow')?.addEventListener('click', () => speakSpanish(w.exampleEs, { rate: 0.85 }));
    document.getElementById('btn-play-word-only')?.addEventListener('click', () => speakSpanish(w.es));
    document.getElementById('btn-prev-sub')?.addEventListener('click', async () => {
      state.lessonSubIdx--;
      await recordWordExposure(L.words[state.lessonSubIdx].id, { markLearned: true });
      await refreshState();
      render();
    });
    document.getElementById('btn-next-sub')?.addEventListener('click', async () => {
      if (state.lessonSubIdx + 1 < L.words.length) {
        state.lessonSubIdx++;
        await recordWordExposure(L.words[state.lessonSubIdx].id, { markLearned: true });
      } else {
        state.lessonStage = 1;
        state.lessonSubIdx = 0;
      }
      await refreshState();
      render();
    });
  } else if (state.lessonStage === 1) {
    document.getElementById('btn-play-full-dialogue')?.addEventListener('click', () => speakDialogue(L.dialogue));
    document.getElementById('btn-play-full-dialogue-slow')?.addEventListener('click', () =>
      speakDialogue(L.dialogue, { rate: 0.85 })
    );
    document.querySelectorAll('[data-play-dlg-line]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const line = L.dialogue[Number(btn.dataset.playDlgLine)];
        const voice = line.gender === 'male' ? state.settings.ttsVoice2 : state.settings.ttsVoice;
        speakSpanish(line.es, { voice });
      });
    });
    document.getElementById('btn-next-sub')?.addEventListener('click', () => {
      stopAllAudio();
      state.lessonStage = 2;
      state.lessonSubIdx = 0;
      state.listeningAnswered = null;
      render();
    });
  } else if (state.lessonStage === 2) {
    const item = L.listening[state.lessonSubIdx];
    document.getElementById('btn-play-listen')?.addEventListener('click', () => speakSpanish(item.audioEs));
    document.getElementById('btn-play-listen-slow')?.addEventListener('click', () =>
      speakSpanish(item.audioEs, { rate: 0.85 })
    );
    document.querySelectorAll('[data-listen-opt]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const chosen = Number(btn.dataset.listenOpt);
        state.listeningAnswered = chosen;
        const ok = chosen === item.correctIndex;
        const pct = ok ? 100 : 30;
        state.lessonScores.push(pct);
        const wordIds = L.words.map((w) => w.id);
        await recordWordsExposureBatch(wordIds.slice(0, 3), { correct: ok });
        await recordExerciseResult({ scorePercent: pct, wordIds: wordIds.slice(0, 3) });
        await refreshState();
        render();
      });
    });
    document.getElementById('btn-next-sub')?.addEventListener('click', () => {
      stopAllAudio();
      if (state.lessonSubIdx + 1 < L.listening.length) {
        state.lessonSubIdx++;
        state.listeningAnswered = null;
      } else {
        state.lessonStage = 3;
        state.lessonSubIdx = 0;
        state.speakingResult = null;
        state.lastRecording = null;
      }
      render();
    });
  } else if (state.lessonStage === 3) {
    const item = L.speaking[state.lessonSubIdx];
    const refText = item.mode === 'shadow' ? item.targetEs : item.partnerEs;
    document.getElementById('btn-play-speak-ref')?.addEventListener('click', () => speakSpanish(refText));
    document.getElementById('btn-play-speak-slow')?.addEventListener('click', () =>
      speakSpanish(refText, { rate: 0.85 })
    );

    document.getElementById('btn-toggle-mic')?.addEventListener('click', async () => {
      if (!state.isRecording) {
        try {
          stopAllAudio();
          recorder = new VoiceRecorder();
          await recorder.start();
          state.isRecording = true;
          render();
        } catch (err) {
          showToast(err.message || 'Kunne ikke starte mikrofon.');
        }
      } else {
        state.isRecording = false;
        showToast('Analyserer udtale og grammatik...');
        render();
        const rec = await recorder.stop();
        state.lastRecording = rec;
        const res = await evaluateSpokenSpanish({
          audioBase64: rec.base64,
          audioMimeType: rec.mimeType,
          browserTranscript: rec.browserTranscript,
          mode: item.mode,
          targetEs: item.targetEs || '',
          partnerPromptEs: item.partnerEs || '',
          instructionDa: item.instructionDa || '',
          keyWords: item.keyWords || []
        });
        state.speakingResult = res;
        const combined = Math.round((res.pronunciationScore + res.grammarScore) / 2);
        state.lessonScores.push(combined);
        const wordIds = L.words.map((w) => w.id);
        await recordWordsExposureBatch(wordIds.slice(0, 3), { correct: combined >= 65 });
        await recordExerciseResult({
          scorePercent: combined,
          speakingMetrics: {
            pronunciationScore: res.pronunciationScore,
            grammarScore: res.grammarScore
          },
          wordIds: wordIds.slice(0, 3)
        });
        await refreshState();
        render();
      }
    });

    document.getElementById('btn-eval-manual-speak')?.addEventListener('click', async () => {
      const txt = document.getElementById('manual-speak-text')?.value?.trim();
      if (!txt) return;
      const res = await evaluateSpokenSpanish({
        audioBase64: null,
        manualTranscript: txt,
        mode: item.mode,
        targetEs: item.targetEs || '',
        partnerPromptEs: item.partnerEs || '',
        instructionDa: item.instructionDa || '',
        keyWords: item.keyWords || []
      });
      state.speakingResult = res;
      const combined = Math.round((res.pronunciationScore + res.grammarScore) / 2);
      state.lessonScores.push(combined);
      await recordExerciseResult({
        scorePercent: combined,
        speakingMetrics: { pronunciationScore: res.pronunciationScore, grammarScore: res.grammarScore }
      });
      await refreshState();
      render();
    });

    document.getElementById('btn-skip-speak')?.addEventListener('click', () => {
      if (state.lessonSubIdx + 1 < L.speaking.length) {
        state.lessonSubIdx++;
        state.speakingResult = null;
        state.lastRecording = null;
      } else {
        state.lessonStage = 4;
        state.lessonSubIdx = 0;
        state.writingResult = null;
      }
      render();
    });

    document.getElementById('btn-next-sub')?.addEventListener('click', () => {
      if (state.lessonSubIdx + 1 < L.speaking.length) {
        state.lessonSubIdx++;
        state.speakingResult = null;
        state.lastRecording = null;
      } else {
        state.lessonStage = 4;
        state.lessonSubIdx = 0;
        state.writingResult = null;
      }
      render();
    });
  } else if (state.lessonStage === 4) {
    const item = L.writing[state.lessonSubIdx];
    document.querySelectorAll('[data-accent]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const ta = document.getElementById('input-writing-answer');
        if (!ta) return;
        const start = ta.selectionStart || ta.value.length;
        const ch = btn.dataset.accent;
        ta.value = ta.value.slice(0, start) + ch + ta.value.slice(start);
        ta.focus();
      });
    });

    document.getElementById('btn-submit-writing')?.addEventListener('click', async () => {
      const answer = document.getElementById('input-writing-answer')?.value || '';
      const btn = document.getElementById('btn-submit-writing');
      if (btn) btn.disabled = true;
      const res = await evaluateWrittenExercise({
        userAnswer: answer,
        promptDa: item.promptDa,
        expectedEs: item.expectedEs || '',
        acceptedVariants: item.acceptedVariants || [],
        requiredConcepts: item.requiredConcepts || [],
        sampleEs: item.sampleEs || ''
      });
      state.writingResult = res;
      state.lessonScores.push(res.score);
      const wordIds = L.words.slice(3).map((w) => w.id);
      await recordWordsExposureBatch(wordIds, { correct: res.isPass });
      await recordExerciseResult({ scorePercent: res.score, wordIds });
      await refreshState();
      render();
    });

    document.getElementById('btn-play-writing-sample')?.addEventListener('click', () => {
      if (state.writingResult?.correctedSpanish) {
        speakSpanish(state.writingResult.correctedSpanish);
      }
    });

    document.getElementById('btn-next-sub')?.addEventListener('click', async () => {
      if (state.lessonSubIdx + 1 < L.writing.length) {
        state.lessonSubIdx++;
        state.writingResult = null;
      } else {
        const avg = state.lessonScores.length
          ? Math.round(state.lessonScores.reduce((a, b) => a + b, 0) / state.lessonScores.length)
          : 85;
        await markLessonCompleted(L.id, avg);
        await refreshState();
        state.lessonStage = 5;
      }
      render();
    });
  } else {
    document.getElementById('btn-finish-lesson')?.addEventListener('click', async () => {
      state.activeLesson = null;
      await refreshState();
      render();
    });
  }
}

// ================= VIEW 3: CONVERSATION ROLEPLAY =================
function renderConversationView() {
  if (!state.activeRoleplay) {
    const cards = ROLEPLAY_SCENARIOS.map(
      (rp) => `
      <div class="lesson-card" data-start-rp="${rp.id}">
        <div class="col">
          <div class="row-actions">
            <span class="badge badge-teal">${esc(rp.category)}</span>
            <span class="xs muted">Partner: ${esc(rp.partnerName)}</span>
          </div>
          <h3 class="mt-4">${esc(rp.title)}</h3>
          <p class="xs muted mt-4">${esc(rp.contextDa)}</p>
        </div>
        <span class="btn btn-sm btn-primary">Tal</span>
      </div>
    `
    ).join('');

    return `
      <div class="card">
        <h1>Samtalesimulator (Mexico)</h1>
        <p class="small muted mt-4">Øv frie samtaler om job, rejse og hverdag med voksne mexicanske stemmer og få udtale- og grammatikscore for hvert svar.</p>
      </div>
      ${cards}
    `;
  }

  const rp = state.activeRoleplay;
  const threadHtml = state.roleplayHistory
    .map((m, idx) => {
      if (m.role === 'partner') {
        return `
          <div class="chat-bubble chat-partner">
            <div class="row-between">
              <strong class="xs" style="color:var(--teal)">${esc(rp.partnerName)}</strong>
              <button class="btn btn-sm btn-secondary" data-rp-play="${idx}">▶</button>
            </div>
            <p class="mt-4">${esc(m.es)}</p>
            ${m.da ? `<p class="xs muted mt-4">${esc(m.da)}</p>` : ''}
          </div>
        `;
      }
      return `
        <div class="chat-bubble chat-user">
          <div class="xs muted">Dig</div>
          <p class="mt-4"><strong>${esc(m.es)}</strong></p>
          ${
            m.eval
              ? `<div class="mt-8 xs">
                   ${m.eval.pronunciationScore !== undefined ? `<span class="badge badge-teal">Udtale ${m.eval.pronunciationScore}%</span>` : ''}
                   <span class="badge badge-primary">Grammatik ${m.eval.grammarScore}%</span>
                   <p class="mt-4">${esc(m.eval.grammarFeedbackDa)}</p>
                   ${m.eval.pronunciationFeedbackDa ? `<p class="mt-4">${esc(m.eval.pronunciationFeedbackDa)}</p>` : ''}
                   ${m.eval.correctedSpanish ? `<p class="mt-4"><strong>Naturligere:</strong> <em>${esc(m.eval.correctedSpanish)}</em></p>` : ''}
                 </div>`
              : ''
          }
        </div>
      `;
    })
    .join('');

  return `
    <div class="row-between">
      <button class="btn btn-sm btn-secondary" id="btn-exit-rp">← Scenarier</button>
      <span class="badge badge-teal">${esc(rp.partnerName)}</span>
    </div>

    <div class="card">
      <h3>${esc(rp.title)}</h3>
      <p class="xs muted mt-4">${esc(rp.contextDa)}</p>
      <div class="chat-thread mt-12" id="rp-chat-thread">${threadHtml}</div>
    </div>

    <div class="card">
      <button class="mic-btn ${state.isRecording ? 'recording' : ''}" id="btn-rp-mic" ${state.roleplaySending ? 'disabled' : ''}>
        ${state.isRecording ? '⏹ Stop &amp; send talesvar' : '🎙 Tal dit svar på spansk'}
      </button>
      <div class="row-gap mt-12">
        <input type="text" id="input-rp-text" class="text-input" placeholder="Eller skriv dit svar på spansk..." ${state.roleplaySending ? 'disabled' : ''} />
        <button class="btn btn-primary" id="btn-rp-send-text" ${state.roleplaySending ? 'disabled' : ''}>Send</button>
      </div>
    </div>
  `;
}

function bindConversationEvents() {
  if (!state.activeRoleplay) {
    document.querySelectorAll('[data-start-rp]').forEach((el) => {
      el.addEventListener('click', () => {
        const rp = ROLEPLAY_SCENARIOS.find((r) => r.id === el.dataset.startRp);
        if (!rp) return;
        stopAllAudio();
        state.activeRoleplay = rp;
        state.roleplayHistory = [{ role: 'partner', es: rp.openingEs, da: rp.openingDa }];
        render();
        speakSpanish(rp.openingEs, { voice: rp.voice });
      });
    });
    return;
  }

  const rp = state.activeRoleplay;
  const thread = document.getElementById('rp-chat-thread');
  if (thread) thread.scrollTop = thread.scrollHeight;

  document.getElementById('btn-exit-rp')?.addEventListener('click', () => {
    stopAllAudio();
    state.activeRoleplay = null;
    state.roleplayHistory = [];
    render();
  });

  document.querySelectorAll('[data-rp-play]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const m = state.roleplayHistory[Number(btn.dataset.rpPlay)];
      if (m) speakSpanish(m.es, { voice: rp.voice });
    });
  });

  document.getElementById('btn-rp-mic')?.addEventListener('click', async () => {
    if (!state.isRecording) {
      try {
        stopAllAudio();
        recorder = new VoiceRecorder();
        await recorder.start();
        state.isRecording = true;
        render();
      } catch (err) {
        showToast(err.message || 'Mikrofonfejl');
      }
    } else {
      state.isRecording = false;
      state.roleplaySending = true;
      render();
      const rec = await recorder.stop();
      const evalRes = await evaluateSpokenSpanish({
        audioBase64: rec.base64,
        audioMimeType: rec.mimeType,
        browserTranscript: rec.browserTranscript,
        mode: 'roleplay',
        roleplaySystemPrompt: rp.systemPrompt,
        conversationHistory: state.roleplayHistory
      });

      state.roleplayHistory.push({
        role: 'user',
        es: evalRes.transcript || '(Lydoptagelse sendt)',
        eval: evalRes
      });

      if (evalRes.partnerReplyEs) {
        state.roleplayHistory.push({
          role: 'partner',
          es: evalRes.partnerReplyEs,
          da: evalRes.partnerReplyDa
        });
      }

      const avgTurn = Math.round((evalRes.pronunciationScore + evalRes.grammarScore) / 2);
      await recordExerciseResult({
        scorePercent: avgTurn,
        speakingMetrics: {
          pronunciationScore: evalRes.pronunciationScore,
          grammarScore: evalRes.grammarScore
        }
      });
      await refreshState();
      state.roleplaySending = false;
      render();

      if (evalRes.partnerReplyEs) {
        speakSpanish(evalRes.partnerReplyEs, { voice: rp.voice });
      }
    }
  });

  document.getElementById('btn-rp-send-text')?.addEventListener('click', async () => {
    const input = document.getElementById('input-rp-text');
    const txt = input?.value?.trim();
    if (!txt) return;
    state.roleplaySending = true;
    render();

    const evalRes = await evaluateTextRoleplayTurn({
      userSpanish: txt,
      roleplaySystemPrompt: rp.systemPrompt,
      conversationHistory: state.roleplayHistory
    });

    state.roleplayHistory.push({ role: 'user', es: txt, eval: evalRes });
    state.roleplayHistory.push({
      role: 'partner',
      es: evalRes.partnerReplyEs,
      da: evalRes.partnerReplyDa
    });

    await recordExerciseResult({ scorePercent: evalRes.grammarScore });
    await refreshState();
    state.roleplaySending = false;
    render();
    speakSpanish(evalRes.partnerReplyEs, { voice: rp.voice });
  });
}

// ================= VIEW 4: VOCABULARY & ANKI =================
function prepareAnkiQueue(practiceAll = false) {
  state.ankiPracticeAll = practiceAll;
  const now = Date.now();
  const learned = state.vocab.filter((w) => w.learned);
  const pool = practiceAll ? learned : learned.filter((w) => (w.nextReviewAt || 0) <= now);
  // Prioritize least recently shown / lowest interval
  pool.sort((a, b) => (a.nextReviewAt || 0) - (b.nextReviewAt || 0));
  state.ankiQueue = pool;
  state.ankiIdx = 0;
  state.ankiFlipped = false;
}

function renderVocabView() {
  const learnedCount = state.vocab.filter((w) => w.learned).length;
  const dueCount = state.vocab.filter((w) => w.learned && (w.nextReviewAt || 0) <= Date.now()).length;
  const totalExposures = state.vocab.reduce((acc, w) => acc + (w.timesShown || 0), 0);

  const tabsHtml = `
    <div class="card">
      <div class="row-between">
        <div>
          <h1>Anki &amp; Orddatabase</h1>
          <p class="xs muted mt-4">${learnedCount} lærte ord • ${totalExposures} samlede ordvisninger</p>
        </div>
        <button class="btn btn-sm btn-primary" id="btn-open-word-modal">+ Nyt ord</button>
      </div>
      <div class="row-gap mt-12">
        <button class="btn col ${state.vocabMode === 'anki' ? 'btn-primary' : 'btn-secondary'}" id="btn-mode-anki">
          Anki-kort (${dueCount} klar)
        </button>
        <button class="btn col ${state.vocabMode === 'db' ? 'btn-primary' : 'btn-secondary'}" id="btn-mode-db">
          Orddatabase (${state.vocab.length})
        </button>
      </div>
    </div>
  `;

  if (state.vocabMode === 'anki') {
    if (!state.ankiQueue.length) {
      return (
        tabsHtml +
        `<div class="card anki-card">
          <h2>${learnedCount === 0 ? 'Ingen lærte ord endnu' : 'Alle dagens Anki-kort er gennemgået'}</h2>
          <p class="small muted">
            ${
              learnedCount === 0
                ? 'Start Lektion 1 eller tilføj dine egne ord, så de gemmes i din orddatabase.'
                : 'Godt arbejde! Dine gentagelsesintervaller er opdateret.'
            }
          </p>
          ${
            learnedCount > 0
              ? `<button class="btn btn-secondary mt-8" id="btn-anki-practice-all">Øv alle ${learnedCount} lærte ord igen</button>`
              : ''
          }
        </div>`
      );
    }

    const card = state.ankiQueue[state.ankiIdx];
    return (
      tabsHtml +
      `<div class="card">
        <div class="row-between">
          <span class="badge badge-teal">${esc(card.category)}</span>
          <span class="xs muted">Kort ${state.ankiIdx + 1}/${state.ankiQueue.length} • Vist ${card.timesShown || 0} gange</span>
        </div>

        <div class="anki-card">
          <div class="es-big">${esc(card.es)}</div>
          <p class="small"><em>"${esc(card.exampleEs)}"</em></p>
          <div class="row-actions">
            <button class="btn btn-sm btn-primary" id="btn-anki-play-sent">▶ Hør sætning</button>
            <button class="btn btn-sm btn-secondary" id="btn-anki-play-word">Kun ord</button>
          </div>

          ${
            state.ankiFlipped
              ? `<div class="card-subtle mt-12" style="width:100%;text-align:left">
                   <div><strong>Dansk:</strong> ${esc(card.da)}</div>
                   <div class="small muted mt-4">${esc(card.exampleDa)}</div>
                   ${card.mexicanNote ? `<div class="xs muted mt-8">🇲🇽 ${esc(card.mexicanNote)}</div>` : ''}
                 </div>`
              : `<button class="btn btn-primary mt-12" id="btn-anki-flip">Vis svar &amp; betydning</button>`
          }
        </div>

        ${
          state.ankiFlipped
            ? `<div class="anki-rate-grid mt-8">
                 <button class="btn btn-sm btn-danger" data-anki-rate="1">Igen<br><span class="xs">10m</span></button>
                 <button class="btn btn-sm btn-secondary" data-anki-rate="2">Svær<br><span class="xs">kort</span></button>
                 <button class="btn btn-sm btn-teal" data-anki-rate="3">God<br><span class="xs">${card.intervalDays ? card.intervalDays + 'd+' : '1d'}</span></button>
                 <button class="btn btn-sm btn-primary" data-anki-rate="4">Nem<br><span class="xs">længere</span></button>
               </div>`
            : ''
        }
      </div>`
    );
  }

  // DB Inspector mode
  const q = state.vocabSearch.toLowerCase().trim();
  const filtered = state.vocab.filter((w) => {
    if (state.vocabFilter === 'learned' && !w.learned) return false;
    if (state.vocabFilter === 'new' && w.learned) return false;
    if (state.vocabFilter === 'mastered' && w.status !== 'mastered') return false;
    if (!q) return true;
    return (
      w.es.toLowerCase().includes(q) ||
      w.da.toLowerCase().includes(q) ||
      (w.category || '').toLowerCase().includes(q)
    );
  });

  const rowsHtml = filtered
    .slice(0, 120)
    .map((w) => {
      const totalAns = (w.timesCorrect || 0) + (w.timesWrong || 0);
      const acc = totalAns > 0 ? Math.round((w.timesCorrect / totalAns) * 100) + '%' : '–';
      return `
        <div class="vocab-item">
          <div class="col">
            <div class="row-actions">
              <strong>${esc(w.es)}</strong>
              <span class="badge badge-teal">${esc(w.category)}</span>
            </div>
            <div class="small muted mt-4">${esc(w.da)}</div>
            <div class="xs muted mt-4">
              Vist: <strong>${w.timesShown || 0} gange</strong> • Træfsikkerhed: ${acc} • Status: ${esc(w.status)}
            </div>
          </div>
          <button class="btn btn-sm btn-secondary" data-db-play="${w.id}">▶</button>
        </div>
      `;
    })
    .join('');

  return (
    tabsHtml +
    `<div class="card">
      <div class="row-gap">
        <input type="search" id="input-vocab-search" class="text-input col" placeholder="Søg spansk, dansk eller kategori..." value="${esc(state.vocabSearch)}" />
        <select id="select-vocab-filter" class="text-input" style="width:130px">
          <option value="all" ${state.vocabFilter === 'all' ? 'selected' : ''}>Alle</option>
          <option value="learned" ${state.vocabFilter === 'learned' ? 'selected' : ''}>Lært</option>
          <option value="new" ${state.vocabFilter === 'new' ? 'selected' : ''}>Nye</option>
          <option value="mastered" ${state.vocabFilter === 'mastered' ? 'selected' : ''}>Mestret</option>
        </select>
      </div>
      <div class="mt-12">${rowsHtml || '<p class="small muted">Ingen ord matcher din søgning.</p>'}</div>
    </div>`
  );
}

function bindVocabEvents() {
  document.getElementById('btn-open-word-modal')?.addEventListener('click', () => {
    document.getElementById('word-modal')?.classList.remove('hidden');
  });
  document.getElementById('btn-mode-anki')?.addEventListener('click', () => {
    state.vocabMode = 'anki';
    prepareAnkiQueue(false);
    render();
  });
  document.getElementById('btn-mode-db')?.addEventListener('click', () => {
    state.vocabMode = 'db';
    render();
  });
  document.getElementById('btn-anki-practice-all')?.addEventListener('click', () => {
    prepareAnkiQueue(true);
    render();
  });

  if (state.vocabMode === 'anki' && state.ankiQueue.length) {
    const card = state.ankiQueue[state.ankiIdx];
    document.getElementById('btn-anki-play-sent')?.addEventListener('click', () => speakSpanish(card.exampleEs));
    document.getElementById('btn-anki-play-word')?.addEventListener('click', () => speakSpanish(card.es));
    document.getElementById('btn-anki-flip')?.addEventListener('click', () => {
      state.ankiFlipped = true;
      render();
    });
    document.querySelectorAll('[data-anki-rate]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const quality = Number(btn.dataset.ankiRate);
        await reviewVocabularyCard(card.id, quality);
        await recordExerciseResult({
          scorePercent: quality >= 3 ? 95 : quality === 2 ? 75 : 40,
          wordIds: [card.id]
        });
        await refreshState();
        state.ankiQueue.splice(state.ankiIdx, 1);
        if (quality === 1) {
          const updated = state.vocab.find((v) => v.id === card.id);
          if (updated) state.ankiQueue.push(updated);
        }
        if (state.ankiIdx >= state.ankiQueue.length) state.ankiIdx = 0;
        state.ankiFlipped = false;
        render();
      });
    });
  } else if (state.vocabMode === 'db') {
    document.getElementById('input-vocab-search')?.addEventListener('input', (e) => {
      state.vocabSearch = e.target.value;
      render();
      const el = document.getElementById('input-vocab-search');
      if (el) {
        el.focus();
        el.setSelectionRange(el.value.length, el.value.length);
      }
    });
    document.getElementById('select-vocab-filter')?.addEventListener('change', (e) => {
      state.vocabFilter = e.target.value;
      render();
    });
    document.querySelectorAll('[data-db-play]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const w = state.vocab.find((x) => x.id === btn.dataset.dbPlay);
        if (!w) return;
        await recordWordExposure(w.id, { markLearned: true });
        await refreshState();
        speakSpanish(w.exampleEs || w.es);
        render();
      });
    });
  }
}

// ================= VIEW 5: TRACKER =================
function renderTrackerView() {
  const s = state.trackerSummary;
  const liveToday = {
    ...s.todayLog,
    activeSeconds: Math.max(timer.todaySeconds, s.todayLog.activeSeconds || 0)
  };
  const b = computeDailyScoreBreakdown(liveToday, s.goalMinutes);

  const stripHtml = s.last14
    .map((day) => {
      const dd = day.date.slice(8, 10) + '/' + day.date.slice(5, 7);
      if (!day.log || !day.breakdown) {
        return `<div class="day-cell"><div>${dd}</div><div class="xs muted">–</div></div>`;
      }
      const bd = day.breakdown;
      let cls = '';
      if (day.log.isMissedPenalty) cls = 'missed';
      else if (bd.goalMet) cls = 'met';
      else if (bd.activeMinutes > 0) cls = 'partial';

      return `
        <div class="day-cell ${cls}">
          <div><strong>${dd}</strong></div>
          <div>${bd.totalScore}pt</div>
          <div class="xs muted">${day.log.isMissedPenalty ? 'Glemt' : Math.round(bd.activeMinutes) + 'm'}</div>
        </div>
      `;
    })
    .join('');

  const logsDesc = [...s.allLogs].reverse().slice(0, 20);
  const logsRows = logsDesc
    .map((l) => {
      const bd = l.date === s.todayStr ? b : computeDailyScoreBreakdown(l, s.goalMinutes);
      return `
        <div class="vocab-item">
          <div>
            <strong>${esc(l.date)}</strong>
            <div class="xs muted">${l.isMissedPenalty ? 'Ingen aktivitet – forglemmelse' : `${Math.round(bd.activeMinutes)} min • ${l.exercisesCompleted} øvelser • Kvalitet ${bd.avgQuality}%`}</div>
          </div>
          <span class="badge ${l.isMissedPenalty ? 'badge-danger' : bd.goalMet ? 'badge-success' : 'badge-warn'}">
            ${bd.totalScore} pt
          </span>
        </div>
      `;
    })
    .join('');

  return `
    <div class="card">
      <h1>Daglig Tracker &amp; Score</h1>
      <p class="small muted mt-4">Minimum 15 min/dag. Mere tid og høj øvelseskvalitet giver bonuspoint; glemte dage (-25 pt) eller for lidt tid trækker ned.</p>

      <div class="stat-grid mt-12">
        <div class="stat-box">
          <div class="stat-num">${b.totalScore}</div>
          <div class="stat-lbl">Score i dag</div>
        </div>
        <div class="stat-box">
          <div class="stat-num">${s.completedGoalDays}</div>
          <div class="stat-lbl">15m-dage nået</div>
        </div>
        <div class="stat-box">
          <div class="stat-num" style="color:${s.missedDaysCount ? 'var(--danger)' : 'var(--success)'}">${s.missedDaysCount}</div>
          <div class="stat-lbl">Glemte dage</div>
        </div>
      </div>

      <div class="card-subtle mt-12 small">
        <div class="row-between"><span>Øvelseskvalitet (maks 60 pt):</span><strong>+${b.qualityPoints} pt</strong></div>
        <div class="row-between mt-4"><span>15-min målopfyldelse (maks 40 pt):</span><strong>+${b.timePoints} pt</strong></div>
        <div class="row-between mt-4"><span>Ekstra tidsbonus (+2 pt/min over 15m):</span><strong>+${b.extraBonus} pt</strong></div>
        <div class="row-between mt-4"><span>Fradrag (manglende tid / forglemmelse):</span><strong style="color:var(--danger)">-${b.penaltyPoints} pt</strong></div>
      </div>
    </div>

    <div class="card">
      <h3>Seneste 14 dage</h3>
      <div class="day-strip mt-12">${stripHtml}</div>
    </div>

    <div class="card">
      <h3>Daglig log</h3>
      <div class="mt-8">${logsRows}</div>
    </div>
  `;
}

// ================= MODALS & INIT =================
function setupSettingsModal() {
  const modal = document.getElementById('settings-modal');
  const v1 = document.getElementById('select-voice-1');
  const v2 = document.getElementById('select-voice-2');
  const voiceOpts = ADULT_VOICES.map((v) => `<option value="${v.id}">${esc(v.label)}</option>`).join('');
  if (v1) v1.innerHTML = voiceOpts;
  if (v2) v2.innerHTML = voiceOpts;

  document.getElementById('btn-open-settings')?.addEventListener('click', () => {
    document.getElementById('input-gemini-key').value = state.settings.geminiApiKey || '';
    document.getElementById('select-voice-1').value = state.settings.ttsVoice || 'Gacrux';
    document.getElementById('select-voice-2').value = state.settings.ttsVoice2 || 'Orus';
    document.getElementById('select-speed').value = String(state.settings.speechSpeed || '1.0');
    document.getElementById('select-theme').value = state.settings.theme || 'auto';
    modal?.classList.remove('hidden');
  });

  document.getElementById('btn-close-settings')?.addEventListener('click', () => {
    modal?.classList.add('hidden');
  });

  document.getElementById('btn-save-settings')?.addEventListener('click', async () => {
    await setSetting('geminiApiKey', document.getElementById('input-gemini-key').value.trim());
    await setSetting('ttsVoice', document.getElementById('select-voice-1').value);
    await setSetting('ttsVoice2', document.getElementById('select-voice-2').value);
    await setSetting('speechSpeed', Number(document.getElementById('select-speed').value));
    await setSetting('theme', document.getElementById('select-theme').value);
    await refreshState();
    render();
    showToast('Indstillinger gemt.');
    modal?.classList.add('hidden');
  });

  document.getElementById('btn-test-voice')?.addEventListener('click', async () => {
    await setSetting('geminiApiKey', document.getElementById('input-gemini-key').value.trim());
    await setSetting('ttsVoice', document.getElementById('select-voice-1').value);
    await refreshState();
    speakSpanish('Hola, mucho gusto. Qué padre platicar contigo en español mexicano.');
  });

  document.getElementById('btn-export-db')?.addEventListener('click', async () => {
    const json = await exportDatabaseJSON();
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `platicamx-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('Backup downloadet.');
  });

  document.getElementById('input-import-db')?.addEventListener('change', async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const txt = await file.text();
      await importDatabaseJSON(txt);
      await refreshState();
      render();
      showToast('Orddatabase og historik gendannet!');
      modal?.classList.add('hidden');
    } catch (err) {
      showToast(err.message || 'Fejl ved import.');
    }
  });
}

function setupWordModal() {
  const modal = document.getElementById('word-modal');
  document.getElementById('btn-close-word-modal')?.addEventListener('click', () => {
    modal?.classList.add('hidden');
  });
  document.getElementById('btn-save-custom-word')?.addEventListener('click', async () => {
    try {
      const es = document.getElementById('cw-es').value;
      const da = document.getElementById('cw-da').value;
      const category = document.getElementById('cw-cat').value;
      const exampleEs = document.getElementById('cw-ex-es').value;
      const exampleDa = document.getElementById('cw-ex-da').value;
      await addCustomWord({ es, da, category, exampleEs, exampleDa });
      document.getElementById('cw-es').value = '';
      document.getElementById('cw-da').value = '';
      document.getElementById('cw-ex-es').value = '';
      document.getElementById('cw-ex-da').value = '';
      await refreshState();
      prepareAnkiQueue(state.ankiPracticeAll);
      render();
      modal?.classList.add('hidden');
      showToast('Nyt ord gemt i databasen.');
    } catch (err) {
      showToast(err.message || 'Kunne ikke gemme ord.');
    }
  });
}

function setupPWA() {
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  }
  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    state.deferredInstallPrompt = e;
    const btn = document.getElementById('btn-install-pwa');
    if (btn) btn.classList.remove('hidden');
  });
  document.getElementById('btn-install-pwa')?.addEventListener('click', async () => {
    if (!state.deferredInstallPrompt) return;
    state.deferredInstallPrompt.prompt();
    await state.deferredInstallPrompt.userChoice;
    state.deferredInstallPrompt = null;
  });
}

async function boot() {
  await initDatabase();
  await timer.init();
  await refreshState();
  prepareAnkiQueue(false);
  setupSettingsModal();
  setupWordModal();
  setupPWA();

  document.querySelectorAll('.nav-btn').forEach((btn) => {
    btn.addEventListener('click', async () => {
      stopAllAudio();
      state.activeTab = btn.dataset.tab;
      if (state.activeTab === 'vocab') {
        await refreshState();
        prepareAnkiQueue(false);
      } else if (state.activeTab === 'tracker') {
        await timer.flush();
        await refreshState();
      }
      render();
    });
  });

  render();
}

boot();
