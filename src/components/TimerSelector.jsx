
import React from 'react';

const TimerSelector = ({ selectedTime, setTime, disabled }) => {
  const times = [30, 60];

  return (
    <div className="flex justify-center gap-4 mb-8">
      {times.map((time) => (
        <button
          key={time}
          onClick={() => setTime(time)}
          disabled={disabled}
          className={`
            px-6 py-2 rounded-full font-semibold transition-all duration-300
            ${selectedTime === time 
              ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/30' 
              : 'bg-gray-800 text-gray-400 hover:bg-gray-700 hover:text-gray-200'}
            ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}
          `}
        >
          {time}s
        </button>
      ))}
    </div>
  );
};

export default TimerSelector;
