/**
 * Central registry of all tutorials
 *
 * Import and export all tutorials here.
 * Tutorials will be automatically displayed on the homepage.
 */

import { Tutorial } from '@/types/tutorial';

// Import tutorials
import { tutorial as htmlCanvasBasics } from './html-canvas-basics/tutorial';
import { tutorial as htmlCanvasInteractions } from './html-canvas-interactions/tutorial';
import { tutorial as reactHooksIntro } from './react-hooks-intro/tutorial';
import { tutorial as typescriptFundamentals } from './typescript-fundamentals/tutorial';

// Export all tutorials in an array
export const tutorials: Tutorial[] = [
  htmlCanvasBasics,
  htmlCanvasInteractions,
  reactHooksIntro,
  typescriptFundamentals,
];

export default tutorials;
