
import React from 'react';

const StatItem = ({ label, value, colorClass = "text-white" }) => (
  <div className="flex flex-col items-center p-4 bg-gray-800/50 backdrop-blur-sm rounded-xl border border-gray-700 min-w-[100px]">
    <span className={`text-2xl font-bold ${colorClass}`}>{value}</span>
    <span className="text-xs text-gray-500 uppercase tracking-wider mt-1">{label}</span>
  </div>
);

const StatsPanel = ({ timeLeft, wpm, accuracy, errors }) => {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8 w-full max-w-3xl mx-auto">
      <StatItem 
        label="Time" 
        value={timeLeft} 
        colorClass="text-yellow-400" 
      />
      <StatItem 
        label="WPM" 
        value={wpm} 
        colorClass="text-blue-400" 
      />
      <StatItem 
        label="Accuracy" 
        value={`${accuracy}%`} 
        colorClass="text-green-400" 
      />
      <StatItem 
        label="Errors" 
        value={errors} 
        colorClass="text-red-400" 
      />
    </div>
  );
};

export default StatsPanel;
