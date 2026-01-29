'use client';

import { useState, useEffect } from 'react';
import { Tutorial, LanguageCode } from '@/types/tutorial';
import { CodeEditor } from './CodeEditor';
import { PreviewPane } from './PreviewPane';
import { LessonContent } from './LessonContent';
import { LessonNavigation } from './LessonNavigation';
import { ProgressBar } from './ProgressBar';
import { HintSystem } from './HintSystem';
import Link from 'next/link';
import Split from 'react-split';

interface TutorialPlayerProps {
  tutorial: Tutorial;
  initialLessonIndex?: number;
}

export function TutorialPlayer({ tutorial, initialLessonIndex = 0 }: TutorialPlayerProps) {
  const [currentLessonIndex, setCurrentLessonIndex] = useState(initialLessonIndex);
  const [userCode, setUserCode] = useState<LanguageCode>({});
  const [completedLessons, setCompletedLessons] = useState<Set<string>>(new Set());

  const currentLesson = tutorial.lessons[currentLessonIndex];

  // Load progress from localStorage
  useEffect(() => {
    const savedProgress = localStorage.getItem(`tutorial-${tutorial.id}`);
    if (savedProgress) {
      try {
        const { completedLessons: saved } = JSON.parse(savedProgress);
        setCompletedLessons(new Set(saved));
      } catch (e) {
        console.error('Error loading progress:', e);
      }
    }
  }, [tutorial.id]);

  // Save progress to localStorage
  useEffect(() => {
    localStorage.setItem(
      `tutorial-${tutorial.id}`,
      JSON.stringify({
        completedLessons: Array.from(completedLessons),
      })
    );
  }, [completedLessons, tutorial.id]);

  // Load saved code for current lesson or use initial code
  useEffect(() => {
    const savedCode = localStorage.getItem(`tutorial-${tutorial.id}-lesson-${currentLesson.id}`);
    if (savedCode) {
      try {
        setUserCode(JSON.parse(savedCode));
      } catch (e) {
        setUserCode(currentLesson.initialCode);
      }
    } else {
      setUserCode(currentLesson.initialCode);
    }
  }, [currentLesson, tutorial.id]);

  // Save code changes
  const handleCodeChange = (lang: string, code: string) => {
    const newCode = { ...userCode, [lang]: code };
    setUserCode(newCode);
    localStorage.setItem(
      `tutorial-${tutorial.id}-lesson-${currentLesson.id}`,
      JSON.stringify(newCode)
    );
  };

  const goToLesson = (index: number) => {
    if (index >= 0 && index < tutorial.lessons.length) {
      setCurrentLessonIndex(index);
    }
  };

  const handleNext = () => {
    // Mark current lesson as completed
    setCompletedLessons(prev => new Set([...prev, currentLesson.id]));
    goToLesson(currentLessonIndex + 1);
  };

  const handlePrevious = () => {
    goToLesson(currentLessonIndex - 1);
  };

  const handleReset = () => {
    setUserCode(currentLesson.initialCode);
    localStorage.removeItem(`tutorial-${tutorial.id}-lesson-${currentLesson.id}`);
  };

  const handleShowSolution = () => {
    if (currentLesson.solutionCode) {
      setUserCode(currentLesson.solutionCode);
    }
  };

  // Get available languages for current lesson
  const availableLanguages = Object.keys(currentLesson.initialCode).filter(
    lang => currentLesson.initialCode[lang as keyof LanguageCode] !== undefined
  );

  return (
    <div className="flex flex-col h-screen">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 bg-white dark:bg-zinc-900 border-b border-zinc-200 dark:border-zinc-800">
        <div className="flex items-center gap-4">
          <Link
            href="/"
            className="text-sm font-medium text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100"
          >
            ← Back to Tutorials
          </Link>
          <div className="h-4 w-px bg-zinc-300 dark:bg-zinc-700" />
          <h1 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">
            {tutorial.title}
          </h1>
        </div>
      </div>

      {/* Progress bar */}
      <ProgressBar
        tutorial={tutorial}
        currentLessonIndex={currentLessonIndex}
        completedLessons={completedLessons}
        onLessonClick={goToLesson}
      />

      {/* Main content area - Split view */}
      <div className="flex-1 overflow-hidden">
        <Split
          className="flex h-full"
          sizes={[30, 70]}
          minSize={[300, 400]}
          gutterSize={8}
          snapOffset={30}
        >
          {/* Left panel: Lesson content with hints */}
          <div className="flex flex-col h-full overflow-hidden">
            <div className="flex-1 overflow-auto">
              <LessonContent lesson={currentLesson} />
            </div>
            <HintSystem hints={currentLesson.hints} />
          </div>

          {/* Right panel: Code editor and preview */}
          <div className="h-full">
            <Split
              className="flex flex-col h-full"
              direction="vertical"
              sizes={[50, 50]}
              minSize={[200, 200]}
              gutterSize={8}
              snapOffset={30}
            >
              <div className="overflow-hidden">
                <CodeEditor
                  code={userCode}
                  onChange={handleCodeChange}
                  languages={availableLanguages}
                  theme="vs-dark"
                />
              </div>
              <div className="overflow-hidden">
                <PreviewPane code={userCode} executionMode={currentLesson.codeExecutionMode} />
              </div>
            </Split>
          </div>
        </Split>
      </div>

      {/* Navigation footer */}
      <LessonNavigation
        tutorial={tutorial}
        currentLessonIndex={currentLessonIndex}
        onPrevious={handlePrevious}
        onNext={handleNext}
        onReset={handleReset}
        onShowSolution={handleShowSolution}
        hasSolution={!!currentLesson.solutionCode}
      />
    </div>
  );
}
