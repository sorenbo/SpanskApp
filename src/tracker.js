import {
  addDaysToDateStr,
  getAllDailyLogs,
  getDailyLog,
  getLocalDateStr,
  getSetting,
  saveDailyLog
} from './db.js';

export const DEFAULT_GOAL_MINUTES = 15;
export const MISSED_DAY_PENALTY = 25;

export function computeDailyScoreBreakdown(log, goalMinutes = DEFAULT_GOAL_MINUTES) {
  if (!log) {
    return {
      activeMinutes: 0,
      avgQuality: 0,
      qualityPoints: 0,
      timePoints: 0,
      extraBonus: 0,
      penaltyPoints: MISSED_DAY_PENALTY,
      totalScore: -MISSED_DAY_PENALTY,
      goalMet: false,
      statusLabel: 'Glemt dag'
    };
  }

  if (log.isMissedPenalty) {
    const pen = log.penaltyPoints || MISSED_DAY_PENALTY;
    return {
      activeMinutes: Math.round((log.activeSeconds || 0) / 60),
      avgQuality: 0,
      qualityPoints: 0,
      timePoints: 0,
      extraBonus: 0,
      penaltyPoints: pen,
      totalScore: -pen,
      goalMet: false,
      statusLabel: 'Glemt dag'
    };
  }

  const activeMinutes = (log.activeSeconds || 0) / 60;
  const avgQuality = log.scoreCount > 0 ? log.scoreSum / log.scoreCount : 0;
  const qualityPoints = Math.round(avgQuality * 0.6); // op til 60 point
  const goalMet = activeMinutes >= goalMinutes;

  let timePoints = 0;
  let extraBonus = 0;
  let penaltyPoints = 0;

  if (goalMet) {
    timePoints = 40;
    const extraMinutes = activeMinutes - goalMinutes;
    extraBonus = Math.min(30, Math.round(extraMinutes * 2));
  } else {
    timePoints = Math.round((activeMinutes / goalMinutes) * 40);
    // Fradrag for manglende tid under 15 min (forsvinder når 15 min nås!)
    penaltyPoints = Math.round((goalMinutes - activeMinutes) * 1.5);
  }

  const totalScore = qualityPoints + timePoints + extraBonus - penaltyPoints;

  let statusLabel = 'I gang';
  if (goalMet && extraBonus >= 10) statusLabel = 'Ekstra stærk dag';
  else if (goalMet) statusLabel = '15-min mål nået';
  else if (activeMinutes > 0) statusLabel = 'Under 15 min (fradrag)';
  else statusLabel = 'Ikke startet';

  return {
    activeMinutes,
    avgQuality: Math.round(avgQuality),
    qualityPoints,
    timePoints,
    extraBonus,
    penaltyPoints,
    totalScore,
    goalMet,
    statusLabel
  };
}

export async function syncMissedDaysAndGetSummary() {
  const todayStr = getLocalDateStr();
  const goalMinutes = (await getSetting('dailyGoalMinutes', DEFAULT_GOAL_MINUTES)) || DEFAULT_GOAL_MINUTES;
  const firstSeen = (await getSetting('firstSeenDate', todayStr)) || todayStr;
  const logs = await getAllDailyLogs();

  const logMap = new Map();
  for (const l of logs) logMap.set(l.date, l);

  // Determine earliest date to audit
  let cursor = firstSeen;
  if (logs.length > 0 && logs[0].date < cursor) {
    cursor = logs[0].date;
  }

  // Audit every day strictly before today
  while (cursor < todayStr) {
    const existing = logMap.get(cursor);
    if (!existing) {
      const missedLog = {
        date: cursor,
        activeSeconds: 0,
        exercisesCompleted: 0,
        scoreSum: 0,
        scoreCount: 0,
        speakingScores: [],
        wordsPracticedIds: [],
        isMissedPenalty: true,
        penaltyPoints: MISSED_DAY_PENALTY,
        finalDailyScore: -MISSED_DAY_PENALTY
      };
      await saveDailyLog(missedLog);
      logMap.set(cursor, missedLog);
    } else if (!existing.isMissedPenalty && existing.activeSeconds < 60 && existing.exercisesCompleted === 0) {
      existing.isMissedPenalty = true;
      existing.penaltyPoints = MISSED_DAY_PENALTY;
      existing.finalDailyScore = -MISSED_DAY_PENALTY;
      await saveDailyLog(existing);
    } else {
      const breakdown = computeDailyScoreBreakdown(existing, goalMinutes);
      if (existing.finalDailyScore !== breakdown.totalScore) {
        existing.finalDailyScore = breakdown.totalScore;
        await saveDailyLog(existing);
      }
    }
    cursor = addDaysToDateStr(cursor, 1);
  }

  // Ensure today exists in logMap
  const todayLog = await getDailyLog(todayStr);
  const todayBreakdown = computeDailyScoreBreakdown(todayLog, goalMinutes);
  todayLog.finalDailyScore = todayBreakdown.totalScore;
  await saveDailyLog(todayLog);
  logMap.set(todayStr, todayLog);

  const sortedLogs = Array.from(logMap.values()).sort((a, b) => a.date.localeCompare(b.date));

  // Calculate active 15-min streak (count consecutive days ending today or yesterday if today not yet done)
  let streak = 0;
  let checkDate = todayBreakdown.goalMet ? todayStr : addDaysToDateStr(todayStr, -1);
  while (true) {
    const l = logMap.get(checkDate);
    if (!l || l.isMissedPenalty) break;
    const b = computeDailyScoreBreakdown(l, goalMinutes);
    if (!b.goalMet) break;
    streak += 1;
    checkDate = addDaysToDateStr(checkDate, -1);
  }

  // Last 14 days array for calendar/chart
  const last14 = [];
  for (let i = 13; i >= 0; i--) {
    const d = addDaysToDateStr(todayStr, -i);
    const l = logMap.get(d);
    const b = l ? computeDailyScoreBreakdown(l, goalMinutes) : null;
    last14.push({ date: d, log: l || null, breakdown: b });
  }

  const last7Logs = last14.slice(7).filter((x) => x.breakdown !== null);
  const avg7DayScore = last7Logs.length
    ? Math.round(last7Logs.reduce((acc, x) => acc + x.breakdown.totalScore, 0) / last7Logs.length)
    : todayBreakdown.totalScore;

  const missedDaysCount = sortedLogs.filter((l) => l.isMissedPenalty).length;
  const completedGoalDays = sortedLogs.filter(
    (l) => !l.isMissedPenalty && computeDailyScoreBreakdown(l, goalMinutes).goalMet
  ).length;

  return {
    todayStr,
    goalMinutes,
    todayLog,
    todayBreakdown,
    streak,
    avg7DayScore,
    missedDaysCount,
    completedGoalDays,
    last14,
    allLogs: sortedLogs
  };
}

