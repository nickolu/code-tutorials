'use client';

import { Tutorial } from '@/types/tutorial';

interface ProgressBarProps {
  tutorial: Tutorial;
  currentLessonIndex: number;
  completedLessons: Set<string>;
  onLessonClick: (index: number) => void;
}

export function ProgressBar({
  tutorial,
  currentLessonIndex,
  completedLessons,
  onLessonClick,
}: ProgressBarProps) {
  return (
    <div className="flex items-center gap-2 px-4 py-3 bg-white dark:bg-zinc-900 border-b border-zinc-200 dark:border-zinc-800 overflow-x-auto">
      {tutorial.lessons.map((lesson, index) => {
        const isCompleted = completedLessons.has(lesson.id);
        const isCurrent = index === currentLessonIndex;

        return (
          <button
            key={lesson.id}
            onClick={() => onLessonClick(index)}
            className={`flex items-center justify-center w-8 h-8 rounded-full text-xs font-medium transition-colors shrink-0 ${
              isCurrent
                ? 'bg-blue-600 text-white ring-2 ring-blue-600 ring-offset-2 dark:ring-offset-zinc-900'
                : isCompleted
                ? 'bg-green-600 text-white hover:bg-green-700'
                : 'bg-zinc-200 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-300 dark:hover:bg-zinc-700'
            }`}
            title={`${lesson.title}${isCompleted ? ' (completed)' : ''}`}
          >
            {isCompleted ? (
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            ) : (
              index + 1
            )}
          </button>
        );
      })}
    </div>
  );
}
