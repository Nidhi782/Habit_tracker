import React from 'react';
import './Services.css';

const Services = ({ onServiceSelect }) => {
  const services = [
    {
      id: 'nurse',
      title: 'Nurses',
      icon: '👩‍⚕️',
      description: 'Professional nursing care for medical needs, injections, wound dressing, and health monitoring.',
      features: [
        'Medical care & monitoring',
        'Injections & IV administration',
        'Wound dressing',
        'Post-operative care'
      ],
      priceRange: '₹300 - ₹800/hour',
      color: '#ef4444'
    },
    {
      id: 'caretaker',
      title: 'Caretakers',
      icon: '👴',
      description: 'Compassionate caretakers for elderly care, patient assistance, and daily living support.',
      features: [
        'Elderly care & companionship',
        'Daily living assistance',
        'Mobility support',
        'Meal preparation'
      ],
      priceRange: '₹200 - ₹500/hour',
      color: '#10b981'
    },
    {
      id: 'compounder',
      title: 'Compounders',
      icon: '💊',
      description: 'Expert compounders for medication management, prescription assistance, and pharmacy support.',
      features: [
        'Medication management',
        'Prescription assistance',
        'Medicine organization',
        'Dosage guidance'
      ],
      priceRange: '₹150 - ₹400/hour',
      color: '#3b82f6'
    }
  ];

  return (
    <section className="services section">
      <div className="container">
        <h2 className="section-title">Our Services</h2>
        <p className="section-subtitle">
          Choose from our range of professional healthcare services
        </p>
        
        <div className="services-grid">
          {services.map((service) => (
            <div key={service.id} className="service-card card">
              <div className="service-icon" style={{ color: service.color }}>
                {service.icon}
              </div>
              <h3 className="service-title">{service.title}</h3>
              <p className="service-description">{service.description}</p>
              
              <ul className="service-features">
                {service.features.map((feature, index) => (
                  <li key={index}>
                    <span className="check-icon">✓</span>
                    {feature}
                  </li>
                ))}
              </ul>
              
              <div className="service-footer">
                <div className="service-price">{service.priceRange}</div>
                <button 
                  className="btn btn-primary"
                  onClick={() => onServiceSelect(service.id)}
                >
                  Book Now
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
