'use client';

import { Tutorial } from '@/types/tutorial';

interface LessonNavigationProps {
  tutorial: Tutorial;
  currentLessonIndex: number;
  onPrevious: () => void;
  onNext: () => void;
  onReset: () => void;
  onShowSolution: () => void;
  hasSolution: boolean;
}

export function LessonNavigation({
  tutorial,
  currentLessonIndex,
  onPrevious,
  onNext,
  onReset,
  onShowSolution,
  hasSolution,
}: LessonNavigationProps) {
  const isFirstLesson = currentLessonIndex === 0;
  const isLastLesson = currentLessonIndex === tutorial.lessons.length - 1;
  const currentLesson = tutorial.lessons[currentLessonIndex];

  return (
    <div className="flex items-center justify-between px-4 py-3 bg-white dark:bg-zinc-900 border-t border-zinc-200 dark:border-zinc-800">
      {/* Left: Progress */}
      <div className="flex items-center gap-4">
        <span className="text-sm text-zinc-600 dark:text-zinc-400">
          Lesson {currentLessonIndex + 1} of {tutorial.lessons.length}
        </span>
        <span className="text-sm font-medium text-zinc-900 dark:text-zinc-100">
          {currentLesson.title}
        </span>
      </div>

      {/* Right: Actions */}
      <div className="flex items-center gap-2">
        <button
          onClick={onReset}
          className="px-3 py-1.5 text-sm font-medium text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded transition-colors"
          title="Reset code to initial state"
        >
          Reset
        </button>

        {hasSolution && (
          <button
            onClick={onShowSolution}
            className="px-3 py-1.5 text-sm font-medium text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded transition-colors"
            title="Show solution"
          >
            Solution
          </button>
        )}

        <div className="flex gap-1 ml-2">
          <button
            onClick={onPrevious}
            disabled={isFirstLesson}
            className="px-3 py-1.5 text-sm font-medium text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Previous
          </button>
          <button
            onClick={onNext}
            disabled={isLastLesson}
            className="px-3 py-1.5 text-sm font-medium bg-blue-600 text-white hover:bg-blue-700 rounded transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isLastLesson ? 'Complete' : 'Next'}
          </button>
        </div>
      </div>
    </div>
  );
}
