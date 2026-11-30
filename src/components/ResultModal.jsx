import React from 'react';

const WpmSparkline = ({ samples }) => {
  if (!samples || samples.length < 2) {
    return (
      <div className="h-24 flex items-center justify-center text-xs text-slate-400 dark:text-slate-500 border border-dashed border-slate-200 dark:border-slate-800 rounded-xl">
        Type for at least a few seconds to generate a WPM consistency chart.
      </div>
    );
  }

  const width = 460;
  const height = 100;
  const padX = 8;
  const padY = 12;
  const plotW = width - padX * 2;
  const plotH = height - padY * 2;

  const allValues = samples.flatMap((s) => [s.netWpm, s.rawWpm]);
  const maxVal = Math.max(20, ...allValues);
  const minVal = Math.min(...allValues);
  const range = Math.max(10, maxVal - minVal);

  const toX = (idx) => padX + (idx / (samples.length - 1)) * plotW;
  const toY = (val) => padY + plotH - ((val - minVal) / range) * plotH;

  const netPoints = samples.map((s, idx) => `${toX(idx).toFixed(1)},${toY(s.netWpm).toFixed(1)}`).join(' ');
  const rawPoints = samples.map((s, idx) => `${toX(idx).toFixed(1)},${toY(s.rawWpm).toFixed(1)}`).join(' ');

  const areaPath = [
    `M ${toX(0).toFixed(1)},${(padY + plotH).toFixed(1)}`,
    ...samples.map((s, idx) => `L ${toX(idx).toFixed(1)},${toY(s.netWpm).toFixed(1)}`),
    `L ${toX(samples.length - 1).toFixed(1)},${(padY + plotH).toFixed(1)}`,
    'Z',
  ].join(' ');

  const peakNet = Math.max(...samples.map((s) => s.netWpm));
  const minNet = Math.min(...samples.map((s) => s.netWpm));

  return (
    <div className="bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 rounded-xl p-3">
      <div className="flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400 mb-1.5">
        <span className="font-semibold uppercase tracking-wider">WPM Over Time</span>
        <div className="flex items-center gap-3 font-mono">
          <span className="flex items-center gap-1">
            <span className="w-2.5 h-0.5 bg-indigo-500 inline-block" /> Net (min {minNet} / peak {peakNet})
          </span>
          <span className="flex items-center gap-1">
            <span className="w-2.5 h-0.5 border-b border-dashed border-slate-400 inline-block" /> Raw
          </span>
        </div>
      </div>
      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="w-full h-24 overflow-visible"
        role="img"
        aria-label="WPM consistency sparkline"
      >
        <defs>
          <linearGradient id="wpmAreaGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#6366f1" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#6366f1" stopOpacity="0.0" />
          </linearGradient>
        </defs>
        <line
          x1={padX}
          y1={padY + plotH / 2}
          x2={width - padX}
          y2={padY + plotH / 2}
          stroke="currentColor"
          className="text-slate-200 dark:text-slate-800"
          strokeDasharray="3 3"
        />
        <path d={areaPath} fill="url(#wpmAreaGrad)" />
        <polyline
          fill="none"
          stroke="currentColor"
          className="text-slate-400 dark:text-slate-600"
          strokeWidth="1.5"
          strokeDasharray="4 3"
          points={rawPoints}
        />
        <polyline
          fill="none"
          stroke="#6366f1"
          strokeWidth="2.25"
          strokeLinecap="round"
          strokeLinejoin="round"
          points={netPoints}
        />
      </svg>
    </div>
  );
};

