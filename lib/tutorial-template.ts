/**
 * TUTORIAL TEMPLATE REFERENCE
 *
 * This file documents the format for creating new tutorials.
 * When creating a new tutorial, follow this structure exactly.
 *
 * File location: /tutorials/{tutorial-id}/tutorial.ts
 */

import { Tutorial } from '@/types/tutorial';

export const tutorialTemplate: Tutorial = {
  // Unique identifier (kebab-case, matches directory name)
  id: 'example-tutorial',

  // Display title
  title: 'Example Tutorial Title',

  // Short description (1-2 sentences) for the tutorial card
  description: 'Learn the fundamentals of [topic] through hands-on coding exercises.',

  // Difficulty level
  difficulty: 'beginner', // or 'intermediate' or 'advanced'

  // Estimated completion time
  estimatedTime: '30 minutes',

  // Tags for filtering and discovery
  tags: ['html', 'javascript', 'canvas'],

  // Array of lessons (3-5 lessons recommended)
  lessons: [
    {
      // Unique lesson identifier
      id: 'lesson-1',

      // Lesson title
      title: 'Getting Started',

      // Lesson order (1-indexed)
      order: 1,

      // Lesson content (MDX format)
      content: {
        type: 'mdx',
        text: `# Getting Started

Welcome to this tutorial! In this lesson, you'll learn about [topic].

## Key Concepts
- Concept 1
- Concept 2
- Concept 3

## Your Task
Write code to accomplish [specific goal].

**Hint:** Remember to [helpful tip]!`
      },

      // Initial code shown to the user
      initialCode: {
        html: '<div id="app"></div>',
        css: 'body { margin: 0; padding: 20px; }',
        javascript: '// Write your code here\n'
      },

      // Solution code (optional, shown on request)
      solutionCode: {
        javascript: `// Complete solution
const app = document.getElementById('app');
app.textContent = 'Hello, World!';`
      },

      // Progressive hints (optional, revealed one at a time)
      hints: [
        'Start by selecting the element with getElementById',
        'Use the textContent property to set the text',
        'Make sure to use quotes around your string'
      ],

      // Execution mode for this lesson
      codeExecutionMode: 'html-preview' // or 'react' or 'typescript-console'
    },

    // Additional lessons follow the same structure
    {
      id: 'lesson-2',
      title: 'Next Steps',
      order: 2,
      content: {
        type: 'mdx',
        text: `# Next Steps

Now that you understand the basics, let's build on that knowledge.

## Your Task
Extend your previous code to [next goal].`
      },
      initialCode: {
        html: '<div id="app"></div>',
        css: 'body { margin: 0; padding: 20px; }',
        javascript: '// Build on what you learned\n'
      },
      codeExecutionMode: 'html-preview'
    }
  ]
};

/**
 * EXECUTION MODES EXPLAINED
 *
 * 1. 'html-preview'
 *    - Combines HTML, CSS, and JavaScript into a live preview
 *    - Runs in a sandboxed iframe
 *    - Shows console output
 *    - Best for: HTML/CSS/vanilla JS tutorials
 *
 * 2. 'react'
 *    - Renders React components with JSX
 *    - Shows component preview
 *    - Best for: React tutorials
 *
 * 3. 'typescript-console'
 *    - Compiles TypeScript to JavaScript
 *    - Shows console output only (no visual preview)
 *    - Best for: TypeScript, algorithms, logic tutorials
 */

/**
 * MDX CONTENT GUIDELINES
 *
 * - Use markdown formatting (headers, lists, code blocks)
 * - Keep instructions clear and concise
 * - Start with learning objectives
 * - Provide context before asking users to code
 * - Use encouraging, friendly language
 * - Break complex tasks into steps
 * - Include code examples in markdown when helpful
 *
 * Example:
 * ```javascript
 * // Example code
 * const example = 'like this';
 * ```
 */

/**
 * LESSON STRUCTURE TIPS
 *
 * 1. Start Simple: First lesson should be very basic
 * 2. Progressive Complexity: Each lesson builds on previous ones
 * 3. Clear Goals: Each lesson has one clear objective
 * 4. Provide Context: Explain why before showing how
 * 5. Include Hints: 2-3 hints per lesson, progressively more specific
 * 6. Working Code: Always test initialCode and solutionCode
 */

/**
 * CREATING A NEW TUTORIAL
 *
 * 1. Create directory: /tutorials/{tutorial-id}/
 * 2. Create file: /tutorials/{tutorial-id}/tutorial.ts
 * 3. Export tutorial object following this template
 * 4. Add to /tutorials/index.ts:
 *    ```typescript
 *    import { tutorial as tutorialId } from './tutorial-id/tutorial';
 *    export const tutorials = [tutorialId, ...];
 *    ```
 * 5. Tutorial will appear on homepage automatically
 */

export default tutorialTemplate;
