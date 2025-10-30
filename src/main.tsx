import React from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router';

import App from './App.tsx';
import './styles.css';

import 'react-quill-new/dist/quill.snow.css';
createRoot(document.getElementById('root')!).render(
  (
    <BrowserRouter>
      <App />
    </BrowserRouter>
  ) as React.ReactNode
);
