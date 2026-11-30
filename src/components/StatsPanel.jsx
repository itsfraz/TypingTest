import React from 'react';

const StatItem = ({ label, value, subValue, colorClass }) => (
  <div className="flex flex-col items-center justify-center px-3 py-2.5 sm:py-3 bg-white dark:bg-slate-900/70 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm">
    <div className="flex items-baseline gap-1.5">
      <span className={`text-xl sm:text-2xl font-mono font-bold tabular-nums ${colorClass}`}>
        {value}
      </span>
      {subValue && (
        <span className="text-xs font-mono text-slate-400 dark:text-slate-500">{subValue}</span>
      )}
    </div>
    <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider mt-0.5">
      {label}
    </span>
  </div>
);

const StatsPanel = ({ timeDisplay, timeLabel, netWpm, rawWpm, accuracy, totalTypos }) => {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-4 mb-5 w-full max-w-3xl mx-auto">
      <StatItem
        label={timeLabel}
        value={timeDisplay}
        colorClass="text-amber-600 dark:text-amber-400"
      />
      <StatItem
        label="Net WPM"
        value={netWpm}
        subValue={rawWpm > 0 ? `${rawWpm} raw` : null}
        colorClass="text-indigo-600 dark:text-indigo-400"
      />
      <StatItem
        label="Accuracy"
        value={`${accuracy}%`}
        colorClass="text-emerald-600 dark:text-emerald-400"
      />
      <StatItem
        label="Typos"
        value={totalTypos}
        colorClass="text-rose-600 dark:text-rose-400"
      />
    </div>
  );
};

export default StatsPanel;
