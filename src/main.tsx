import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';
import { initAudioOnInteraction } from './utils/audio';
import { UserProvider } from './context/UserContext';

// Initialize audio effects on user interaction
initAudioOnInteraction();

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <UserProvider>
      <App />
    </UserProvider>
  </StrictMode>
);
