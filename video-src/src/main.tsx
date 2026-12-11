import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.tsx';
import { loadDesignSystem } from './design-system/ds';
import { iterationByN, LATEST } from './iterations';

const it = iterationByN(new URLSearchParams(location.search).get('it')) ?? LATEST;

loadDesignSystem(it.ds).then(() => {
  createRoot(document.getElementById('root')!).render(
    <StrictMode>
      <App />
    </StrictMode>,
  );
});
