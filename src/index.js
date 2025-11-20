import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import { BrowserRouter } from 'react-router-dom'; // <-- Import

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    {/* --- Wrap App in BrowserRouter --- */}
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>
);