export class StudyTimer {
  constructor(onTick) {
    this.onTick = onTick;
    this.lastInteractionTs = Date.now();
    this.pendingSeconds = 0;
    this.todaySeconds = 0;
    this.isStudyingMode = false;
    this.intervalId = null;
    this.currentDateStr = getLocalDateStr();
  }

  async init() {
    const todayLog = await getDailyLog(this.currentDateStr);
    this.todaySeconds = todayLog.activeSeconds || 0;
    this.bindActivityListeners();
    this.startTicker();
  }

  setStudyingMode(active) {
    this.isStudyingMode = active;
    if (active) this.lastInteractionTs = Date.now();
  }

  markInteraction() {
    this.lastInteractionTs = Date.now();
  }

  bindActivityListeners() {
    const bump = () => this.markInteraction();
    ['pointerdown', 'keydown', 'scroll', 'touchstart'].forEach((evt) => {
      window.addEventListener(evt, bump, { passive: true });
    });
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        this.flush();
      } else {
        this.lastInteractionTs = Date.now();
      }
    });
    window.addEventListener('beforeunload', () => this.flush());
  }

  startTicker() {
    if (this.intervalId) clearInterval(this.intervalId);
    this.intervalId = setInterval(async () => {
      if (document.hidden) return;
      const nowDate = getLocalDateStr();
      if (nowDate !== this.currentDateStr) {
        await this.flush();
        this.currentDateStr = nowDate;
        const freshLog = await getDailyLog(nowDate);
        this.todaySeconds = freshLog.activeSeconds || 0;
      }

      const idleMs = Date.now() - this.lastInteractionTs;
      // Count active seconds if interacting within last 90s (or 180s while inside active lesson/roleplay)
      const maxIdle = this.isStudyingMode ? 180000 : 90000;
      if (idleMs <= maxIdle) {
        this.todaySeconds += 1;
        this.pendingSeconds += 1;
        if (this.pendingSeconds >= 5) {
          await this.flush();
        }
        if (this.onTick) this.onTick(this.todaySeconds);
      }
    }, 1000);
  }

  async flush() {
    if (this.pendingSeconds <= 0) return;
    const toAdd = this.pendingSeconds;
    this.pendingSeconds = 0;

    const goalMinutes = (await getSetting('dailyGoalMinutes', DEFAULT_GOAL_MINUTES)) || DEFAULT_GOAL_MINUTES;
    const log = await getDailyLog(this.currentDateStr);
    log.activeSeconds = (log.activeSeconds || 0) + toAdd;
    log.isMissedPenalty = false;
    log.penaltyPoints = 0;
    log.finalDailyScore = computeDailyScoreBreakdown(log, goalMinutes).totalScore;
    await saveDailyLog(log);
  }
}

export async function recordExerciseResult({ scorePercent, speakingMetrics = null, wordIds = [] }) {
  const todayStr = getLocalDateStr();
  const goalMinutes = (await getSetting('dailyGoalMinutes', DEFAULT_GOAL_MINUTES)) || DEFAULT_GOAL_MINUTES;
  const log = await getDailyLog(todayStr);

  log.exercisesCompleted = (log.exercisesCompleted || 0) + 1;
  log.scoreSum = (log.scoreSum || 0) + Math.max(0, Math.min(100, Math.round(scorePercent)));
  log.scoreCount = (log.scoreCount || 0) + 1;
  log.isMissedPenalty = false;
  log.penaltyPoints = 0;

  if (speakingMetrics) {
    log.speakingScores = log.speakingScores || [];
    log.speakingScores.push({
      pronunciation: speakingMetrics.pronunciationScore,
      grammar: speakingMetrics.grammarScore,
      ts: new Date().toISOString()
    });
  }

  if (wordIds.length) {
    const set = new Set(log.wordsPracticedIds || []);
    for (const id of wordIds) set.add(id);
    log.wordsPracticedIds = Array.from(set);
  }

  log.finalDailyScore = computeDailyScoreBreakdown(log, goalMinutes).totalScore;
  await saveDailyLog(log);
  return log;
}
