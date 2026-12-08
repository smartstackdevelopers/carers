import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import '@fontsource-variable/inter';
import '@fontsource-variable/fraunces';
import '@fontsource-variable/fraunces/wght-italic.css';
import './index.css';
import App from './App';
import { MotionProvider } from './motion';
import { loadSiteData } from './api';

document.documentElement.classList.add('js');

// Live vacancies and content come from the API; the built-in content is the fallback.
void loadSiteData().then(() =>
  createRoot(document.getElementById('root')!).render(
    <StrictMode>
      <BrowserRouter>
        <MotionProvider>
          <App />
        </MotionProvider>
      </BrowserRouter>
    </StrictMode>,
  ),
);
