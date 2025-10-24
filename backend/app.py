from flask import Flask, request, jsonify
from flask_cors import CORS
import pandas as pd
import numpy as np
from sklearn.linear_model import LinearRegression
from sklearn.model_selection import train_test_split
from sklearn.metrics import mean_squared_error, r2_score
import joblib
import os

app = Flask(__name__)
CORS(app)

# Global variables for the model
model = None
feature_columns = ['area', 'bedrooms', 'bathrooms', 'age', 'garage', 'garden']

def generate_sample_data():
    """Generate sample house data for training"""
    np.random.seed(42)
    n_samples = 1000
    
    data = {
        'area': np.random.normal(1500, 500, n_samples),
        'bedrooms': np.random.randint(1, 6, n_samples),
        'bathrooms': np.random.randint(1, 4, n_samples),
        'age': np.random.randint(0, 50, n_samples),
        'garage': np.random.randint(0, 3, n_samples),
        'garden': np.random.randint(0, 2, n_samples)
    }
    
    # Create price based on features with some noise
    price = (
        data['area'] * 100 +
        data['bedrooms'] * 20000 +
        data['bathrooms'] * 15000 +
        data['age'] * -500 +
        data['garage'] * 10000 +
        data['garden'] * 5000 +
        np.random.normal(0, 20000, n_samples)
    )
    
    data['price'] = np.maximum(price, 50000)  # Minimum price of $50k
    
    return pd.DataFrame(data)

def train_model():
    """Train the linear regression model"""
    global model
    
    # Generate sample data
    df = generate_sample_data()
    
    # Prepare features and target
    X = df[feature_columns]
    y = df['price']
    
    # Split the data
    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)
    
    # Train the model
    model = LinearRegression()
    model.fit(X_train, y_train)
    
    # Evaluate the model
    y_pred = model.predict(X_test)
    mse = mean_squared_error(y_test, y_pred)
    r2 = r2_score(y_test, y_pred)
    
    print(f"Model trained successfully!")
    print(f"Mean Squared Error: {mse:.2f}")
    print(f"R² Score: {r2:.2f}")
    
    # Save the model
    joblib.dump(model, 'model.pkl')
    
    return {
        'mse': mse,
        'r2': r2,
        'feature_importance': dict(zip(feature_columns, model.coef_))
    }

@app.route('/api/train', methods=['POST'])
def train():
    """Train the model endpoint"""
    try:
        result = train_model()
        return jsonify({
            'success': True,
            'message': 'Model trained successfully',
            'metrics': result
        })
    except Exception as e:
        return jsonify({
            'success': False,
            'message': f'Error training model: {str(e)}'
        }), 500

@app.route('/api/predict', methods=['POST'])
def predict():
    """Predict house price endpoint"""
    try:
        if model is None:
            return jsonify({
                'success': False,
                'message': 'Model not trained yet. Please train the model first.'
            }), 400
        
        data = request.get_json()
        
        # Validate input data
        required_fields = feature_columns
        for field in required_fields:
            if field not in data:
                return jsonify({
                    'success': False,
                    'message': f'Missing required field: {field}'
                }), 400
        
        # Prepare input data
        input_data = np.array([[data[field] for field in feature_columns]])
        
        # Make prediction
        prediction = model.predict(input_data)[0]
        
        return jsonify({
            'success': True,
            'predicted_price': round(prediction, 2),
            'input_data': data
        })
        
    except Exception as e:
        return jsonify({
            'success': False,
            'message': f'Error making prediction: {str(e)}'
        }), 500

@app.route('/api/health', methods=['GET'])
def health():
    """Health check endpoint"""
    return jsonify({
        'status': 'healthy',
        'model_loaded': model is not None
    })

if __name__ == '__main__':
    # Train model on startup
    print("Training model...")
    train_model()
    print("Starting Flask server...")
    app.run(debug=True, host='0.0.0.0', port=5000)
