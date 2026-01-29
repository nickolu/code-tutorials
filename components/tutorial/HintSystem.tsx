'use client';

import { useState, useEffect } from 'react';

interface HintSystemProps {
  hints?: string[];
}

export function HintSystem({ hints }: HintSystemProps) {
  const [revealedHints, setRevealedHints] = useState<Set<number>>(new Set());

  // Reset revealed hints when switching to a new lesson
  useEffect(() => {
    setRevealedHints(new Set());
  }, [hints]);

  if (!hints || hints.length === 0) {
    return null;
  }

  const revealHint = (index: number) => {
    setRevealedHints(prev => new Set([...prev, index]));
  };

  const revealAllHints = () => {
    setRevealedHints(new Set(hints.map((_, i) => i)));
  };

  return (
    <div className="border-t border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/50 p-4">
      <div className="max-w-2xl mx-auto">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
            Hints ({revealedHints.size}/{hints.length})
          </h3>
          {revealedHints.size < hints.length && (
            <button
              onClick={revealAllHints}
              className="text-xs text-blue-600 dark:text-blue-400 hover:underline"
            >
              Show all hints
            </button>
          )}
        </div>

        <div className="space-y-2">
          {hints.map((hint, index) => (
            <div key={index}>
              {revealedHints.has(index) ? (
                <div className="p-3 bg-white dark:bg-zinc-800 rounded-lg border border-zinc-200 dark:border-zinc-700">
                  <div className="flex items-start gap-2">
                    <svg
                      className="w-5 h-5 text-yellow-500 shrink-0 mt-0.5"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" />
                    </svg>
                    <p className="text-sm text-zinc-700 dark:text-zinc-300">{hint}</p>
                  </div>
                </div>
              ) : (
                <button
                  onClick={() => revealHint(index)}
                  className="w-full p-3 bg-white dark:bg-zinc-800 rounded-lg border border-zinc-200 dark:border-zinc-700 hover:border-blue-500 dark:hover:border-blue-500 transition-colors text-left"
                >
                  <div className="flex items-center gap-2">
                    <svg
                      className="w-5 h-5 text-zinc-400"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                      />
                    </svg>
                    <span className="text-sm text-zinc-600 dark:text-zinc-400">
                      Click to reveal hint {index + 1}
                    </span>
                  </div>
                </button>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