const ResultModal = ({ isOpen, stats, isNewPersonalBest, onRestart, onNextPassage }) => {
  if (!isOpen || !stats) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 backdrop-blur-sm p-4 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="result-modal-title"
    >
      <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 max-w-2xl w-full border border-slate-200 dark:border-slate-800 shadow-2xl my-auto max-h-[92vh] overflow-y-auto custom-scrollbar">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-6">
          <div>
            <h2
              id="result-modal-title"
              className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white"
            >
              Session Complete
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-0.5">
              Detailed speed, keystroke precision, and error breakdown
            </p>
          </div>
          {isNewPersonalBest && (
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-600 dark:text-amber-400 text-xs font-bold">
              New Personal Best!
            </span>
          )}
        </div>

        {/* Primary Metrics Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-5">
          <div className="p-3.5 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 text-center">
            <div className="text-3xl font-mono font-extrabold text-indigo-600 dark:text-indigo-400">
              {stats.netWpm}
            </div>
            <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mt-1">
              Net WPM
            </div>
          </div>
          <div className="p-3.5 rounded-2xl bg-slate-100 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700/60 text-center">
            <div className="text-3xl font-mono font-extrabold text-slate-800 dark:text-slate-100">
              {stats.rawWpm}
            </div>
            <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mt-1">
              Raw WPM
            </div>
          </div>
          <div className="p-3.5 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-center">
            <div className="text-3xl font-mono font-extrabold text-emerald-600 dark:text-emerald-400">
              {stats.accuracy}%
            </div>
            <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mt-1">
              True Accuracy
            </div>
          </div>
          <div className="p-3.5 rounded-2xl bg-slate-100 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700/60 text-center">
            <div className="text-3xl font-mono font-extrabold text-slate-800 dark:text-slate-100">
              {stats.consistency}%
            </div>
            <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mt-1">
              Consistency
            </div>
          </div>
        </div>

        {/* Secondary Error & Keystroke Breakdown */}
        <div className="grid grid-cols-3 gap-2.5 mb-5 text-center">
          <div className="px-3 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800">
            <div className="text-lg font-mono font-bold text-rose-600 dark:text-rose-400">
              {stats.totalTypos}
            </div>
            <div className="text-[11px] text-slate-500 dark:text-slate-400">Total Typos</div>
          </div>
          <div className="px-3 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800">
            <div className="text-lg font-mono font-bold text-amber-600 dark:text-amber-400">
              {stats.uncorrectedErrors}
            </div>
            <div className="text-[11px] text-slate-500 dark:text-slate-400">Uncorrected</div>
          </div>
          <div className="px-3 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800">
            <div className="text-lg font-mono font-bold text-slate-700 dark:text-slate-200">
              {stats.backspaceCount}
            </div>
            <div className="text-[11px] text-slate-500 dark:text-slate-400">Backspaces</div>
          </div>
        </div>

        {/* WPM Consistency Sparkline */}
        <div className="mb-5">
          <WpmSparkline samples={stats.wpmSamples} />
        </div>

        {/* Weakest Keys & Misspelled Words */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
          <div className="min-w-0 p-3.5 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2.5">
              Top Weakest Keys
            </h3>
            {stats.weakestKeys.length === 0 ? (
              <p className="text-xs text-emerald-600 dark:text-emerald-400 font-medium">
                Zero missed keys — clean run!
              </p>
            ) : (
              <div className="flex flex-wrap gap-2">
                {stats.weakestKeys.map((item) => (
                  <div
                    key={item.char}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 shadow-sm text-xs font-mono"
                  >
                    <span className="font-bold text-slate-800 dark:text-slate-100">
                      {item.label}
                    </span>
                    <span className="text-rose-600 dark:text-rose-400 font-semibold">
                      ×{item.count}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="min-w-0 p-3.5 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2.5">
              Misspelled Words ({stats.misspelledWords.length})
            </h3>
            {stats.misspelledWords.length === 0 ? (
              <p className="text-xs text-emerald-600 dark:text-emerald-400 font-medium">
                No misspelled words recorded.
              </p>
            ) : (
              <div className="max-h-28 overflow-y-auto custom-scrollbar space-y-1.5 pr-1">
                {stats.misspelledWords.map((item) => (
                  <div
                    key={item.wordIndex}
                    className="flex flex-wrap items-center justify-between gap-1.5 text-xs font-mono bg-white dark:bg-slate-900 px-2.5 py-1 rounded-lg border border-slate-200 dark:border-slate-800"
                  >
                    <span className="text-rose-600 dark:text-rose-400 line-through break-all">
                      {item.typed || '∅'}
                    </span>
                    <span className="text-slate-400 shrink-0">→</span>
                    <span className="text-emerald-600 dark:text-emerald-400 font-semibold break-all">
                      {item.expected}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row gap-3">
          <button
            type="button"
            onClick={onRestart}
            className="flex-1 min-h-[44px] bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-100 font-semibold py-3 px-5 rounded-xl transition-colors"
          >
            Retry Same Passage
          </button>
          <button
            type="button"
            onClick={onNextPassage}
            className="flex-1 min-h-[44px] bg-indigo-600 hover:bg-indigo-500 text-white font-semibold py-3 px-5 rounded-xl transition-colors shadow-lg shadow-indigo-500/25"
          >
            Next Passage
          </button>
        </div>
        <p className="text-center text-[11px] text-slate-400 dark:text-slate-500 mt-3">
          Tip: Press <kbd className="px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 font-mono">Esc</kbd> or{' '}
          <kbd className="px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 font-mono">Tab</kbd> +{' '}
          <kbd className="px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 font-mono">Enter</kbd> anytime to restart.
        </p>
      </div>
    </div>
  );
};

export default ResultModal;
