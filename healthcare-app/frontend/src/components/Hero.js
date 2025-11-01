import React from 'react';
import './Hero.css';

const Hero = ({ onBookNow }) => {
  return (
    <section className="hero">
      <div className="container">
        <div className="hero-content">
          <h1 className="hero-title">
            Quality Healthcare Services at Your Doorstep
          </h1>
          <p className="hero-subtitle">
            Book experienced nurses, caretakers, and compounders for your healthcare needs. 
            Compare medicine prices and get the best deals.
          </p>
          <div className="hero-buttons">
            <button className="btn btn-primary btn-lg" onClick={onBookNow}>
              Book a Service
            </button>
            <button className="btn btn-secondary btn-lg">
              Learn More
            </button>
          </div>
          
          <div className="hero-features">
            <div className="feature-item">
              <span className="feature-icon">✓</span>
              <span>Verified Professionals</span>
            </div>
            <div className="feature-item">
              <span className="feature-icon">✓</span>
              <span>24/7 Availability</span>
            </div>
            <div className="feature-item">
              <span className="feature-icon">✓</span>
              <span>Best Prices</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
