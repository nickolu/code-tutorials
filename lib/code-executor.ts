import { LanguageCode } from '@/types/tutorial';

/**
 * Creates a sandboxed HTML document for safe code execution
 * Combines HTML, CSS, and JavaScript into a single document
 * Includes console capture and error handling
 */
export function createSandboxedHTML(code: LanguageCode): string {
  const html = code.html || '';
  const css = code.css || '';
  const javascript = code.javascript || '';

  return `<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <style>
    body {
      margin: 0;
      padding: 0;
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
    }
    ${css}
  </style>
</head>
<body>
  ${html}
  <script>
    // Console capture - forward console messages to parent
    (function() {
      const originalConsole = {
        log: console.log,
        error: console.error,
        warn: console.warn,
        info: console.info
      };

      ['log', 'error', 'warn', 'info'].forEach(method => {
        console[method] = function(...args) {
          // Send to parent window
          window.parent.postMessage({
            type: 'console',
            method: method,
            args: args.map(arg => {
              try {
                if (typeof arg === 'object') {
                  return JSON.stringify(arg, null, 2);
                }
                return String(arg);
              } catch (e) {
                return String(arg);
              }
            }),
            timestamp: Date.now()
          }, '*');

          // Still call original console method
          originalConsole[method].apply(console, args);
        };
      });

      // Capture unhandled errors
      window.addEventListener('error', (event) => {
        window.parent.postMessage({
          type: 'error',
          message: event.message,
          line: event.lineno,
          column: event.colno,
          timestamp: Date.now()
        }, '*');
      });

      // Capture unhandled promise rejections
      window.addEventListener('unhandledrejection', (event) => {
        window.parent.postMessage({
          type: 'error',
          message: 'Unhandled Promise Rejection: ' + event.reason,
          timestamp: Date.now()
        }, '*');
      });
    })();

    // User code execution
    try {
      ${javascript}
    } catch (error) {
      console.error('Execution error:', error.message);
      window.parent.postMessage({
        type: 'error',
        message: error.message,
        timestamp: Date.now()
      }, '*');
    }
  </script>
</body>
</html>`;
}

/**
 * Creates a React component sandbox
 * (To be implemented in Phase 7)
 */
export function createReactSandbox(code: LanguageCode): string {
  // TODO: Implement React component execution
  return `<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <title>React Preview</title>
</head>
<body>
  <div id="root"></div>
  <script>
    // React sandbox implementation coming soon
    document.getElementById('root').innerHTML = '<p>React mode coming soon...</p>';
  </script>
</body>
</html>`;
}

/**
 * Creates a TypeScript console output view
 * (To be implemented in Phase 7)
 */
export function createTypeScriptConsole(code: LanguageCode): string {
  // TODO: Implement TypeScript compilation and execution
  return `<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <title>TypeScript Console</title>
</head>
<body>
  <pre id="output">TypeScript console mode coming soon...</pre>
</body>
</html>`;
}
