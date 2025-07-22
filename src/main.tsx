import React, { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import './styles.css';
import { BrowserRouter } from 'react-router';

createRoot(document.getElementById('root')!).render(
  (
    <StrictMode>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </StrictMode>
  ) as React.ReactNode
);
