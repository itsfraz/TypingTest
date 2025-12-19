
import React, { useMemo } from 'react';

const TypingArea = ({ 
  currentText, 
  userInput, 
  handleInput, 
  inputRef, 
  disabled,
  isFocused
}) => {
  
  // Transform text into character spans
  const updateCharacters = useMemo(() => {
    return currentText.split('').map((char, index) => {
      let status = 'pending';
      let isCurrent = false;
      
      if (index < userInput.length) {
        if (userInput[index] === char) {
          status = 'correct';
        } else {
          status = 'incorrect';
        }
      } else if (index === userInput.length) {
        isCurrent = true;
      }

      return (
        <span
          key={index}
          className={`
            relative font-mono text-xl md:text-2xl transition-colors duration-200 border-b-2
            ${status === 'correct' ? 'text-green-400 border-transparent' : ''}
            ${status === 'incorrect' ? 'text-red-400 bg-red-900/20 border-transparent' : ''}
            ${status === 'pending' ? 'text-gray-400 border-transparent' : ''}
            ${isCurrent ? 'border-blue-500 text-gray-200 animate-pulse' : ''}
          `}
        >
          {isCurrent && (
             <span className="absolute -left-[1px] top-1 bottom-1 w-[2px] bg-blue-500 animate-blink"></span>
          )}
          {char}
        </span>
      );
    });
  }, [currentText, userInput]);

  return (
    <div 
      className="relative w-full max-w-4xl mx-auto mb-8 bg-gray-800/80 backdrop-blur-md rounded-2xl p-8 shadow-2xl border border-gray-700 min-h-[200px] flex items-center justify-center cursor-text"
      onClick={() => inputRef.current && inputRef.current.focus()}
    >
      {/* Hidden Input for capturing typing */}
      <input
        ref={inputRef}
        type="text"
        value={userInput}
        onChange={handleInput}
        disabled={disabled}
        className="absolute inset-0 opacity-0 cursor-default"
        autoComplete="off"
        autoCorrect="off"
        autoCapitalize="off"
        spellCheck="false"
        onPaste={(e) => e.preventDefault()}
        aria-label="Typing input"
      />

      {/* Overlay Text Display */}
      <div 
        className={`
          leading-relaxed tracking-wide text-justify select-none pointer-events-none w-full
          ${!isFocused && !disabled ? 'opacity-100' : 'opacity-100'}
          transition-all duration-300
        `}
      >
        {!isFocused && !disabled && userInput.length === 0 && (
           <div className="absolute inset-0 flex items-center justify-center z-10 text-gray-300 font-semibold text-xl">
             Click here or press any key to focus
           </div>
        )}
        {updateCharacters}
      </div>
    </div>
  );
};

export default TypingArea;
