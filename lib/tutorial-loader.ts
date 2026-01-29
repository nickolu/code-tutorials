// Tutorial loader utilities for loading tutorials from the file system

import { Tutorial, TutorialMetadata } from '@/types/tutorial';

// Import all tutorials from the tutorials directory
// This will be populated as we add tutorials
const tutorialModules: Record<string, () => Promise<{ tutorial: Tutorial }>> = {};

/**
 * Get metadata for all available tutorials
 * Used for the homepage tutorial grid
 */
export async function getAllTutorials(): Promise<TutorialMetadata[]> {
  try {
    // Dynamically import the tutorials index
    const tutorialsModule = await import('@/tutorials/index');
    const tutorials = tutorialsModule.tutorials || [];

    return tutorials.map((tutorial: Tutorial) => ({
      id: tutorial.id,
      title: tutorial.title,
      description: tutorial.description,
      difficulty: tutorial.difficulty,
      estimatedTime: tutorial.estimatedTime,
      tags: tutorial.tags,
      lessonCount: tutorial.lessons.length,
    }));
  } catch (error) {
    console.error('Error loading tutorials:', error);
    return [];
  }
}

/**
 * Get a specific tutorial by its ID
 * Used for the tutorial player page
 */
export async function getTutorialById(id: string): Promise<Tutorial | null> {
  try {
    // Dynamically import the tutorials index
    const tutorialsModule = await import('@/tutorials/index');
    const tutorials = tutorialsModule.tutorials || [];

    const tutorial = tutorials.find((t: Tutorial) => t.id === id);
    return tutorial || null;
  } catch (error) {
    console.error(`Error loading tutorial ${id}:`, error);
    return null;
  }
}

/**
 * Get a specific lesson from a tutorial
 */
export function getLessonById(tutorial: Tutorial, lessonId: string) {
  return tutorial.lessons.find(lesson => lesson.id === lessonId);
}

/**
 * Get lesson by index
 */
export function getLessonByIndex(tutorial: Tutorial, index: number) {
  return tutorial.lessons[index];
}
