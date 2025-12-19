
import React from 'react';

const ResultModal = ({ stats, onRestart, isOpen }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 transition-opacity duration-300">
      <div className="bg-gray-800 rounded-3xl p-8 max-w-md w-full border border-gray-700 shadow-2xl transform transition-all scale-100">
        <h2 className="text-3xl font-bold text-center text-white mb-6">Test Complete!</h2>
        
        <div className="space-y-6 mb-8">
          <div className="flex justify-between items-center border-b border-gray-700 pb-2">
            <span className="text-gray-400">WPM</span>
            <span className="text-4xl font-bold text-blue-400">{stats.wpm}</span>
          </div>
          <div className="flex justify-between items-center border-b border-gray-700 pb-2">
            <span className="text-gray-400">Accuracy</span>
            <span className="text-3xl font-bold text-green-400">{stats.accuracy}%</span>
          </div>
          <div className="flex justify-between items-center border-b border-gray-700 pb-2">
            <span className="text-gray-400">Errors</span>
            <span className="text-2xl font-bold text-red-400">{stats.errors}</span>
          </div>
           <div className="flex justify-between items-center">
            <span className="text-gray-400">Total Characters</span>
            <span className="text-xl font-bold text-gray-200">{stats.totalTyped}</span>
          </div>
        </div>

        <button
          onClick={onRestart}
          className="w-full bg-blue-600 hover:bg-blue-500 text-white font-bold py-3 px-6 rounded-xl transition-colors duration-200 shadow-lg shadow-blue-500/30"
        >
          Try Again
        </button>
      </div>
    </div>
  );
};

export default ResultModal;
