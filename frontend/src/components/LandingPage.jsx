import React, { useState, useEffect } from 'react';
import './LandingPage.css';

const LandingPage = ({ onGetStarted }) => {
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    // Animate elements on mount
    setTimeout(() => setIsAnimating(true), 100);
  }, []);

  const handleGetStarted = () => {
    onGetStarted();
  };

  return (
    <div className="landing-page">
      {/* Animated Background */}
      <div className="landing-background">
        <div className="circle circle-1"></div>
        <div className="circle circle-2"></div>
        <div className="circle circle-3"></div>
        <div className="floating-notes">
          <span className="note-icon">📝</span>
          <span className="note-icon">✨</span>
          <span className="note-icon">🎯</span>
          <span className="note-icon">💡</span>
          <span className="note-icon">🚀</span>
        </div>
      </div>

      {/* Main Content */}
      <div className={`landing-content ${isAnimating ? 'animate' : ''}`}>
        {/* Logo Section */}
        <div className="logo-container">
          <div className="logo-wrapper">
            <div className="logo-circle">
              <svg viewBox="0 0 200 200" className="logo-svg">
                {/* Pen Icon */}
                <g className="pen-group">
                  <path
                    d="M150 30 L170 50 L90 130 L70 130 L70 110 Z"
                    fill="currentColor"
                    className="pen-body"
                  />
                  <circle cx="160" cy="40" r="15" fill="currentColor" className="pen-tip" />
                </g>
                
                {/* Paper Lines */}
                <g className="paper-lines">
                  <line x1="40" y1="80" x2="120" y2="80" stroke="currentColor" strokeWidth="3" />
                  <line x1="40" y1="100" x2="110" y2="100" stroke="currentColor" strokeWidth="3" />
                  <line x1="40" y1="120" x2="100" y2="120" stroke="currentColor" strokeWidth="3" />
                  <line x1="40" y1="140" x2="90" y2="140" stroke="currentColor" strokeWidth="3" />
                </g>

                {/* AI Sparkles */}
                <g className="sparkles">
                  <circle cx="170" cy="90" r="3" fill="#FFD700" className="sparkle sparkle-1" />
                  <circle cx="160" cy="110" r="2.5" fill="#FFD700" className="sparkle sparkle-2" />
                  <circle cx="180" cy="100" r="2" fill="#FFD700" className="sparkle sparkle-3" />
                  <circle cx="150" cy="80" r="2" fill="#FFD700" className="sparkle sparkle-4" />
                </g>
              </svg>
            </div>
          </div>
          
          <h1 className="brand-name">
            <span className="brand-ai">AI</span> Notes
          </h1>
          
          <p className="brand-tagline">
            Your Intelligent Note-Taking Companion
          </p>
        </div>

        {/* Features List */}
        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon">🤖</div>
            <h3>AI-Powered</h3>
            <p>Smart summaries with advanced AI</p>
          </div>
          
          <div className="feature-card">
            <div className="feature-icon">📸</div>
            <h3>Image Support</h3>
            <p>Add and manage images easily</p>
          </div>
          
          <div className="feature-card">
            <div className="feature-icon">🎨</div>
            <h3>Beautiful UI</h3>
            <p>Dark & light themes available</p>
          </div>
          
          <div className="feature-card">
            <div className="feature-icon">⚡</div>
            <h3>Lightning Fast</h3>
            <p>Instant save and search</p>
          </div>
        </div>

        {/* CTA Button */}
        <button className="get-started-btn" onClick={handleGetStarted}>
          <span className="btn-text">Get Started</span>
          <span className="btn-icon">→</span>
        </button>

        {/* Footer */}
        <div className="landing-footer">
          <p>Start organizing your thoughts with AI assistance</p>
        </div>
      </div>
    </div>
  );
};

export default LandingPage;