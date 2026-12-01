import React, { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import Header from './components/Header';
import ControlBar from './components/ControlBar';
import StatsPanel from './components/StatsPanel';
import TypingArea from './components/TypingArea';
import ResultModal from './components/ResultModal';
import HistoryPanel from './components/HistoryPanel';
import CustomTextModal from './components/CustomTextModal';
import { DEFAULT_CUSTOM_TEXT, getNextPassage } from './data/practiceTexts';
import {
  computeTypingMetrics,
  getWordRanges,
  findWordAtIndex,
} from './utils/typingMetrics';
import {
  loadHistory,
  saveSessionToHistory,
  clearHistoryStorage,
  computeHistorySummary,
  loadTheme,
  saveTheme,
  loadCustomText,
  saveCustomText,
} from './utils/storage';

function formatSeconds(totalSec) {
  const sec = Math.max(0, Math.floor(totalSec));
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return m > 0 ? `${m}:${String(s).padStart(2, '0')}` : `${s}s`;
}

function simplifyForThumbMode(text) {
  const simplified = text
    .replace(/[^a-zA-Z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  return simplified.length > 0 ? simplified : text;
}

function createInitialTracker() {
  return {
    startTime: null,
    totalKeystrokes: 0,
    incorrectKeystrokes: 0,
    backspaceCount: 0,
    keyErrors: {},
    mistypedWords: {},
    wpmSamples: [],
    lastSampleSecond: 0,
  };
}

function App() {
  const [theme, setTheme] = useState(() => loadTheme());
  const [category, setCategory] = useState('general');
  const [testMode, setTestMode] = useState('timed'); // 'timed' | 'paragraph'
  const [selectedTime, setSelectedTime] = useState(30);
  const [customText, setCustomText] = useState(() => loadCustomText(DEFAULT_CUSTOM_TEXT));

  const [passageIndex, setPassageIndex] = useState(-1);
  const [currentText, setCurrentText] = useState(() => getNextPassage('general', -1).text);
  const [userInput, setUserInput] = useState('');

  const [isStarted, setIsStarted] = useState(false);
  const [testFinished, setTestFinished] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const [elapsedMs, setElapsedMs] = useState(0);
  const [liveStats, setLiveStats] = useState({
    netWpm: 0,
    rawWpm: 0,
    accuracy: 100,
    totalTypos: 0,
  });

  const [finalStats, setFinalStats] = useState(null);
  const [isNewPersonalBest, setIsNewPersonalBest] = useState(false);

  const [history, setHistory] = useState(() => loadHistory());
  const [showHistory, setShowHistory] = useState(false);
  const [showCustomModal, setShowCustomModal] = useState(false);
  const [mobileThumbMode, setMobileThumbMode] = useState(false);
  const [isKeyboardOpen, setIsKeyboardOpen] = useState(false);

  const inputRef = useRef(null);
  const timerRef = useRef(null);
  const trackerRef = useRef(createInitialTracker());
  const userInputRef = useRef('');
  const currentTextRef = useRef(currentText);
  const passageIndexRef = useRef(passageIndex);
  const tabPressedAtRef = useRef(0);
  const backspaceCountedRef = useRef(false);

  useEffect(() => {
    currentTextRef.current = currentText;
  }, [currentText]);

  useEffect(() => {
    passageIndexRef.current = passageIndex;
  }, [passageIndex]);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    saveTheme(theme);
  }, [theme]);

  // Detect mobile virtual keyboard open/close via visualViewport
  useEffect(() => {
    const vv = window.visualViewport;
    if (!vv) return;

    const handleResize = () => {
      const keyboardVisible = vv.height < window.innerHeight * 0.78;
      setIsKeyboardOpen(keyboardVisible);
    };

    vv.addEventListener('resize', handleResize);
    return () => vv.removeEventListener('resize', handleResize);
  }, []);

  const wordRanges = useMemo(() => getWordRanges(currentText), [currentText]);
  const wordRangesRef = useRef(wordRanges);
  useEffect(() => {
    wordRangesRef.current = wordRanges;
  }, [wordRanges]);

  const historySummary = useMemo(() => computeHistorySummary(history), [history]);

  const syncLiveStats = useCallback((elapsed) => {
    const tracker = trackerRef.current;
    const computed = computeTypingMetrics({
      targetText: currentTextRef.current,
      userInput: userInputRef.current,
      totalKeystrokes: tracker.totalKeystrokes,
      incorrectKeystrokes: tracker.incorrectKeystrokes,
      backspaceCount: tracker.backspaceCount,
      elapsedMs: elapsed,
    });
    setLiveStats({
      netWpm: computed.netWpm,
      rawWpm: computed.rawWpm,
      accuracy: computed.accuracy,
      totalTypos: computed.totalTypos,
    });
  }, []);

  const resetSession = useCallback(
    ({
      keepSamePassage = false,
      nextCat = category,
      nextCustom = customText,
      nextThumbMode = mobileThumbMode,
    } = {}) => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }

      if (!keepSamePassage) {
        const next = getNextPassage(nextCat, passageIndexRef.current, nextCustom);
        const formatted = nextThumbMode ? simplifyForThumbMode(next.text) : next.text;
        setCurrentText(formatted);
        currentTextRef.current = formatted;
        setPassageIndex(next.index);
        passageIndexRef.current = next.index;
      }

      trackerRef.current = createInitialTracker();
      backspaceCountedRef.current = false;
      userInputRef.current = '';
      setUserInput('');
      setIsStarted(false);
      setTestFinished(false);
      setElapsedMs(0);
      setLiveStats({ netWpm: 0, rawWpm: 0, accuracy: 100, totalTypos: 0 });
      setFinalStats(null);
      setIsNewPersonalBest(false);

      requestAnimationFrame(() => {
        if (inputRef.current) inputRef.current.focus({ preventScroll: true });
      });
    },
    [category, customText, mobileThumbMode]
  );

  const finishTest = useCallback(
    (forcedElapsedMs = null) => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }

      const tracker = trackerRef.current;
      const elapsedMs =
        forcedElapsedMs !== null
          ? forcedElapsedMs
          : tracker.startTime
            ? Math.max(500, Date.now() - tracker.startTime)
            : 0;

      const computed = computeTypingMetrics({
        targetText: currentTextRef.current,
        userInput: userInputRef.current,
        totalKeystrokes: tracker.totalKeystrokes,
        incorrectKeystrokes: tracker.incorrectKeystrokes,
        backspaceCount: tracker.backspaceCount,
        elapsedMs,
        keyErrors: tracker.keyErrors,
        mistypedWords: tracker.mistypedWords,
        wpmSamples: [...tracker.wpmSamples],
      });

      // Append final sample point if needed
      const finalSecond = Math.max(1, Math.round(elapsedMs / 1000));
      const lastSample = computed.wpmSamples[computed.wpmSamples.length - 1];
      if (!lastSample || lastSample.second < finalSecond) {
        computed.wpmSamples.push({
          second: finalSecond,
          netWpm: computed.netWpm,
          rawWpm: computed.rawWpm,
        });
      }

      const prevBest = computeHistorySummary(loadHistory()).personalBestWpm;
      const achievedPb = computed.netWpm > 0 && computed.netWpm > prevBest;

      const sessionRecord = {
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        timestamp: Date.now(),
        category,
        modeLabel: testMode === 'timed' ? `${selectedTime}s` : 'Paragraph',
        netWpm: computed.netWpm,
        rawWpm: computed.rawWpm,
        accuracy: computed.accuracy,
        totalTypos: computed.totalTypos,
        backspaceCount: computed.backspaceCount,
      };

      const updatedHistory = saveSessionToHistory(sessionRecord);
      setHistory(updatedHistory);
      setIsNewPersonalBest(achievedPb);
      setFinalStats(computed);
      setIsStarted(false);
      setTestFinished(true);
    },
    [category, selectedTime, testMode]
  );

  const startTimer = useCallback(() => {
    const startTime = Date.now();
    trackerRef.current.startTime = startTime;
    setIsStarted(true);

    const sampleIntervalSec = testMode === 'timed' && selectedTime <= 15 ? 1 : 2;

    timerRef.current = setInterval(() => {
      const now = Date.now();
      const currentElapsedMs = now - startTime;
      const wholeSec = Math.floor(currentElapsedMs / 1000);
      setElapsedMs(currentElapsedMs);
      syncLiveStats(currentElapsedMs);

      const tracker = trackerRef.current;
      if (wholeSec > 0 && wholeSec - tracker.lastSampleSecond >= sampleIntervalSec) {
        tracker.lastSampleSecond = wholeSec;
        const snapshot = computeTypingMetrics({
          targetText: currentTextRef.current,
          userInput: userInputRef.current,
          totalKeystrokes: tracker.totalKeystrokes,
          incorrectKeystrokes: tracker.incorrectKeystrokes,
          backspaceCount: tracker.backspaceCount,
          elapsedMs: currentElapsedMs,
        });
        tracker.wpmSamples.push({
          second: wholeSec,
          netWpm: snapshot.netWpm,
          rawWpm: snapshot.rawWpm,
        });
      }

      if (testMode === 'timed' && wholeSec >= selectedTime) {
        finishTest(selectedTime * 1000);
      }
    }, 200);
  }, [finishTest, selectedTime, syncLiveStats, testMode]);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, []);

  // Global keyboard shortcuts: Esc or Tab + Enter to restart
  useEffect(() => {
    const handleGlobalKeyDown = (e) => {
      if (showCustomModal) {
        if (e.key === 'Escape') {
          setShowCustomModal(false);
        }
        return;
      }

      if (e.key === 'Escape') {
        e.preventDefault();
        resetSession({ keepSamePassage: false });
        return;
      }

      if (e.key === 'Tab') {
        e.preventDefault();
        tabPressedAtRef.current = Date.now();
        return;
      }

      if (e.key === 'Enter' && Date.now() - tabPressedAtRef.current < 1200) {
        e.preventDefault();
        tabPressedAtRef.current = 0;
        resetSession({ keepSamePassage: false });
      }
    };

    window.addEventListener('keydown', handleGlobalKeyDown);
    return () => window.removeEventListener('keydown', handleGlobalKeyDown);
  }, [resetSession, showCustomModal]);

  const handleInputKeyDown = useCallback((e) => {
    if (e.key === 'Backspace') {
      trackerRef.current.backspaceCount += 1;
      backspaceCountedRef.current = true;
    }
  }, []);

  const handleInput = useCallback(
    (e) => {
      if (testFinished) return;

      const nextValue = e.target.value;
      const prevValue = userInputRef.current;

      if (!isStarted && nextValue.length > 0) {
        startTimer();
      }

      // Clamp to currentText length
      const target = currentTextRef.current;
      const clampedValue =
        nextValue.length > target.length ? nextValue.slice(0, target.length) : nextValue;

      if (clampedValue.length < prevValue.length) {
        // Fallback for Android/iOS virtual keyboards where keydown may fire as 'Unidentified'
        if (!backspaceCountedRef.current) {
          trackerRef.current.backspaceCount += prevValue.length - clampedValue.length;
        }
      }
      backspaceCountedRef.current = false;

      if (clampedValue.length > prevValue.length) {
        const tracker = trackerRef.current;
        const ranges = wordRangesRef.current;

        for (let i = prevValue.length; i < clampedValue.length; i++) {
          tracker.totalKeystrokes += 1;
          const expectedChar = target[i];
          const typedChar = clampedValue[i];

          if (typedChar !== expectedChar) {
            tracker.incorrectKeystrokes += 1;
            tracker.keyErrors[expectedChar] = (tracker.keyErrors[expectedChar] || 0) + 1;

            const wordRange = findWordAtIndex(ranges, i);
            if (wordRange) {
              const typedWord = clampedValue.slice(
                wordRange.start,
                Math.min(wordRange.end, clampedValue.length)
              );
              tracker.mistypedWords[wordRange.wordIndex] = {
                expected: wordRange.word,
                typed: typedWord,
              };
            }
          }
        }
      }

      userInputRef.current = clampedValue;
      setUserInput(clampedValue);

      const currentElapsed = trackerRef.current.startTime
        ? Math.max(500, Date.now() - trackerRef.current.startTime)
        : 0;
      syncLiveStats(currentElapsed);

      // Timed Mode: seamlessly auto-append a new passage when nearing the end
      if (testMode === 'timed' && target.length - clampedValue.length <= 45) {
        const next = getNextPassage(category, passageIndexRef.current, customText);
        const nextChunk = mobileThumbMode ? simplifyForThumbMode(next.text) : next.text;
        const appended = `${target} ${nextChunk}`;
        currentTextRef.current = appended;
        passageIndexRef.current = next.index;
        setCurrentText(appended);
        setPassageIndex(next.index);
      }

      // Paragraph Mode: complete when the full passage is typed
      if (testMode === 'paragraph' && clampedValue.length >= target.length) {
        finishTest();
      }
    },
    [category, customText, finishTest, isStarted, mobileThumbMode, startTimer, syncLiveStats, testFinished, testMode]
  );

  const handleSelectCategory = (nextCat) => {
    setCategory(nextCat);
    if (nextCat === 'custom') {
      resetSession({ keepSamePassage: false, nextCat: 'custom', nextCustom: customText });
    } else {
      resetSession({ keepSamePassage: false, nextCat });
    }
  };

  const handleSelectMode = (nextMode) => {
    setTestMode(nextMode);
    resetSession({ keepSamePassage: true });
  };

  const handleSelectTime = (time) => {
    setSelectedTime(time);
    resetSession({ keepSamePassage: true });
  };

  const handleSaveCustomText = (cleanedText) => {
    setCustomText(cleanedText);
    saveCustomText(cleanedText);
    setShowCustomModal(false);
    resetSession({ keepSamePassage: false, nextCat: 'custom', nextCustom: cleanedText });
  };

  const handleClearHistory = () => {
    setHistory(clearHistoryStorage());
  };

  const handleToggleThumbMode = () => {
    const nextThumb = !mobileThumbMode;
    setMobileThumbMode(nextThumb);
    resetSession({ keepSamePassage: false, nextThumbMode: nextThumb });
  };

  const elapsedSec = Math.floor(elapsedMs / 1000);
  const timeDisplay =
    testMode === 'timed'
      ? formatSeconds(Math.max(0, selectedTime - elapsedSec))
      : formatSeconds(elapsedSec);

  const isActivelyTyping = isStarted && !testFinished && isFocused;

  return (
    <div
      className={`min-h-[100dvh] flex flex-col px-3 sm:px-4 ${
        isKeyboardOpen ? 'pb-2' : 'pb-8 sm:pb-10'
      } font-sans overflow-x-hidden`}
    >
      <Header
        theme={theme}
        onToggleTheme={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
        personalBestWpm={historySummary.personalBestWpm}
        historyCount={history.length}
        showHistory={showHistory}
        onToggleHistory={() => setShowHistory((prev) => !prev)}
        isActivelyTyping={isActivelyTyping}
      />

      <main
        className={`flex-1 flex flex-col items-center ${
          isKeyboardOpen ? 'justify-start pt-1' : 'justify-center'
        } w-full max-w-5xl mx-auto`}
      >
        <HistoryPanel
          isOpen={showHistory && !isActivelyTyping}
          history={history}
          summary={historySummary}
          onClear={handleClearHistory}
          onClose={() => setShowHistory(false)}
        />

        <ControlBar
          category={category}
          onSelectCategory={handleSelectCategory}
          testMode={testMode}
          onSelectMode={handleSelectMode}
          selectedTime={selectedTime}
          onSelectTime={handleSelectTime}
          onNextPassage={() => resetSession({ keepSamePassage: false })}
          onOpenCustomModal={() => setShowCustomModal(true)}
          mobileThumbMode={mobileThumbMode}
          onToggleThumbMode={handleToggleThumbMode}
          isActivelyTyping={isActivelyTyping}
          disabled={isStarted && !testFinished}
        />

        <StatsPanel
          timeDisplay={timeDisplay}
          timeLabel={testMode === 'timed' ? 'Time Left' : 'Elapsed'}
          netWpm={liveStats.netWpm}
          rawWpm={liveStats.rawWpm}
          accuracy={liveStats.accuracy}
          totalTypos={liveStats.totalTypos}
        />

        <TypingArea
          currentText={currentText}
          userInput={userInput}
          handleInput={handleInput}
          onKeyDown={handleInputKeyDown}
          inputRef={inputRef}
          disabled={testFinished}
          isFocused={isFocused}
          isCodeMode={category === 'code'}
          isKeyboardOpen={isKeyboardOpen}
        />

        {/* Touch-Friendly Action Bar & Keyboard Shortcut Hint */}
        <div
          className={`w-full max-w-4xl flex flex-col items-center gap-3 mt-1 transition-opacity duration-300 ${
            isActivelyTyping ? 'opacity-30 sm:opacity-25' : 'opacity-100'
          }`}
        >
          <div className="flex flex-wrap items-center justify-center gap-2 w-full sm:w-auto">
            <button
              type="button"
              onClick={() => resetSession({ keepSamePassage: false })}
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[44px] rounded-xl text-sm font-medium bg-white dark:bg-slate-900 sm:bg-transparent sm:dark:bg-transparent border border-slate-200 dark:border-slate-800 sm:border-transparent text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-200/60 dark:hover:bg-slate-800/60 transition-colors"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
                />
              </svg>
              <span>Restart Test</span>
            </button>

            {category !== 'custom' && (
              <button
                type="button"
                onClick={() => resetSession({ keepSamePassage: false })}
                className="inline-flex sm:hidden items-center justify-center gap-2 px-4 py-2.5 min-h-[44px] rounded-xl text-sm font-medium bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 transition-colors"
              >
                <span>Next Passage</span>
              </button>
            )}

            <button
              type="button"
              onClick={() => inputRef.current && inputRef.current.focus({ preventScroll: true })}
              className="inline-flex lg:hidden items-center justify-center gap-2 px-4 py-2.5 min-h-[44px] rounded-xl text-sm font-medium bg-indigo-600/10 border border-indigo-500/30 text-indigo-600 dark:text-indigo-400 transition-colors"
            >
              <span>Keyboard</span>
            </button>
          </div>

          <p className="hidden sm:block text-xs text-slate-500 dark:text-slate-500 text-center">
            Press <kbd className="px-1.5 py-0.5 rounded bg-slate-200 dark:bg-slate-800 font-mono text-[11px]">Tab</kbd> +{' '}
            <kbd className="px-1.5 py-0.5 rounded bg-slate-200 dark:bg-slate-800 font-mono text-[11px]">Enter</kbd> or{' '}
            <kbd className="px-1.5 py-0.5 rounded bg-slate-200 dark:bg-slate-800 font-mono text-[11px]">Esc</kbd> for instant restart
          </p>
        </div>
      </main>

      {/* Focus tracking attached via effect-free input handlers? Keep ref focus listeners clean */}
      <FocusBridge inputRef={inputRef} setIsFocused={setIsFocused} />

      <ResultModal
        isOpen={testFinished}
        stats={finalStats}
        isNewPersonalBest={isNewPersonalBest}
        onRestart={() => resetSession({ keepSamePassage: true })}
        onNextPassage={() => resetSession({ keepSamePassage: false })}
      />

      {showCustomModal && (
        <CustomTextModal
          initialText={customText}
          onSave={handleSaveCustomText}
          onClose={() => setShowCustomModal(false)}
        />
      )}
    </div>
  );
}

function FocusBridge({ inputRef, setIsFocused }) {
  useEffect(() => {
    const el = inputRef.current;
    if (!el) return;
    const onFocus = () => setIsFocused(true);
    const onBlur = () => setIsFocused(false);
    el.addEventListener('focus', onFocus);
    el.addEventListener('blur', onBlur);
    el.focus();
    return () => {
      el.removeEventListener('focus', onFocus);
      el.removeEventListener('blur', onBlur);
    };
  }, [inputRef, setIsFocused]);

  return null;
}

export default App;
