import React from 'react';

const HistoryPanel = ({ isOpen, history, summary, onClear, onClose }) => {
  if (!isOpen) return null;

  return (
    <section
      className="fixed inset-0 z-50 sm:static sm:inset-auto sm:z-auto w-full sm:max-w-5xl mx-auto sm:mb-6 bg-white dark:bg-slate-900 sm:dark:bg-slate-900/95 border-0 sm:border border-slate-200 dark:border-slate-800 sm:rounded-2xl p-4 sm:p-5 shadow-lg flex flex-col overflow-hidden"
      aria-label="Session history and personal statistics"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <div>
          <h2 className="text-base font-bold text-slate-900 dark:text-white">
            Local Progress &amp; Recent Sessions
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Stored locally in your browser (last 15 sessions)
          </p>
        </div>

        <div className="flex items-center gap-2">
          {history.length > 0 && (
            <button
              type="button"
              onClick={onClear}
              className="px-2.5 py-1.5 rounded-lg text-xs font-medium text-rose-600 dark:text-rose-400 hover:bg-rose-500/10 transition-colors"
            >
              Clear History
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            className="px-2.5 py-1.5 rounded-lg text-xs font-medium text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            Close
          </button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-3 gap-3 mb-4">
        <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 text-center">
          <div className="text-xl font-mono font-bold text-amber-600 dark:text-amber-400">
            {summary.personalBestWpm}
          </div>
          <div className="text-[11px] text-slate-500 dark:text-slate-400">Best Net WPM</div>
        </div>
        <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 text-center">
          <div className="text-xl font-mono font-bold text-emerald-600 dark:text-emerald-400">
            {summary.averageAccuracy}%
          </div>
          <div className="text-[11px] text-slate-500 dark:text-slate-400">Avg Accuracy</div>
        </div>
        <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 text-center">
          <div className="text-xl font-mono font-bold text-indigo-600 dark:text-indigo-400">
            {summary.totalTests}
          </div>
          <div className="text-[11px] text-slate-500 dark:text-slate-400">Saved Sessions</div>
        </div>
      </div>

      {/* Session List */}
      {history.length === 0 ? (
        <p className="text-xs text-slate-500 dark:text-slate-400 text-center py-4">
          Complete a typing session to record your first result.
        </p>
      ) : (
        <div className="overflow-x-auto flex-1 sm:flex-none sm:max-h-56 overflow-y-auto custom-scrollbar">
          <table className="w-full text-left text-xs">
            <thead className="text-[11px] uppercase text-slate-500 dark:text-slate-400 border-b border-slate-200 dark:border-slate-800">
              <tr>
                <th className="py-2 pr-3">Date</th>
                <th className="py-2 px-3">Category</th>
                <th className="py-2 px-3">Mode</th>
                <th className="py-2 px-3 text-right">Net WPM</th>
                <th className="py-2 px-3 text-right">Raw</th>
                <th className="py-2 px-3 text-right">Accuracy</th>
                <th className="py-2 pl-3 text-right">Typos</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800/70 font-mono">
              {history.map((item) => (
                <tr key={item.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/40">
                  <td className="py-2 pr-3 font-sans text-slate-600 dark:text-slate-300 whitespace-nowrap">
                    {new Date(item.timestamp).toLocaleString(undefined, {
                      month: 'short',
                      day: 'numeric',
                      hour: '2-digit',
                      minute: '2-digit',
                    })}
                  </td>
                  <td className="py-2 px-3 font-sans text-slate-700 dark:text-slate-300 capitalize">
                    {item.category}
                  </td>
                  <td className="py-2 px-3 font-sans text-slate-500 dark:text-slate-400">
                    {item.modeLabel}
                  </td>
                  <td className="py-2 px-3 text-right font-bold text-indigo-600 dark:text-indigo-400">
                    {item.netWpm}
                  </td>
                  <td className="py-2 px-3 text-right text-slate-500 dark:text-slate-400">
                    {item.rawWpm}
                  </td>
                  <td className="py-2 px-3 text-right text-emerald-600 dark:text-emerald-400">
                    {item.accuracy}%
                  </td>
                  <td className="py-2 pl-3 text-right text-rose-600 dark:text-rose-400">
                    {item.totalTypos}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
};

export default HistoryPanel;
