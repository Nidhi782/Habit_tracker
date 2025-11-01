import React, { useState } from 'react';
import axios from 'axios';
import './MedicineComparison.css';

const MedicineComparison = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [selectedMedicine, setSelectedMedicine] = useState(null);
  const [priceComparison, setPriceComparison] = useState(null);
  const [loading, setLoading] = useState(false);

  const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000';

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;

    try {
      setLoading(true);
      const response = await axios.get(`${API_URL}/api/medicines/search`, {
        params: { query: searchQuery }
      });
      setSearchResults(response.data.data);
      setPriceComparison(null);
      setSelectedMedicine(null);
    } catch (error) {
      console.error('Error searching medicines:', error);
      alert('Failed to search medicines. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleMedicineSelect = async (medicine) => {
    setSelectedMedicine(medicine);
    
    try {
      setLoading(true);
      const response = await axios.get(`${API_URL}/api/medicines/compare/${medicine._id}`);
      setPriceComparison(response.data.data);
    } catch (error) {
      console.error('Error comparing prices:', error);
      alert('Failed to compare prices. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="medicine-comparison section">
      <div className="container">
        <h2 className="section-title">Medicine Price Comparison</h2>
        <p className="section-subtitle">
          Find the best prices for your medicines across multiple pharmacies
        </p>

        <div className="search-section">
          <form onSubmit={handleSearch} className="search-form">
            <input
              type="text"
              placeholder="Search for medicine (e.g., Paracetamol, Aspirin)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="search-input"
            />
            <button type="submit" className="btn btn-primary">
              Search
            </button>
          </form>
        </div>

        {loading && (
          <div className="loading-state">
            <div className="spinner"></div>
            <p>Loading...</p>
          </div>
        )}

        {!loading && searchResults.length > 0 && !priceComparison && (
          <div className="search-results">
            <h3>Search Results ({searchResults.length})</h3>
            <div className="medicine-list">
              {searchResults.map((medicine) => (
                <div
                  key={medicine._id}
                  className="medicine-card card"
                  onClick={() => handleMedicineSelect(medicine)}
                >
                  <div className="medicine-header">
                    <h4>{medicine.name}</h4>
                    {medicine.prescriptionRequired && (
                      <span className="badge badge-warning">Rx Required</span>
                    )}
                  </div>
                  <p className="medicine-generic">{medicine.genericName}</p>
                  <div className="medicine-details">
                    <span className="detail-item">
                      <strong>Manufacturer:</strong> {medicine.manufacturer}
                    </span>
                    <span className="detail-item">
                      <strong>Form:</strong> {medicine.dosageForm}
                    </span>
                    {medicine.strength && (
                      <span className="detail-item">
                        <strong>Strength:</strong> {medicine.strength}
                      </span>
                    )}
                  </div>
                  <button className="btn btn-secondary btn-sm">
                    Compare Prices
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {priceComparison && (
          <div className="price-comparison">
            <button 
              className="btn btn-secondary"
              onClick={() => {
                setPriceComparison(null);
                setSelectedMedicine(null);
              }}
            >
              ← Back to Results
            </button>

            <div className="comparison-header">
              <div className="medicine-info-card card">
                <h3>{priceComparison.medicine.name}</h3>
                <p className="generic-name">{priceComparison.medicine.genericName}</p>
                <div className="medicine-meta">
                  <span>{priceComparison.medicine.manufacturer}</span>
                  <span>•</span>
                  <span>{priceComparison.medicine.dosageForm}</span>
                  {priceComparison.medicine.strength && (
                    <>
                      <span>•</span>
                      <span>{priceComparison.medicine.strength}</span>
                    </>
                  )}
                </div>
              </div>

              <div className="price-analysis card">
                <h4>Price Analysis</h4>
                <div className="analysis-grid">
                  <div className="analysis-item">
                    <span className="analysis-label">Cheapest Price</span>
                    <span className="analysis-value price-best">
                      ₹{priceComparison.analysis.cheapestPrice}
                    </span>
                  </div>
                  <div className="analysis-item">
                    <span className="analysis-label">Average Price</span>
                    <span className="analysis-value">
                      ₹{priceComparison.analysis.averagePrice}
                    </span>
                  </div>
                  <div className="analysis-item">
                    <span className="analysis-label">Max Savings</span>
                    <span className="analysis-value price-savings">
                      ₹{priceComparison.analysis.maxSavings}
                    </span>
                  </div>
                  <div className="analysis-item">
                    <span className="analysis-label">Pharmacies</span>
                    <span className="analysis-value">
                      {priceComparison.analysis.totalPharmacies}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="prices-list">
              <h4>Available at {priceComparison.prices.length} Pharmacies</h4>
              <div className="pharmacy-cards">
                {priceComparison.prices.map((price, index) => (
                  <div key={index} className={`pharmacy-card card ${index === 0 ? 'best-price' : ''}`}>
                    {index === 0 && (
                      <div className="best-badge">
                        🏆 Best Price
                      </div>
                    )}
                    <h5>{price.pharmacy}</h5>
                    <div className="price-details">
                      {price.discount > 0 && (
                        <div className="original-price">
                          ₹{price.price}
                        </div>
                      )}
                      <div className="final-price">
                        ₹{price.finalPrice}
                      </div>
                      {price.discount > 0 && (
                        <div className="discount-badge">
                          {price.discount}% OFF
                        </div>
                      )}
                    </div>
                    <div className="stock-status">
                      {price.inStock ? (
                        <span className="badge badge-success">In Stock</span>
                      ) : (
                        <span className="badge badge-warning">Out of Stock</span>
                      )}
                    </div>
                    {index === 0 && (
                      <button className="btn btn-success btn-block">
                        Buy Now
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {!loading && searchResults.length === 0 && searchQuery && (
          <div className="no-results">
            <p>No medicines found for "{searchQuery}"</p>
            <p className="help-text">Try searching with a different name or generic name</p>
          </div>
        )}
      </div>
    </section>
  );
};

export default MedicineComparison;
