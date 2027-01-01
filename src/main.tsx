// 1. Immediately set background to #000
if (typeof document !== 'undefined') {
  document.documentElement.style.background = '#000';
  if (document.body) {
    document.body.style.background = '#000';
  } else {
    document.addEventListener('DOMContentLoaded', () => {
      document.body.style.background = '#000';
    });
  }
}

import './index.css';
import { createRoot } from 'react-dom/client';
import { ErrorBoundary } from './components/ErrorBoundary';

// 2. Helper to display exact error in large white/red text inside #root
function printFatalError(title: string, message: string, details?: string) {
  const root = document.getElementById('root');
  if (!root) return;
  root.innerHTML = `
    <div style="min-height: 100vh; background: #000; color: #fff; padding: 24px; font-family: monospace; display: flex; flex-direction: column; justify-content: center; align-items: center; z-index: 999999; position: relative;">
      <div style="background: rgba(220, 38, 38, 0.12); border: 2px solid #ef4444; border-radius: 12px; padding: 24px; max-width: 900px; width: 100%; box-shadow: 0 0 30px rgba(239, 68, 68, 0.35);">
        <h1 style="color: #f87171; font-size: 22px; margin: 0 0 12px 0; font-weight: bold;">⚠️ ${title}</h1>
        <p style="color: #ffffff; font-size: 16px; margin: 0 0 16px 0; word-break: break-word; line-height: 1.5; font-weight: 600;">${message}</p>
        ${details ? `<pre style="background: #111; color: #fca5a5; padding: 14px; border-radius: 8px; font-size: 13px; overflow-x: auto; white-space: pre-wrap; line-height: 1.4; margin: 0; border: 1px solid rgba(239, 68, 68, 0.3);">${details}</pre>` : ''}
        <button onclick="window.location.reload()" style="margin-top: 18px; background: #ef4444; color: #fff; border: none; padding: 10px 20px; border-radius: 8px; cursor: pointer; font-weight: bold; font-size: 14px;">Reload Application</button>
      </div>
    </div>
  `;
}

// Register window.onerror and window.onunhandledrejection
if (typeof window !== 'undefined') {
  window.onerror = function (event, source, lineno, colno, error) {
    const errorMsg = error?.message || String(event);
    const details = `File: ${source || 'unknown'}\nLine: ${lineno}:${colno}\n\nStack:\n${error?.stack || 'No stack trace available'}`;
    printFatalError('Fatal Runtime Error', errorMsg, details);
    return false;
  };

  window.onunhandledrejection = function (event) {
    const reason = event.reason;
    const msg = String(reason?.message || reason || '');
    const isXRSessionError =
      msg.includes('immersive XRSession') ||
      msg.includes('active, immersive XRSession') ||
      (reason?.name === 'InvalidStateError' && msg.includes('requestSession')) ||
      (reason?.name === 'NotSupportedError' && msg.includes('requestSession'));

    if (isXRSessionError) {
      event.preventDefault();
      event.stopPropagation();
      console.warn('[WebXR] Handled concurrent or duplicate AR session request safely:', msg);
      return;
    }

    const details = `Stack:\n${reason?.stack || String(reason)}`;
    printFatalError('Unhandled Promise Rejection', msg, details);
  };
}

// 3. Dynamic await import('./App') inside try/catch
async function mount() {
  const rootEl = document.getElementById('root');
  if (!rootEl) return;

  try {
    const appModule = await import('./App');
    const App = appModule.default;
    const root = createRoot(rootEl);
    root.render(
      <ErrorBoundary fallbackTitle="RR Tech Labs Studio Recovery">
        <App />
      </ErrorBoundary>
    );
  } catch (err: unknown) {
    const errorObj = err instanceof Error ? err : new Error(String(err));
    const msg = errorObj.message || 'Failed to evaluate or load App module.';
    const details = `Stack:\n${errorObj.stack || 'No stack trace available'}`;
    console.error('[Fatal Bootstrap Error]:', err);
    printFatalError('Application Module Evaluation Failed', msg, details);
  }
}

mount();
