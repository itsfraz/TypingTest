import React from 'react';

const Header = ({
  theme,
  onToggleTheme,
  personalBestWpm,
  historyCount,
  showHistory,
  onToggleHistory,
  isActivelyTyping,
}) => {
  return (
    <header
      className={`w-full max-w-5xl mx-auto flex flex-wrap items-center justify-between gap-4 pt-4 pb-6 transition-opacity duration-300 ${
        isActivelyTyping ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl shadow-lg shadow-indigo-500/25 flex-shrink-0 overflow-hidden">
          <svg viewBox="0 0 64 64" fill="none" className="w-full h-full" aria-hidden="true">
            <defs>
              <linearGradient id="kp-logo-bg" x1="0" y1="0" x2="64" y2="64" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#4f46e5" />
                <stop offset="55%" stopColor="#6366f1" />
                <stop offset="100%" stopColor="#06b6d4" />
              </linearGradient>
            </defs>
            <rect width="64" height="64" rx="16" fill="url(#kp-logo-bg)" />
            <rect
              x="10"
              y="10"
              width="44"
              height="44"
              rx="11"
              fill="#ffffff"
              fillOpacity="0.12"
              stroke="#ffffff"
              strokeOpacity="0.35"
              strokeWidth="2"
            />
            <path
              d="M17 34h7l4.5-11 6 20 4.5-9H47"
              stroke="#ffffff"
              strokeWidth="3.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <rect x="47" y="21" width="3.5" height="22" rx="1.75" fill="#a5f3fc" />
          </svg>
        </div>
        <div>
          <h1 className="text-xl sm:text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white flex items-center gap-1">
            <span>Key</span>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 to-cyan-500">
              Pulse
            </span>
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Precision Speed &amp; Accuracy Trainer
          </p>
        </div>
      </div>

      <div className="flex items-center gap-2 sm:gap-3">
        {personalBestWpm > 0 && (
          <div
            className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-500/10 border border-amber-500/20 text-amber-600 dark:text-amber-400 text-xs font-semibold"
            title="Personal Best Net WPM"
          >
            <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M12 2l2.9 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l7.1-1.01L12 2z" />
            </svg>
            <span>PB: {personalBestWpm} WPM</span>
          </div>
        )}

        <button
          type="button"
          onClick={onToggleHistory}
          className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs sm:text-sm font-medium border transition-colors ${
            showHistory
              ? 'bg-indigo-600 text-white border-indigo-600'
              : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800'
          }`}
          aria-expanded={showHistory}
          aria-label="Toggle session history"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <span>History</span>
          {historyCount > 0 && (
            <span
              className={`px-1.5 py-0.5 text-[11px] rounded-full font-semibold ${
                showHistory
                  ? 'bg-white/20 text-white'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400'
              }`}
            >
              {historyCount}
            </span>
          )}
        </button>

        <button
          type="button"
          onClick={onToggleTheme}
          className="p-2 rounded-lg bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
          title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
        >
          {theme === 'dark' ? (
            <svg className="w-4 h-4 text-amber-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"
              />
            </svg>
          ) : (
            <svg className="w-4 h-4 text-slate-700" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"
              />
            </svg>
          )}
        </button>
      </div>
    </header>
  );
};

export default Header;
