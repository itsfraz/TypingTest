const SHIFT_KEY_MAP = {
  '!': 'Shift + 1',
  '@': 'Shift + 2',
  '#': 'Shift + 3',
  '$': 'Shift + 4',
  '%': 'Shift + 5',
  '^': 'Shift + 6',
  '&': 'Shift + 7',
  '*': 'Shift + 8',
  '(': 'Shift + 9',
  ')': 'Shift + 0',
  '_': 'Shift + -',
  '+': 'Shift + =',
  '{': 'Shift + [',
  '}': 'Shift + ]',
  '|': 'Shift + \\',
  ':': 'Shift + ;',
  '"': "Shift + '",
  '<': 'Shift + ,',
  '>': 'Shift + .',
  '?': 'Shift + /',
  '~': 'Shift + `',
};

/**
 * Formats an expected character into a human-readable key label.
 */
export function formatKeyLabel(char) {
  if (char === ' ') return 'Space';
  if (char === '\n') return 'Enter';
  if (SHIFT_KEY_MAP[char]) return SHIFT_KEY_MAP[char];
  if (char >= 'A' && char <= 'Z') return `Shift + ${char.toLowerCase()}`;
  return char;
}

/**
 * Returns word boundaries [{ word, start, end, wordIndex }] for a target string.
 */
export function getWordRanges(text) {
  const ranges = [];
  let i = 0;
  let wordIndex = 0;

  while (i < text.length) {
    while (i < text.length && text[i] === ' ') i++;
    if (i >= text.length) break;
    const start = i;
    while (i < text.length && text[i] !== ' ') i++;
    const end = i;
    ranges.push({
      word: text.slice(start, end),
      start,
      end,
      wordIndex: wordIndex++,
    });
  }

  return ranges;
}

/**
 * Finds the word range containing a given character index.
 */
export function findWordAtIndex(wordRanges, charIndex) {
  for (let i = 0; i < wordRanges.length; i++) {
    const r = wordRanges[i];
    if (charIndex >= r.start && charIndex < r.end) {
      return r;
    }
  }
  return null;
}

/**
 * Computes real-time and final typing analytics.
 */
export function computeTypingMetrics({
  targetText,
  userInput,
  totalKeystrokes,
  incorrectKeystrokes,
  backspaceCount,
  elapsedMs,
  keyErrors = {},
  mistypedWords = {},
  wpmSamples = [],
}) {
  const len = Math.min(userInput.length, targetText.length);
  let correctChars = 0;
  let uncorrectedErrors = 0;

  for (let i = 0; i < len; i++) {
    if (userInput[i] === targetText[i]) {
      correctChars++;
    } else {
      uncorrectedErrors++;
    }
  }

  // Guard against division by zero on the very first millisecond
  const safeMinutes = Math.max(elapsedMs / 60000, 0.5 / 60);
  const netWpm = elapsedMs > 0 ? Math.max(0, Math.round((correctChars / 5) / safeMinutes)) : 0;
  const rawWpm = elapsedMs > 0 ? Math.max(0, Math.round((totalKeystrokes / 5) / safeMinutes)) : 0;

  const accuracy =
    totalKeystrokes > 0
      ? Math.max(0, Math.min(100, Math.round(((totalKeystrokes - incorrectKeystrokes) / totalKeystrokes) * 100)))
      : 100;

  // Top 5 weakest keys sorted by miss count descending
  const weakestKeys = Object.entries(keyErrors)
    .filter(([, count]) => count > 0)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5)
    .map(([char, count]) => ({
      char,
      label: formatKeyLabel(char),
      count,
    }));

  // Build misspelled words list from both recorded typos and any uncorrected words
  const wordRanges = getWordRanges(targetText);
  const misspelledMap = new Map();

  for (const [idxStr, entry] of Object.entries(mistypedWords)) {
    misspelledMap.set(Number(idxStr), {
      wordIndex: Number(idxStr),
      expected: entry.expected,
      typed: entry.typed,
    });
  }

  for (const range of wordRanges) {
    if (range.start >= userInput.length) break;
    const typedSlice = userInput.slice(range.start, Math.min(range.end, userInput.length));
    if (typedSlice.length === range.word.length && typedSlice !== range.word) {
      misspelledMap.set(range.wordIndex, {
        wordIndex: range.wordIndex,
        expected: range.word,
        typed: typedSlice,
      });
    }
  }

  const misspelledWords = Array.from(misspelledMap.values()).sort(
    (a, b) => a.wordIndex - b.wordIndex
  );

  // Consistency score (0-100) based on coefficient of variation of sampled Net WPM
  let consistency = 100;
  if (wpmSamples.length >= 2) {
    const values = wpmSamples.map((s) => s.netWpm);
    const mean = values.reduce((sum, v) => sum + v, 0) / values.length;
    if (mean > 0) {
      const variance = values.reduce((sum, v) => sum + (v - mean) ** 2, 0) / values.length;
      const stdDev = Math.sqrt(variance);
      consistency = Math.max(0, Math.min(100, Math.round(100 - (stdDev / mean) * 100)));
    }
  }

  return {
    netWpm,
    rawWpm,
    accuracy,
    backspaceCount,
    totalKeystrokes,
    totalTypos: incorrectKeystrokes,
    uncorrectedErrors,
    correctChars,
    weakestKeys,
    misspelledWords,
    wpmSamples,
    consistency,
  };
}
