const HISTORY_KEY = 'typemaster_history_v1';
const THEME_KEY = 'typemaster_theme_v1';
const CUSTOM_TEXT_KEY = 'typemaster_custom_text_v1';
const MAX_HISTORY_ITEMS = 15;

export function loadHistory() {
  try {
    const raw = localStorage.getItem(HISTORY_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.slice(0, MAX_HISTORY_ITEMS) : [];
  } catch {
    return [];
  }
}

export function saveSessionToHistory(session) {
  const existing = loadHistory();
  const updated = [session, ...existing].slice(0, MAX_HISTORY_ITEMS);
  try {
    localStorage.setItem(HISTORY_KEY, JSON.stringify(updated));
  } catch {
    // Ignore storage quota errors
  }
  return updated;
}

export function clearHistoryStorage() {
  try {
    localStorage.removeItem(HISTORY_KEY);
  } catch {
    // Ignore
  }
  return [];
}

export function computeHistorySummary(history) {
  if (!history || history.length === 0) {
    return { personalBestWpm: 0, averageAccuracy: 0, totalTests: 0 };
  }
  const personalBestWpm = Math.max(...history.map((item) => item.netWpm || 0));
  const totalAcc = history.reduce((sum, item) => sum + (item.accuracy || 0), 0);
  const averageAccuracy = Math.round(totalAcc / history.length);
  return {
    personalBestWpm,
    averageAccuracy,
    totalTests: history.length,
  };
}

export function loadTheme() {
  try {
    const saved = localStorage.getItem(THEME_KEY);
    if (saved === 'light' || saved === 'dark') return saved;
  } catch {
    // Ignore
  }
  return 'dark';
}

export function saveTheme(theme) {
  try {
    localStorage.setItem(THEME_KEY, theme);
  } catch {
    // Ignore
  }
}

export function loadCustomText(fallback) {
  try {
    const saved = localStorage.getItem(CUSTOM_TEXT_KEY);
    if (saved && saved.trim().length > 0) return saved;
  } catch {
    // Ignore
  }
  return fallback;
}

export function saveCustomText(text) {
  try {
    localStorage.setItem(CUSTOM_TEXT_KEY, text);
  } catch {
    // Ignore
  }
}
