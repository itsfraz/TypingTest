import React, { useState } from 'react';

const CustomTextModal = ({ initialText, onSave, onClose }) => {
  const [draft, setDraft] = useState(initialText);

  const handleSubmit = (e) => {
    e.preventDefault();
    const cleaned = draft.replace(/\s+/g, ' ').trim().slice(0, 5000);
    if (cleaned.length < 5) return;
    onSave(cleaned);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 backdrop-blur-sm p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="custom-text-title"
    >
      <form
        onSubmit={handleSubmit}
        className="bg-white dark:bg-slate-900 rounded-2xl p-6 max-w-lg w-full border border-slate-200 dark:border-slate-800 shadow-2xl"
      >
        <h2 id="custom-text-title" className="text-lg font-bold text-slate-900 dark:text-white mb-1">
          Custom Practice Text
        </h2>
        <p className="text-xs text-slate-500 dark:text-slate-400 mb-4">
          Paste any paragraph, article excerpt, or notes. Line breaks and extra spaces will be normalized for smooth typing.
        </p>

        <textarea
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          rows={6}
          maxLength={5000}
          placeholder="Paste your custom text here (at least 5 characters)..."
          className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 p-3 text-sm font-mono text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-500 mb-4"
          autoFocus
        />

        <div className="flex justify-end gap-2">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-xl text-sm font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={draft.trim().length < 5}
            className="px-4 py-2 rounded-xl text-sm font-semibold bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white transition-colors"
          >
            Use This Text
          </button>
        </div>
      </form>
    </div>
  );
};

export default CustomTextModal;
