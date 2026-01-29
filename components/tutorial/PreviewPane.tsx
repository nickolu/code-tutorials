'use client';

import { useEffect, useRef, useState } from 'react';
import { LanguageCode, CodeExecutionMode, ConsoleMessage } from '@/types/tutorial';
import { createSandboxedHTML, createReactSandbox, createTypeScriptConsole } from '@/lib/code-executor';

interface PreviewPaneProps {
  code: LanguageCode;
  executionMode: CodeExecutionMode;
}

export function PreviewPane({ code, executionMode }: PreviewPaneProps) {
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const [consoleMessages, setConsoleMessages] = useState<ConsoleMessage[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    // Listen for messages from iframe
    const handleMessage = (event: MessageEvent) => {
      if (event.data && (event.data.type === 'console' || event.data.type === 'error')) {
        setConsoleMessages(prev => [...prev, event.data]);
      }
    };

    window.addEventListener('message', handleMessage);
    return () => window.removeEventListener('message', handleMessage);
  }, []);

  useEffect(() => {
    // Clear console and update iframe when code changes
    setConsoleMessages([]);
    setIsLoading(true);

    const timer = setTimeout(() => {
      if (iframeRef.current) {
        let htmlContent = '';

        switch (executionMode) {
          case 'html-preview':
            htmlContent = createSandboxedHTML(code);
            break;
          case 'react':
            htmlContent = createReactSandbox(code);
            break;
          case 'typescript-console':
            htmlContent = createTypeScriptConsole(code);
            break;
        }

        const blob = new Blob([htmlContent], { type: 'text/html' });
        const url = URL.createObjectURL(blob);
        iframeRef.current.src = url;

        // Clean up blob URL after iframe loads
        iframeRef.current.onload = () => {
          URL.revokeObjectURL(url);
          setIsLoading(false);
        };
      }
    }, 300); // Debounce to avoid excessive updates

    return () => clearTimeout(timer);
  }, [code, executionMode]);

  const clearConsole = () => {
    setConsoleMessages([]);
  };

  return (
    <div className="flex flex-col h-full bg-zinc-50 dark:bg-zinc-900">
      {/* Preview area */}
      <div className="flex-1 relative bg-white dark:bg-black">
        {isLoading && (
          <div className="absolute inset-0 flex items-center justify-center bg-white dark:bg-black bg-opacity-50 z-10">
            <div className="text-zinc-500">Loading...</div>
          </div>
        )}
        <iframe
          ref={iframeRef}
          sandbox="allow-scripts"
          className="w-full h-full border-0"
          title="Code Preview"
        />
      </div>

      {/* Console output */}
      {executionMode === 'html-preview' && (
        <div className="border-t border-zinc-200 dark:border-zinc-800 bg-zinc-900 text-zinc-100">
          <div className="flex items-center justify-between px-4 py-2 border-b border-zinc-800">
            <span className="text-sm font-medium">Console</span>
            <button
              onClick={clearConsole}
              className="text-xs px-2 py-1 rounded hover:bg-zinc-800 transition-colors"
              title="Clear console"
            >
              Clear
            </button>
          </div>
          <div className="overflow-auto max-h-48 font-mono text-sm">
            {consoleMessages.length === 0 ? (
              <div className="px-4 py-2 text-zinc-500 italic">No console output</div>
            ) : (
              consoleMessages.map((msg, index) => (
                <div
                  key={index}
                  className={`px-4 py-1 border-b border-zinc-800 ${
                    msg.type === 'error' || msg.method === 'error'
                      ? 'text-red-400'
                      : msg.method === 'warn'
                      ? 'text-yellow-400'
                      : 'text-zinc-300'
                  }`}
                >
                  <span className="text-zinc-500 text-xs mr-2">
                    {msg.method || 'error'}:
                  </span>
                  {msg.args ? msg.args.join(' ') : msg.message}
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
}
