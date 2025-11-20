import React from 'react';
import { Link } from 'react-router-dom'; // Use Link for internal navigation
import './App.css'; // We re-use the same CSS for the theme

function LandingPage() {
    return (
        <>
            <header className="app-header">
                <i className="fa-solid fa-robot"></i> Automation Hub
            </header>

            <main className="container">
                <div className="card landing-card">
                    <h2>Welcome to the Automation Hub</h2>
                    <p className="landing-subtitle">Please select a service to begin:</p>
                    
                    <div className="landing-grid">
                        
                        {/* 1. WhatsApp Automation Button */}
                        <Link to="/whatsapp" className="btn btn-primary landing-btn">
                            <i className="fa-brands fa-whatsapp"></i>
                            <span>WhatsApp Automation</span>
                            <small>Send bulk messages with images</small>
                        </Link>
                        
                        {/* 2. Email Automation Button */}
                        <a href="http://localhost:8080/api/email" className="btn btn-secondary landing-btn">
                            <i className="fa-solid fa-envelope"></i>
                            <span>Email Automation</span>
                            <small>(Coming Soon)</small>
                        </a>
                        
                        {/* 3. Text/SMS Automation Button */}
                        <a href="http://localhost:8080/api/sms" className="btn btn-secondary landing-btn">
                            <i className="fa-solid fa-comment-sms"></i>
                            <span>Text (SMS) Automation</span>
                            <small>(Coming Soon)</small>
                        </a>
                        
                    </div>
                </div>
            </main>
        </>
    );
}

export default LandingPage;