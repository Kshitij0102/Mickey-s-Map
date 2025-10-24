import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css';

function App() {
  const [formData, setFormData] = useState({
    area: '',
    bedrooms: '',
    bathrooms: '',
    age: '',
    garage: '',
    garden: ''
  });
  
  const [prediction, setPrediction] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [modelStatus, setModelStatus] = useState(null);

  useEffect(() => {
    checkModelStatus();
  }, []);

  const checkModelStatus = async () => {
    try {
      const response = await axios.get('/api/health');
      setModelStatus(response.data);
    } catch (err) {
      console.error('Error checking model status:', err);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');
    setPrediction(null);

    try {
      // Validate form data
      const requiredFields = ['area', 'bedrooms', 'bathrooms', 'age', 'garage', 'garden'];
      for (const field of requiredFields) {
        if (!formData[field] || formData[field] === '') {
          throw new Error(`Please fill in the ${field} field`);
        }
      }

      const response = await axios.post('/api/predict', formData);
      
      if (response.data.success) {
        setPrediction(response.data.predicted_price);
        setSuccess('Prediction completed successfully!');
      } else {
        throw new Error(response.data.message);
      }
    } catch (err) {
      setError(err.response?.data?.message || err.message || 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  const handleTrainModel = async () => {
    setLoading(true);
    setError('');
    setSuccess('');

    try {
      const response = await axios.post('/api/train');
      
      if (response.data.success) {
        setSuccess('Model trained successfully!');
        setModelStatus({ ...modelStatus, model_loaded: true });
      } else {
        throw new Error(response.data.message);
      }
    } catch (err) {
      setError(err.response?.data?.message || err.message || 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(price);
  };

  return (
    <div className="App">
      <div className="container">
        <header className="header">
          <h1>🏠 House Price Prediction</h1>
          <p>Predict house prices using Linear Regression Machine Learning</p>
        </header>

        <div className="grid">
          <div className="card">
            <h2 style={{ marginBottom: '1.5rem', color: '#374151' }}>House Details</h2>
            
            {error && <div className="error-message">{error}</div>}
            {success && <div className="success-message">{success}</div>}

            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="area">Area (sq ft)</label>
                <input
                  type="number"
                  id="area"
                  name="area"
                  value={formData.area}
                  onChange={handleInputChange}
                  placeholder="e.g., 1500"
                  min="100"
                  max="10000"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="bedrooms">Number of Bedrooms</label>
                <select
                  id="bedrooms"
                  name="bedrooms"
                  value={formData.bedrooms}
                  onChange={handleInputChange}
                  required
                >
                  <option value="">Select bedrooms</option>
                  <option value="1">1</option>
                  <option value="2">2</option>
                  <option value="3">3</option>
                  <option value="4">4</option>
                  <option value="5">5+</option>
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="bathrooms">Number of Bathrooms</label>
                <select
                  id="bathrooms"
                  name="bathrooms"
                  value={formData.bathrooms}
                  onChange={handleInputChange}
                  required
                >
                  <option value="">Select bathrooms</option>
                  <option value="1">1</option>
                  <option value="2">2</option>
                  <option value="3">3</option>
                  <option value="4">4+</option>
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="age">House Age (years)</label>
                <input
                  type="number"
                  id="age"
                  name="age"
                  value={formData.age}
                  onChange={handleInputChange}
                  placeholder="e.g., 10"
                  min="0"
                  max="100"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="garage">Garage Spaces</label>
                <select
                  id="garage"
                  name="garage"
                  value={formData.garage}
                  onChange={handleInputChange}
                  required
                >
                  <option value="">Select garage spaces</option>
                  <option value="0">0</option>
                  <option value="1">1</option>
                  <option value="2">2</option>
                  <option value="3">3+</option>
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="garden">Garden</label>
                <select
                  id="garden"
                  name="garden"
                  value={formData.garden}
                  onChange={handleInputChange}
                  required
                >
                  <option value="">Select garden</option>
                  <option value="0">No Garden</option>
                  <option value="1">Has Garden</option>
                </select>
              </div>

              <button 
                type="submit" 
                className="btn"
                disabled={loading}
                style={{ width: '100%', marginTop: '1rem' }}
              >
                {loading ? <span className="loading"></span> : 'Predict Price'}
              </button>
            </form>

            <button 
              onClick={handleTrainModel}
              className="btn btn-secondary"
              disabled={loading}
              style={{ width: '100%', marginTop: '1rem' }}
            >
              {loading ? <span className="loading"></span> : 'Retrain Model'}
            </button>
          </div>

          {prediction && (
            <div className="card">
              <div className="result-card">
                <h2 style={{ marginBottom: '1rem' }}>Predicted House Price</h2>
                <div className="result-price">{formatPrice(prediction)}</div>
                <p style={{ opacity: 0.9, fontSize: '1.1rem' }}>
                  Based on your house specifications
                </p>
              </div>
            </div>
          )}

          {modelStatus && (
            <div className="card">
              <h2 style={{ marginBottom: '1rem', color: '#374151' }}>Model Status</h2>
              <div style={{ 
                padding: '1rem', 
                background: modelStatus.model_loaded ? '#d1fae5' : '#fef3c7',
                borderRadius: '10px',
                border: `2px solid ${modelStatus.model_loaded ? '#10b981' : '#f59e0b'}`
              }}>
                <p style={{ 
                  color: modelStatus.model_loaded ? '#065f46' : '#92400e',
                  fontWeight: '600',
                  margin: 0
                }}>
                  {modelStatus.model_loaded ? '✅ Model Ready' : '⚠️ Model Not Loaded'}
                </p>
                <p style={{ 
                  color: modelStatus.model_loaded ? '#065f46' : '#92400e',
                  margin: '0.5rem 0 0 0',
                  fontSize: '0.9rem'
                }}>
                  {modelStatus.model_loaded 
                    ? 'You can make predictions now!' 
                    : 'Click "Retrain Model" to load the model'
                  }
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
