import React, { useState } from 'react';
import './App.css';
import Header from './components/Header';
import Hero from './components/Hero';
import Services from './components/Services';
import BookingForm from './components/BookingForm';
import MedicineComparison from './components/MedicineComparison';
import Chatbot from './components/Chatbot';

function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [selectedService, setSelectedService] = useState(null);

  const handleServiceSelect = (serviceType) => {
    setSelectedService(serviceType);
    setActiveSection('booking');
  };

  return (
    <div className="App">
      <Header activeSection={activeSection} setActiveSection={setActiveSection} />
      
      <main>
        {activeSection === 'home' && (
          <>
            <Hero onBookNow={() => setActiveSection('services')} />
            <Services onServiceSelect={handleServiceSelect} />
          </>
        )}
        
        {activeSection === 'services' && (
          <Services onServiceSelect={handleServiceSelect} />
        )}
        
        {activeSection === 'booking' && (
          <BookingForm 
            selectedService={selectedService} 
            onBack={() => setActiveSection('services')} 
          />
        )}
        
        {activeSection === 'medicines' && (
          <MedicineComparison />
        )}
      </main>
      
      <Chatbot />
    </div>
  );
}

export default App;
