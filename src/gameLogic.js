
export const ROUND_DURATION = 60;
export const STORAGE_KEY = "strooprush_best";

// Calculate average response time
export const average = (values) =>
  values.length
    ? values.reduce((sum, value) => sum + value, 0) /
      values.length
    : 0;

// Calculate final game results
export function calculateResults(data) {
  const total = data.correct + data.incorrect;

  return {
    correct: data.correct,
    incorrect: data.incorrect,
    total,
    accuracy: total
      ? (data.correct / total) * 100
      : 0,
    average: average(data.times),
    fastest: data.times.length
      ? Math.min(...data.times)
      : 0,
    slowest: data.times.length
      ? Math.max(...data.times)
      : 0,
  };
}

// Calculate remaining countdown time
export function getRemainingTime(
  startedAt,
  now,
  duration = ROUND_DURATION
) {
  const elapsed = (now - startedAt) / 1000;

  return Math.max(0, duration - elapsed);
}

// Read saved personal best
export function readBest(storage = globalThis.localStorage) {
  try {
    return JSON.parse(storage.getItem(STORAGE_KEY)) || null;
  } catch {
    return null;
  }
}

// Save improved personal best
export function updateBest(
  summary,
  previous,
  storage = globalThis.localStorage
) {
  const improved =
    !previous ||
    summary.correct > previous.correct ||
    (summary.correct === previous.correct &&
      (previous.average === 0 ||
        summary.average < previous.average));

  if (!improved) return previous;

  const next = {
    correct: summary.correct,
    accuracy: summary.accuracy,
    average: summary.average,
  };

  try {
    storage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Game can still finish if storage is unavailable.
  }

  return next;
}
