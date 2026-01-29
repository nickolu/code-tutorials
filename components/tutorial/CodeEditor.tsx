'use client';

import { useState, useEffect, useRef } from 'react';
import Editor from '@monaco-editor/react';
import { LanguageCode } from '@/types/tutorial';

interface CodeEditorProps {
  code: LanguageCode;
  onChange: (lang: string, code: string) => void;
  languages: string[];
  theme?: 'vs-dark' | 'light';
}

export function CodeEditor({ code, onChange, languages, theme = 'vs-dark' }: CodeEditorProps) {
  const [activeTab, setActiveTab] = useState(languages[0]);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);
  const editorRef = useRef<any>(null);

  const handleEditorChange = (value: string | undefined) => {
    if (value === undefined) return;

    // Clear previous timeout
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }

    // Debounced update to parent
    timeoutRef.current = setTimeout(() => {
      onChange(activeTab, value);
    }, 300);
  };

  const handleEditorDidMount = (editor: any) => {
    editorRef.current = editor;
  };

  const getLanguageForMonaco = (lang: string): string => {
    const languageMap: Record<string, string> = {
      javascript: 'javascript',
      typescript: 'typescript',
      html: 'html',
      css: 'css',
      jsx: 'javascript',
    };
    return languageMap[lang] || 'javascript';
  };

  const getDisplayName = (lang: string): string => {
    const displayNames: Record<string, string> = {
      javascript: 'JavaScript',
      typescript: 'TypeScript',
      html: 'HTML',
      css: 'CSS',
      jsx: 'JSX',
    };
    return displayNames[lang] || lang.toUpperCase();
  };

  return (
    <div className="flex flex-col h-full bg-zinc-900">
      {/* Language tabs */}
      {languages.length > 1 && (
        <div className="flex border-b border-zinc-800 bg-zinc-900">
          {languages.map((lang) => (
            <button
              key={lang}
              onClick={() => setActiveTab(lang)}
              className={`px-4 py-2 text-sm font-medium transition-colors ${
                activeTab === lang
                  ? 'text-white bg-zinc-800 border-b-2 border-blue-500'
                  : 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800/50'
              }`}
            >
              {getDisplayName(lang)}
            </button>
          ))}
        </div>
      )}

      {/* Editor */}
      <div className="flex-1">
        <Editor
          height="100%"
          language={getLanguageForMonaco(activeTab)}
          value={code[activeTab as keyof LanguageCode] || ''}
          onChange={handleEditorChange}
          onMount={handleEditorDidMount}
          theme={theme}
          options={{
            minimap: { enabled: false },
            fontSize: 14,
            lineNumbers: 'on',
            roundedSelection: false,
            scrollBeyondLastLine: false,
            readOnly: false,
            automaticLayout: true,
            tabSize: 2,
            wordWrap: 'on',
            formatOnPaste: true,
            formatOnType: true,
          }}
        />
      </div>
    </div>
  );
}
