import React from 'react';
import './Header.css';

const Header = ({ activeSection, setActiveSection }) => {
  return (
    <header className="header">
      <div className="container">
        <div className="header-content">
          <div className="logo">
            <span className="logo-icon">🏥</span>
            <span className="logo-text">HealthCare</span>
          </div>
          
          <nav className="nav">
            <button 
              className={`nav-link ${activeSection === 'home' ? 'active' : ''}`}
              onClick={() => setActiveSection('home')}
            >
              Home
            </button>
            <button 
              className={`nav-link ${activeSection === 'services' ? 'active' : ''}`}
              onClick={() => setActiveSection('services')}
            >
              Services
            </button>
            <button 
              className={`nav-link ${activeSection === 'medicines' ? 'active' : ''}`}
              onClick={() => setActiveSection('medicines')}
            >
              Medicine Prices
            </button>
            <button 
              className={`nav-link ${activeSection === 'booking' ? 'active' : ''}`}
              onClick={() => setActiveSection('booking')}
            >
              Book Now
            </button>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;
