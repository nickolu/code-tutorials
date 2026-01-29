// Core data types for the tutorial platform

export type CodeExecutionMode = 'html-preview' | 'react' | 'typescript-console';

export type LanguageCode = {
  html?: string;
  css?: string;
  javascript?: string;
  typescript?: string;
  jsx?: string;
};

export interface Lesson {
  id: string;
  title: string;
  order: number;
  content: {
    type: 'mdx';
    text: string;  // MDX markdown with instructions
  };
  initialCode: LanguageCode;        // Starter code for the lesson
  solutionCode?: LanguageCode;      // Reference solution (show on request)
  hints?: string[];                 // Progressive hints
  codeExecutionMode: CodeExecutionMode;
}

export interface Tutorial {
  id: string;                       // URL slug (e.g., 'html-canvas-basics')
  title: string;
  description: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  estimatedTime: string;            // e.g., "30 minutes"
  tags: string[];
  lessons: Lesson[];
}

export interface TutorialMetadata {
  id: string;
  title: string;
  description: string;
  difficulty: string;
  estimatedTime: string;
  tags: string[];
  lessonCount: number;
}

// Console message types for preview pane
export interface ConsoleMessage {
  type: 'console' | 'error';
  method?: 'log' | 'error' | 'warn';
  args?: string[];
  message?: string;
  timestamp: number;
}
