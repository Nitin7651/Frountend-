import React from 'react';
import { Routes, Route } from 'react-router-dom';
import LandingPage from './LandingPage'; // Import new landing page
import WhatsappPage from './WhatsappPage'; // Import your WhatsApp tool
import './App.css'; // Keep global CSS import

function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/whatsapp" element={<WhatsappPage />} />
      {/* You can add more routes here later, e.g.: */}
      {/* <Route path="/email" element={<EmailPage />} /> */}
      {/* <Route path="/sms" element={<SmsPage />} /> */}
    </Routes>
  );
}

export default App;