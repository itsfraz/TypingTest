import React, { useMemo, useEffect, useRef } from 'react';

/**
 * Memoized word token so only the active word re-renders on each keystroke,
 * keeping typing smooth at 60fps even on long or auto-appended passages.
 */
const WordToken = React.memo(function WordToken({
  wordText,
  typedSlice,
  cursorOffset,
  caretRef,
}) {
  const chars = wordText.split('');

  return (
    <span className="inline-block whitespace-pre">
      {chars.map((char, i) => {
        const isTyped = i < typedSlice.length;
        const isCorrect = isTyped && typedSlice[i] === char;
        const isIncorrect = isTyped && typedSlice[i] !== char;
        const isCurrent = i === cursorOffset;

        let colorClass = 'text-slate-400 dark:text-slate-500';
        if (isCorrect) {
          colorClass = 'text-emerald-600 dark:text-emerald-400';
        } else if (isIncorrect) {
          colorClass =
            'text-rose-600 dark:text-rose-400 bg-rose-500/15 dark:bg-rose-500/20 rounded-[2px]';
        }

        return (
          <span key={i} className={`relative ${colorClass}`}>
            {isCurrent && (
              <span
                ref={caretRef}
                aria-hidden="true"
                className="absolute -left-[1.5px] top-[0.12em] bottom-[0.12em] w-[2.5px] rounded-full bg-indigo-500 dark:bg-indigo-400 animate-caret"
              />
            )}
            {char}
          </span>
        );
      })}
    </span>
  );
});

const TypingArea = ({
  currentText,
  userInput,
  handleInput,
  onKeyDown,
  inputRef,
  disabled,
  isFocused,
  isCodeMode,
}) => {
  const containerRef = useRef(null);
  const caretRef = useRef(null);

  // Tokenize text into words + following space so wrapping happens naturally at word boundaries
  const tokens = useMemo(() => {
    const result = [];
    let i = 0;
    while (i < currentText.length) {
      const start = i;
      while (i < currentText.length && currentText[i] !== ' ') i++;
      while (i < currentText.length && currentText[i] === ' ') i++;
      result.push({
        text: currentText.slice(start, i),
        start,
        end: i,
      });
    }
    return result;
  }, [currentText]);

  // Keep the active caret scrolled into view when passages are long or auto-appended
  useEffect(() => {
    const caret = caretRef.current;
    const container = containerRef.current;
    if (!caret || !container) return;

    const caretTop = caret.offsetTop;
    const caretHeight = caret.offsetHeight || 28;
    const scrollTop = container.scrollTop;
    const viewHeight = container.clientHeight;

    if (caretTop < scrollTop + 16) {
      container.scrollTop = Math.max(0, caretTop - 16);
    } else if (caretTop + caretHeight > scrollTop + viewHeight - 24) {
      container.scrollTop = caretTop + caretHeight - viewHeight + 32;
    }
  }, [userInput.length]);

  const cursorIndex = userInput.length;

  return (
    <div
      className="relative w-full max-w-4xl mx-auto mb-5 bg-white dark:bg-slate-900/90 rounded-2xl p-5 sm:p-8 shadow-lg dark:shadow-2xl border border-slate-200 dark:border-slate-800 cursor-text transition-colors"
      onClick={() => inputRef.current && inputRef.current.focus()}
    >
      {/* Hidden/focusable input element for desktop & mobile virtual keyboards */}
      <input
        ref={inputRef}
        type="text"
        inputMode="text"
        enterKeyHint="done"
        value={userInput}
        onChange={handleInput}
        onKeyDown={onKeyDown}
        disabled={disabled}
        className="absolute inset-0 w-full h-full opacity-0 cursor-text z-10"
        autoComplete="off"
        autoCorrect="off"
        autoCapitalize="off"
        spellCheck="false"
        onPaste={(e) => e.preventDefault()}
        aria-label="Typing practice input"
      />

      {/* Character display */}
      <div
        ref={containerRef}
        className={`relative custom-scrollbar max-h-[240px] sm:max-h-[260px] overflow-y-auto font-mono ${
          isCodeMode
            ? 'text-base sm:text-lg leading-relaxed'
            : 'text-lg sm:text-2xl leading-[1.75]'
        } tracking-wide select-none pointer-events-none break-words transition-all duration-200 ${
          !isFocused && !disabled ? 'blur-[2px] opacity-60' : 'opacity-100'
        }`}
      >
        {tokens.map((token) => {
          const typedLen = Math.max(0, Math.min(token.end, cursorIndex) - token.start);
          const typedSlice =
            typedLen > 0 ? userInput.slice(token.start, token.start + typedLen) : '';
          const cursorOffset =
            cursorIndex >= token.start && cursorIndex < token.end
              ? cursorIndex - token.start
              : -1;

          return (
            <WordToken
              key={token.start}
              wordText={token.text}
              typedSlice={typedSlice}
              cursorOffset={cursorOffset}
              caretRef={caretRef}
            />
          );
        })}

        {cursorIndex >= currentText.length && (
          <span
            ref={caretRef}
            aria-hidden="true"
            className="inline-block w-[2.5px] h-[1.1em] align-middle bg-indigo-500 dark:bg-indigo-400 animate-caret ml-0.5"
          />
        )}
      </div>

      {/* Focus prompt overlay */}
      {!isFocused && !disabled && (
        <div className="absolute inset-0 z-20 flex items-center justify-center pointer-events-none">
          <div className="px-4 py-2 rounded-xl bg-slate-900/85 dark:bg-slate-800/95 text-white text-sm font-medium shadow-lg backdrop-blur-sm">
            Click or tap here to focus &amp; start typing
          </div>
        </div>
      )}
    </div>
  );
};

export default TypingArea;
