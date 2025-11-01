import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './BookingForm.css';

const BookingForm = ({ selectedService, onBack }) => {
  const [providers, setProviders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedProvider, setSelectedProvider] = useState(null);
  const [formData, setFormData] = useState({
    bookingDate: '',
    startTime: '',
    duration: 2,
    patientName: '',
    patientAge: '',
    patientCondition: '',
    address: '',
    city: '',
    phone: '',
    notes: ''
  });

  const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000';

  useEffect(() => {
    fetchProviders();
  }, [selectedService]);

  const fetchProviders = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`${API_URL}/api/providers`, {
        params: { type: selectedService, availability: true }
      });
      setProviders(response.data.data);
    } catch (error) {
      console.error('Error fetching providers:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!selectedProvider) {
      alert('Please select a service provider');
      return;
    }

    try {
      const bookingData = {
        serviceProvider: selectedProvider._id,
        serviceType: selectedService,
        bookingDate: formData.bookingDate,
        startTime: formData.startTime,
        endTime: calculateEndTime(formData.startTime, formData.duration),
        duration: formData.duration,
        patientDetails: {
          name: formData.patientName,
          age: formData.patientAge,
          condition: formData.patientCondition
        },
        address: {
          street: formData.address,
          city: formData.city
        },
        notes: formData.notes
      };

      const response = await axios.post(`${API_URL}/api/bookings`, bookingData);
      
      if (response.data.success) {
        alert('Booking created successfully!');
        onBack();
      }
    } catch (error) {
      console.error('Error creating booking:', error);
      alert('Failed to create booking. Please try again.');
    }
  };

  const calculateEndTime = (startTime, duration) => {
    const [hours, minutes] = startTime.split(':').map(Number);
    const endHours = hours + duration;
    return `${endHours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}`;
  };

  const calculateTotalCost = () => {
    if (!selectedProvider) return 0;
    return selectedProvider.hourlyRate * formData.duration;
  };

  return (
    <section className="booking-form section">
      <div className="container">
        <button className="btn btn-secondary" onClick={onBack}>
          ← Back to Services
        </button>
        
        <h2 className="section-title">Book {selectedService}</h2>
        
        <div className="booking-content">
          <div className="providers-section">
            <h3>Select a Professional</h3>
            {loading ? (
              <div className="loading">Loading professionals...</div>
            ) : providers.length === 0 ? (
              <div className="no-providers">No professionals available at the moment.</div>
            ) : (
              <div className="providers-list">
                {providers.map((provider) => (
                  <div
                    key={provider._id}
                    className={`provider-card ${selectedProvider?._id === provider._id ? 'selected' : ''}`}
                    onClick={() => setSelectedProvider(provider)}
                  >
                    <div className="provider-header">
                      <div className="provider-avatar">
                        {provider.name.charAt(0)}
                      </div>
                      <div className="provider-info">
                        <h4>{provider.name}</h4>
                        <p className="provider-qualification">{provider.qualification}</p>
                      </div>
                    </div>
                    
                    <div className="provider-details">
                      <div className="provider-stat">
                        <span className="stat-label">Experience:</span>
                        <span className="stat-value">{provider.experience} years</span>
                      </div>
                      <div className="provider-stat">
                        <span className="stat-label">Rating:</span>
                        <span className="stat-value">⭐ {provider.rating.toFixed(1)}</span>
                      </div>
                      <div className="provider-stat">
                        <span className="stat-label">Rate:</span>
                        <span className="stat-value">₹{provider.hourlyRate}/hour</span>
                      </div>
                    </div>
                    
                    {provider.specialization && provider.specialization.length > 0 && (
                      <div className="provider-specialization">
                        {provider.specialization.map((spec, idx) => (
                          <span key={idx} className="badge badge-info">{spec}</span>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
          
          <div className="form-section">
            <h3>Booking Details</h3>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Booking Date *</label>
                <input
                  type="date"
                  name="bookingDate"
                  value={formData.bookingDate}
                  onChange={handleInputChange}
                  min={new Date().toISOString().split('T')[0]}
                  required
                />
              </div>
              
              <div className="form-row">
                <div className="form-group">
                  <label>Start Time *</label>
                  <input
                    type="time"
                    name="startTime"
                    value={formData.startTime}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                
                <div className="form-group">
                  <label>Duration (hours) *</label>
                  <select
                    name="duration"
                    value={formData.duration}
                    onChange={handleInputChange}
                    required
                  >
                    {[1, 2, 3, 4, 5, 6, 8, 12, 24].map(hours => (
                      <option key={hours} value={hours}>{hours} hour{hours > 1 ? 's' : ''}</option>
                    ))}
                  </select>
                </div>
              </div>
              
              <div className="form-group">
                <label>Patient Name *</label>
                <input
                  type="text"
                  name="patientName"
                  value={formData.patientName}
                  onChange={handleInputChange}
                  required
                />
              </div>
              
              <div className="form-group">
                <label>Patient Age *</label>
                <input
                  type="number"
                  name="patientAge"
                  value={formData.patientAge}
                  onChange={handleInputChange}
                  min="0"
                  max="150"
                  required
                />
              </div>
              
              <div className="form-group">
                <label>Medical Condition *</label>
                <textarea
                  name="patientCondition"
                  value={formData.patientCondition}
                  onChange={handleInputChange}
                  rows="3"
                  required
                />
              </div>
              
              <div className="form-group">
                <label>Address *</label>
                <input
                  type="text"
                  name="address"
                  value={formData.address}
                  onChange={handleInputChange}
                  required
                />
              </div>
              
              <div className="form-group">
                <label>City *</label>
                <input
                  type="text"
                  name="city"
                  value={formData.city}
                  onChange={handleInputChange}
                  required
                />
              </div>
              
              <div className="form-group">
                <label>Phone Number *</label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  required
                />
              </div>
              
              <div className="form-group">
                <label>Additional Notes</label>
                <textarea
                  name="notes"
                  value={formData.notes}
                  onChange={handleInputChange}
                  rows="3"
                  placeholder="Any special requirements or instructions..."
                />
              </div>
              
              {selectedProvider && (
                <div className="booking-summary">
                  <h4>Booking Summary</h4>
                  <div className="summary-item">
                    <span>Professional:</span>
                    <span>{selectedProvider.name}</span>
                  </div>
                  <div className="summary-item">
                    <span>Duration:</span>
                    <span>{formData.duration} hour{formData.duration > 1 ? 's' : ''}</span>
                  </div>
                  <div className="summary-item">
                    <span>Rate:</span>
                    <span>₹{selectedProvider.hourlyRate}/hour</span>
                  </div>
                  <div className="summary-item total">
                    <span>Total Cost:</span>
                    <span>₹{calculateTotalCost()}</span>
                  </div>
                </div>
              )}
              
              <button type="submit" className="btn btn-primary btn-block" disabled={!selectedProvider}>
                Confirm Booking
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BookingForm;
