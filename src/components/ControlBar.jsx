import React from 'react';
import { PRACTICE_CATEGORIES } from '../data/practiceTexts';

const TIMED_OPTIONS = [15, 30, 60, 120];

const ControlBar = ({
  category,
  onSelectCategory,
  testMode,
  onSelectMode,
  selectedTime,
  onSelectTime,
  onNextPassage,
  onOpenCustomModal,
  mobileThumbMode,
  onToggleThumbMode,
  isActivelyTyping,
  disabled,
}) => {
  return (
    <div
      className={`w-full max-w-5xl mx-auto mb-4 sm:mb-6 flex flex-col gap-2.5 sm:gap-3 transition-opacity duration-300 ${
        isActivelyTyping ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      {/* Category Selector — horizontally scrollable on mobile, centered wrap on tablet/desktop */}
      <div className="flex flex-nowrap sm:flex-wrap items-center justify-start sm:justify-center gap-1.5 sm:gap-2 overflow-x-auto no-scrollbar bg-white dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800 rounded-2xl p-1.5 shadow-sm">
        {PRACTICE_CATEGORIES.map((cat) => {
          const active = category === cat.id;
          return (
            <button
              key={cat.id}
              type="button"
              disabled={disabled}
              onClick={() => onSelectCategory(cat.id)}
              className={`shrink-0 px-3 py-1.5 min-h-[36px] rounded-xl text-xs sm:text-sm font-medium transition-all ${
                active
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800'
              } ${disabled ? 'opacity-50 cursor-not-allowed' : ''}`}
            >
              <span className="hidden md:inline">{cat.label}</span>
              <span className="md:hidden">{cat.shortLabel}</span>
            </button>
          );
        })}
      </div>

      {/* Mode, Duration & Shuffle Controls */}
      <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3">
        {/* Paragraph vs Timed Mode */}
        <div className="inline-flex items-center bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-1 shadow-sm">
          <button
            type="button"
            disabled={disabled}
            onClick={() => onSelectMode('paragraph')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              testMode === 'paragraph'
                ? 'bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
            }`}
          >
            Paragraph
          </button>
          <button
            type="button"
            disabled={disabled}
            onClick={() => onSelectMode('timed')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              testMode === 'timed'
                ? 'bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
            }`}
          >
            Timed
          </button>
        </div>

        {/* Timed Durations */}
        {testMode === 'timed' && (
          <div className="inline-flex items-center gap-1 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-1 shadow-sm">
            {TIMED_OPTIONS.map((t) => (
              <button
                key={t}
                type="button"
                disabled={disabled}
                onClick={() => onSelectTime(t)}
                className={`px-2.5 py-1.5 rounded-lg text-xs font-mono font-semibold transition-all ${
                  selectedTime === t
                    ? 'bg-indigo-600 text-white'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                }`}
              >
                {t}s
              </button>
            ))}
          </div>
        )}

        {/* Custom Text Edit Button */}
        {category === 'custom' && (
          <button
            type="button"
            onClick={onOpenCustomModal}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-indigo-600 dark:text-indigo-400 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors shadow-sm"
          >
            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
            </svg>
            <span>Edit Custom Text</span>
          </button>
        )}

        {/* Next / Shuffle Passage */}
        {category !== 'custom' && (
          <button
            type="button"
            onClick={onNextPassage}
            className="inline-flex items-center gap-1.5 px-3 py-2 min-h-[38px] rounded-xl text-xs font-semibold bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors shadow-sm"
            title="Load a new passage"
          >
            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
              />
            </svg>
            <span>Next Passage</span>
          </button>
        )}

        {/* Mobile Thumb Mode / No Symbols Toggle */}
        <button
          type="button"
          disabled={disabled}
          onClick={onToggleThumbMode}
          aria-pressed={mobileThumbMode}
          title="Strip heavy punctuation & symbols for smoother mobile thumb typing"
          className={`inline-flex items-center gap-1.5 px-3 py-2 min-h-[38px] rounded-xl text-xs font-semibold border transition-colors shadow-sm ${
            mobileThumbMode
              ? 'bg-cyan-600 text-white border-cyan-600'
              : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
          } ${disabled ? 'opacity-50 cursor-not-allowed' : ''}`}
        >
          <span>No Symbols</span>
        </button>
      </div>
    </div>
  );
};

export default ControlBar;
