import { getAllCurriculumWords } from './curriculum.js';

const DB_NAME = 'platicamx_db';
const DB_VERSION = 1;

let dbPromise = null;

export function getLocalDateStr(date = new Date()) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function addDaysToDateStr(dateStr, deltaDays) {
  const [y, m, d] = dateStr.split('-').map(Number);
  const dt = new Date(y, m - 1, d);
  dt.setDate(dt.getDate() + deltaDays);
  return getLocalDateStr(dt);
}

export function openDB() {
  if (dbPromise) return dbPromise;
  dbPromise = new Promise((resolve, reject) => {
    const req = indexedDB.open(DB_NAME, DB_VERSION);
    req.onupgradeneeded = (e) => {
      const db = e.target.result;
      if (!db.objectStoreNames.contains('vocabulary')) {
        const vocabStore = db.createObjectStore('vocabulary', { keyPath: 'id' });
        vocabStore.createIndex('category', 'category', { unique: false });
        vocabStore.createIndex('learned', 'learned', { unique: false });
        vocabStore.createIndex('nextReviewAt', 'nextReviewAt', { unique: false });
      }
      if (!db.objectStoreNames.contains('dailyLogs')) {
        db.createObjectStore('dailyLogs', { keyPath: 'date' });
      }
      if (!db.objectStoreNames.contains('lessonProgress')) {
        db.createObjectStore('lessonProgress', { keyPath: 'lessonId' });
      }
      if (!db.objectStoreNames.contains('settings')) {
        db.createObjectStore('settings', { keyPath: 'key' });
      }
      if (!db.objectStoreNames.contains('audioCache')) {
        const ac = db.createObjectStore('audioCache', { keyPath: 'cacheKey' });
        ac.createIndex('createdAt', 'createdAt', { unique: false });
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
  return dbPromise;
}

async function txStore(storeName, mode, fn) {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(storeName, mode);
    const store = tx.objectStore(storeName);
    const result = fn(store, tx);
    tx.oncomplete = () => resolve(result?._value !== undefined ? result._value : result);
    tx.onerror = () => reject(tx.error);
  });
}

function reqPromise(req) {
  return new Promise((resolve, reject) => {
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

export async function initDatabase() {
  const db = await openDB();

  // Seed default settings if missing
  const defaultSettings = {
    geminiApiKey: '',
    ttsVoice: 'Gacrux',
    ttsVoice2: 'Orus',
    speechSpeed: 1.0,
    dailyGoalMinutes: 15,
    theme: 'auto',
    firstSeenDate: getLocalDateStr()
  };

  const tx = db.transaction(['settings', 'vocabulary'], 'readwrite');
  const settingsStore = tx.objectStore('settings');
  const vocabStore = tx.objectStore('vocabulary');

  for (const [key, value] of Object.entries(defaultSettings)) {
    const existing = await reqPromise(settingsStore.get(key));
    if (!existing) {
      settingsStore.put({ key, value });
    }
  }

  const curriculumWords = getAllCurriculumWords();
  for (const cw of curriculumWords) {
    const existing = await reqPromise(vocabStore.get(cw.id));
    if (!existing) {
      vocabStore.put({
        ...cw,
        source: 'curriculum',
        timesShown: 0,
        timesCorrect: 0,
        timesWrong: 0,
        lastShownAt: null,
        learned: false,
        easeFactor: 2.5,
        intervalDays: 0,
        repetitions: 0,
        nextReviewAt: 0,
        status: 'new'
      });
    }
  }

  await new Promise((resolve, reject) => {
    tx.oncomplete = resolve;
    tx.onerror = () => reject(tx.error);
  });
}

// ================= SETTINGS =================
export async function getAllSettings() {
  const db = await openDB();
  const tx = db.transaction('settings', 'readonly');
  const rows = await reqPromise(tx.objectStore('settings').getAll());
  const map = {};
  for (const r of rows) map[r.key] = r.value;
  return map;
}

export async function getSetting(key, fallback = null) {
  const db = await openDB();
  const tx = db.transaction('settings', 'readonly');
  const row = await reqPromise(tx.objectStore('settings').get(key));
  return row ? row.value : fallback;
}

export async function setSetting(key, value) {
  const db = await openDB();
  const tx = db.transaction('settings', 'readwrite');
  tx.objectStore('settings').put({ key, value });
  return new Promise((resolve, reject) => {
    tx.oncomplete = resolve;
    tx.onerror = () => reject(tx.error);
  });
}

// ================= VOCABULARY & ANKI SM-2 =================
export async function getAllVocabulary() {
  const db = await openDB();
  const tx = db.transaction('vocabulary', 'readonly');
  return reqPromise(tx.objectStore('vocabulary').getAll());
}

export async function getWord(id) {
  const db = await openDB();
  const tx = db.transaction('vocabulary', 'readonly');
  return reqPromise(tx.objectStore('vocabulary').get(id));
}

export async function recordWordExposure(wordId, { markLearned = true, correct = null } = {}) {
  const db = await openDB();
  const tx = db.transaction('vocabulary', 'readwrite');
  const store = tx.objectStore('vocabulary');
  const word = await reqPromise(store.get(wordId));
  if (!word) return null;

  word.timesShown = (word.timesShown || 0) + 1;
  word.lastShownAt = new Date().toISOString();
  if (markLearned && !word.learned) {
    word.learned = true;
    word.status = word.status === 'new' ? 'learning' : word.status;
    word.nextReviewAt = word.nextReviewAt || Date.now();
  }
  if (correct === true) word.timesCorrect = (word.timesCorrect || 0) + 1;
  if (correct === false) word.timesWrong = (word.timesWrong || 0) + 1;

  store.put(word);
  await new Promise((resolve, reject) => {
    tx.oncomplete = resolve;
    tx.onerror = () => reject(tx.error);
  });
  return word;
}

export async function recordWordsExposureBatch(wordIds, opts = {}) {
  for (const id of wordIds) {
    await recordWordExposure(id, opts);
  }
}

/**
 * SM-2 spaced repetition review rating:
 * quality: 1 = Igen (Again), 2 = Svær (Hard), 3 = God (Good), 4 = Nem (Easy)
 */
export async function reviewVocabularyCard(wordId, quality) {
  const db = await openDB();
  const tx = db.transaction('vocabulary', 'readwrite');
  const store = tx.objectStore('vocabulary');
  const word = await reqPromise(store.get(wordId));
  if (!word) return null;

  const now = Date.now();
  word.timesShown = (word.timesShown || 0) + 1;
  word.lastShownAt = new Date().toISOString();
  word.learned = true;

  let ef = word.easeFactor || 2.5;
  let reps = word.repetitions || 0;
  let interval = word.intervalDays || 0;

  if (quality <= 1) {
    // Again
    word.timesWrong = (word.timesWrong || 0) + 1;
    reps = 0;
    interval = 0;
    ef = Math.max(1.3, ef - 0.2);
    word.status = 'learning';
    word.nextReviewAt = now + 10 * 60 * 1000; // 10 minutes
  } else {
    word.timesCorrect = (word.timesCorrect || 0) + 1;
    if (quality === 2) {
      // Hard
      interval = reps === 0 ? 1 : Math.max(1, Math.round(interval * 1.2));
      ef = Math.max(1.3, ef - 0.15);
      reps += 1;
    } else if (quality === 3) {
      // Good
      if (reps === 0) interval = 1;
      else if (reps === 1) interval = 4;
      else interval = Math.round(interval * ef);
      reps += 1;
    } else {
      // Easy
      if (reps === 0) interval = 3;
      else if (reps === 1) interval = 7;
      else interval = Math.round(interval * ef * 1.3);
      ef = Math.min(3.0, ef + 0.1);
      reps += 1;
    }
    word.status = interval >= 14 ? 'mastered' : 'review';
    word.nextReviewAt = now + interval * 24 * 60 * 60 * 1000;
  }

  word.easeFactor = Number(ef.toFixed(2));
  word.repetitions = reps;
  word.intervalDays = interval;

  store.put(word);
  await new Promise((resolve, reject) => {
    tx.oncomplete = resolve;
    tx.onerror = () => reject(tx.error);
  });
  return word;
}

export async function addCustomWord({ es, da, category = 'Egen', mexicanNote = '', exampleEs = '', exampleDa = '' }) {
  const cleanEs = es.trim();
  const cleanDa = da.trim();
  if (!cleanEs || !cleanDa) throw new Error('Spansk og dansk skal udfyldes.');

  const id = 'w_custom_' + cleanEs.toLowerCase().replace(/[^a-z0-9]+/g, '_').slice(0, 30) + '_' + Date.now().toString(36);
  const word = {
    id,
    es: cleanEs,
    da: cleanDa,
    category,
    mexicanNote: mexicanNote.trim() || 'Tilføjet personligt ord til din database.',
    exampleEs: exampleEs.trim() || cleanEs,
    exampleDa: exampleDa.trim() || cleanDa,
    source: 'custom',
    lessonId: 'custom',
    lessonTitle: 'Egne ord',
    timesShown: 1,
    timesCorrect: 0,
    timesWrong: 0,
    lastShownAt: new Date().toISOString(),
    learned: true,
    easeFactor: 2.5,
    intervalDays: 0,
    repetitions: 0,
    nextReviewAt: Date.now(),
    status: 'learning'
  };

  const db = await openDB();
  const tx = db.transaction('vocabulary', 'readwrite');
  tx.objectStore('vocabulary').put(word);
  await new Promise((resolve, reject) => {
    tx.oncomplete = resolve;
    tx.onerror = () => reject(tx.error);
  });
  return word;
}

// ================= DAILY LOGS =================
export async function getDailyLog(dateStr = getLocalDateStr()) {
  const db = await openDB();
  const tx = db.transaction('dailyLogs', 'readonly');
  const existing = await reqPromise(tx.objectStore('dailyLogs').get(dateStr));
  if (existing) return existing;
  return {
    date: dateStr,
    activeSeconds: 0,
    exercisesCompleted: 0,
    scoreSum: 0,
    scoreCount: 0,
    speakingScores: [],
    wordsPracticedIds: [],
    isMissedPenalty: false,
    penaltyPoints: 0,
    finalDailyScore: 0
  };
}

export async function saveDailyLog(log) {
  const db = await openDB();
  const tx = db.transaction('dailyLogs', 'readwrite');
  tx.objectStore('dailyLogs').put(log);
  return new Promise((resolve, reject) => {
    tx.oncomplete = resolve;
    tx.onerror = () => reject(tx.error);
  });
}

export async function getAllDailyLogs() {
  const db = await openDB();
  const tx = db.transaction('dailyLogs', 'readonly');
  const logs = await reqPromise(tx.objectStore('dailyLogs').getAll());
  return logs.sort((a, b) => a.date.localeCompare(b.date));
}

// ================= LESSON PROGRESS =================
export async function getAllLessonProgress() {
  const db = await openDB();
  const tx = db.transaction('lessonProgress', 'readonly');
  const rows = await reqPromise(tx.objectStore('lessonProgress').getAll());
  const map = {};
  for (const r of rows) map[r.lessonId] = r;
  return map;
}

export async function markLessonCompleted(lessonId, scorePercent) {
  const db = await openDB();
  const tx = db.transaction('lessonProgress', 'readwrite');
  const store = tx.objectStore('lessonProgress');
  const existing = (await reqPromise(store.get(lessonId))) || {
    lessonId,
    completedCount: 0,
    bestScore: 0,
    lastCompletedAt: null
  };
  existing.completedCount += 1;
  existing.bestScore = Math.max(existing.bestScore, Math.round(scorePercent));
  existing.lastCompletedAt = new Date().toISOString();
  store.put(existing);
  return new Promise((resolve, reject) => {
    tx.oncomplete = resolve;
    tx.onerror = () => reject(tx.error);
  });
}

// ================= AUDIO CACHE =================
export async function getCachedAudio(cacheKey) {
  const db = await openDB();
  const tx = db.transaction('audioCache', 'readonly');
  return reqPromise(tx.objectStore('audioCache').get(cacheKey));
}

export async function putCachedAudio(cacheKey, mimeType, base64) {
  const db = await openDB();
  const tx = db.transaction('audioCache', 'readwrite');
  const store = tx.objectStore('audioCache');
  store.put({ cacheKey, mimeType, base64, createdAt: Date.now() });

  // Trim cache if > 120 items
  const all = await reqPromise(store.getAll());
  if (all.length > 120) {
    all.sort((a, b) => a.createdAt - b.createdAt);
    const toDelete = all.slice(0, all.length - 120);
    for (const item of toDelete) store.delete(item.cacheKey);
  }
  return new Promise((resolve, reject) => {
    tx.oncomplete = resolve;
    tx.onerror = () => reject(tx.error);
  });
}

// ================= EXPORT / IMPORT BACKUP =================
export async function exportDatabaseJSON() {
  const [vocabulary, dailyLogs, lessonProgress, settings] = await Promise.all([
    getAllVocabulary(),
    getAllDailyLogs(),
    getAllLessonProgress(),
    getAllSettings()
  ]);
  const safeSettings = { ...settings };
  delete safeSettings.geminiApiKey; // Don't accidentally leak API key in shared backups unless re-entered
  return JSON.stringify({
    app: 'PlaticaMX',
    version: 1,
    exportedAt: new Date().toISOString(),
    vocabulary,
    dailyLogs,
    lessonProgress: Object.values(lessonProgress),
    settings: safeSettings
  }, null, 2);
}

export async function importDatabaseJSON(jsonText) {
  const data = JSON.parse(jsonText);
  if (!data || data.app !== 'PlaticaMX' || !Array.isArray(data.vocabulary)) {
    throw new Error('Ugyldig backup-fil for PláticaMX.');
  }
  const db = await openDB();
  const tx = db.transaction(['vocabulary', 'dailyLogs', 'lessonProgress', 'settings'], 'readwrite');
  const vStore = tx.objectStore('vocabulary');
  const dStore = tx.objectStore('dailyLogs');
  const lStore = tx.objectStore('lessonProgress');
  const sStore = tx.objectStore('settings');

  for (const v of data.vocabulary) vStore.put(v);
  for (const d of (data.dailyLogs || [])) dStore.put(d);
  for (const l of (data.lessonProgress || [])) lStore.put(l);
  if (data.settings) {
    for (const [key, value] of Object.entries(data.settings)) {
      if (key !== 'geminiApiKey') sStore.put({ key, value });
    }
  }
  return new Promise((resolve, reject) => {
    tx.oncomplete = resolve;
    tx.onerror = () => reject(tx.error);
  });
}
