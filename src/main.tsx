import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';

// Suppress benign duplicate WebXR session request rejections from model-viewer
if (typeof window !== 'undefined') {
  window.addEventListener('unhandledrejection', (event) => {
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
    }
  });
}

createRoot(document.getElementById('root')!).render(<App />);
