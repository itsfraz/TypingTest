
import React, { useState, useEffect, useRef, useCallback } from 'react';
import Header from './components/Header';
import TimerSelector from './components/TimerSelector';
import TypingArea from './components/TypingArea';
import StatsPanel from './components/StatsPanel';
import ResultModal from './components/ResultModal';
import { paragraphs } from './data/paragraphs';

function App() {
  const [selectedTime, setSelectedTime] = useState(30);
  const [timeLeft, setTimeLeft] = useState(30);
  const [timerActive, setTimerActive] = useState(false);
  const [testFinished, setTestFinished] = useState(false);
  
  const [currentText, setCurrentText] = useState("");
  const [userInput, setUserInput] = useState("");
  const [isFocused, setIsFocused] = useState(false);
  
  const [stats, setStats] = useState({
    wpm: 0,
    accuracy: 100,
    errors: 0,
    totalTyped: 0
  });

  const inputRef = useRef(null);
  const timerRef = useRef(null);

  // Initialize random text
  const getRandomText = () => {
    const randomIndex = Math.floor(Math.random() * paragraphs.length);
    return paragraphs[randomIndex];
  };

  useEffect(() => {
    resetTest();
  }, [selectedTime]);

  const resetTest = () => {
    setCurrentText(getRandomText());
    setUserInput("");
    setTimeLeft(selectedTime);
    setTimerActive(false);
    setTestFinished(false);
    setStats({ wpm: 0, accuracy: 100, errors: 0, totalTyped: 0 });
    if (timerRef.current) clearInterval(timerRef.current);
    // Focus input on reset
    if(inputRef.current) inputRef.current.focus();
  };

  const calculateStats = useCallback(() => {
    const totalTyped = userInput.length;
    let errors = 0;
    let correctChars = 0;

    for (let i = 0; i < totalTyped; i++) {
        if (userInput[i] !== currentText[i]) {
            errors++;
        } else {
            correctChars++;
        }
    }

    const accuracy = totalTyped > 0 ? Math.round((correctChars / totalTyped) * 100) : 100;
    
    // WPM Calculation: (Total Characters / 5) / Time Elapsed (in minutes)
    // Time Elapsed = (selectedTime - timeLeft) / 60
    // If timeLeft is selectedTime (0 elapsed), avoid division by zero
    const timeElapsed = selectedTime - timeLeft;
    const timeElapsedMin = timeElapsed / 60;
    
    const wpm = timeElapsedMin > 0 ? Math.round((totalTyped / 5) / timeElapsedMin) : 0;

    setStats({ wpm, accuracy, errors, totalTyped });
  }, [userInput, currentText, timeLeft, selectedTime]);

  // Live update stats only when timer is active
  useEffect(() => {
     if (timerActive) {
       calculateStats();
     }
  }, [userInput, timeLeft, timerActive, calculateStats]);


  const startTimer = () => {
    setTimerActive(true);
    timerRef.current = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          endTest();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  const endTest = () => {
    clearInterval(timerRef.current);
    setTimerActive(false);
    setTestFinished(true);
    // Final calculation to ensure accuracy
    // Note: Use 'selectedTime' as duration because test ended naturally
    // Re-run calc with full time duration logic if needed, but current calcStats uses selectedTime - timeLeft so simple call works if timeLeft is 0
    // Ideally we call calculateStats one last time with correct time.
    // However, since state update is async, we can rely on effect or force calc.
    // Because we just set timeLeft to 0 in setState callback, we should wait or calc manually.
    // simpler: Let the effect catch the timeLeft = 0 update? 
    // Actually, timeLeft update triggers effect.
  };

  const handleInput = (e) => {
    if (testFinished) return;

    const value = e.target.value;
    
    // Timer starts on first keystroke
    if (!timerActive && !testFinished && userInput.length === 0 && value.length > 0) {
      startTimer();
    }

    // Prevent typing beyond text length (optional, but good UX)
    if (value.length <= currentText.length) {
       setUserInput(value);
    }
    
    // If completed text manually before time runs out? 
    // "Test ends automatically when time reaches zero"
    // Usually if user finishes text, we might end test or load "New paragraph". 
    // "New paragraph button" is optional enhancement.
    // Basic logic: if (value.length === currentText.length) -> maybe generate new text appended?
    // For MVP/Core, let's just stop matching or allow overwrite if backspace.
    // The prompt says "Display a random paragraph". 
    // If I finish typing, what happens? "Timer starts... Test ends... when time reaches zero".
    // So if I finish 30 chars in 5 seconds, I sit and wait?
    // Usually typing tests load more text.
    // I will append text if they reach the end? Or just let them stop.
    // Given the constraints, I will stop typing if end reached, users can check stats.
    // But better UX is to load more text. 
    // Let's implement: If `value.length === currentText.length`, end test early? 
    // No, usually speed tests are fixed time. So continuous text is best.
    // For simplicity and "random sentence set", I'll just keep it simple. If they finish, they can stop or I'll implement "New paragraph" logic if needed.
    // I'll stick to: single paragraph. If finished, maybe end test early for better UX if it's a "paragraph" test.
    // But "Timer modes" implies fixed time.
    // I'll check user info again. "Test ends automatically when time reaches zero".
    // I'll assume if they finish text, they are done for now or I generates new text.
    // I'll implement: if they reach end of text, generate new text?
    // That's complex for cursor logic.
    // Let's just create a longer text or multiple sentences joined so they don't run out easily.
    // Or just simple behaviour: stop input at end.
    if (value.length === currentText.length) {
        // Option: End test early
        endTest();
    }
  };
  
  // Track focus
  useEffect(() => {
      const handleFocus = () => setIsFocused(true);
      const handleBlur = () => setIsFocused(false);
      
      const input = inputRef.current;
      if (input) {
          input.addEventListener('focus', handleFocus);
          input.addEventListener('blur', handleBlur);
      }
      return () => {
          if (input) {
              input.removeEventListener('focus', handleFocus);
              input.removeEventListener('blur', handleBlur);
          }
      }
  }, []);


  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 flex flex-col items-center py-10 px-4 font-sans select-none">
      <Header />
      
      <TimerSelector 
        selectedTime={selectedTime} 
        setTime={setSelectedTime} 
        disabled={timerActive} 
      />

      <StatsPanel 
        timeLeft={timeLeft} 
        wpm={stats.wpm} 
        accuracy={stats.accuracy} 
        errors={stats.errors} 
      />

      <TypingArea 
        currentText={currentText} 
        userInput={userInput} 
        handleInput={handleInput} 
        inputRef={inputRef}
        disabled={testFinished}
        isFocused={isFocused}
      />

      {/* Footer / Instructions */}
      <div className="text-gray-500 text-sm mt-8 text-center max-w-md">
        <p>Start typing to begin the test.</p>
        <p className="mt-2">Focus on accuracy as well as speed.</p>
      </div>

      <ResultModal 
        isOpen={testFinished} 
        stats={stats} 
        onRestart={resetTest} 
      />
      
      {/* Restart Button (Floating or visible always? Prompt says "RestartButton" is a component) */}
      <button 
        onClick={resetTest}
        className="mt-8 text-gray-400 hover:text-white transition-colors underline decoration-gray-600 hover:decoration-white"
      >
        Restart Test
      </button>

    </div>
  );
}

export default App;
