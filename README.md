# 🏠 House Price Prediction

A complete machine learning project for predicting house prices using Linear Regression. This project includes a Flask backend API and a modern React frontend with a beautiful, responsive UI.

## 🚀 Features

- **Machine Learning Model**: Linear Regression using scikit-learn
- **RESTful API**: Flask backend with CORS support
- **Modern Frontend**: React with beautiful gradient UI
- **Real-time Prediction**: Instant price predictions
- **Model Training**: Retrain model functionality
- **Responsive Design**: Works on desktop and mobile
- **Sample Data**: Auto-generated realistic house data

## 📁 Project Structure

```
house-price-prediction/
├── backend/
│   ├── app.py              # Flask API server
│   └── requirements.txt    # Python dependencies
├── frontend/
│   ├── public/
│   │   ├── index.html
│   │   └── manifest.json
│   ├── src/
│   │   ├── App.js          # Main React component
│   │   ├── App.css         # Component styles
│   │   ├── index.js        # React entry point
│   │   └── index.css       # Global styles
│   └── package.json        # Node.js dependencies
├── README.md
└── .gitignore
```

## 🛠️ Installation & Setup

### Prerequisites

- Python 3.7+
- Node.js 14+
- npm or yarn

### Backend Setup

1. **Navigate to backend directory:**
   ```bash
   cd backend
   ```

2. **Create virtual environment:**
   ```bash
   python -m venv venv
   ```

3. **Activate virtual environment:**
   - Windows:
     ```bash
     venv\Scripts\activate
     ```
   - macOS/Linux:
     ```bash
     source venv/bin/activate
     ```

4. **Install dependencies:**
   ```bash
   pip install -r requirements.txt
   ```

5. **Run the Flask server:**
   ```bash
   python app.py
   ```

   The backend will be available at `http://localhost:5000`

### Frontend Setup

1. **Navigate to frontend directory:**
   ```bash
   cd frontend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the React development server:**
   ```bash
   npm start
   ```

   The frontend will be available at `http://localhost:3000`

## 🎯 Usage

1. **Start both servers** (backend and frontend)
2. **Open your browser** and go to `http://localhost:3000`
3. **Fill in the house details:**
   - Area (square feet)
   - Number of bedrooms
   - Number of bathrooms
   - House age
   - Garage spaces
   - Garden availability
4. **Click "Predict Price"** to get the estimated house price
5. **Use "Retrain Model"** to retrain the model with fresh data

## 🔧 API Endpoints

### Backend API (`http://localhost:5000`)

- **GET** `/api/health` - Check model status
- **POST** `/api/train` - Train the model
- **POST** `/api/predict` - Predict house price

#### Predict House Price

**Request:**
```json
POST /api/predict
{
  "area": 1500,
  "bedrooms": 3,
  "bathrooms": 2,
  "age": 10,
  "garage": 1,
  "garden": 1
}
```

**Response:**
```json
{
  "success": true,
  "predicted_price": 245000.50,
  "input_data": { ... }
}
```

## 🧠 Machine Learning Model

The project uses **Linear Regression** to predict house prices based on:

- **Area**: House area in square feet
- **Bedrooms**: Number of bedrooms
- **Bathrooms**: Number of bathrooms  
- **Age**: House age in years
- **Garage**: Number of garage spaces
- **Garden**: Garden availability (0/1)

### Model Features

- **Training Data**: 1000 synthetic house records
- **Algorithm**: Linear Regression (scikit-learn)
- **Evaluation**: MSE and R² score
- **Auto-training**: Model trains on startup
- **Persistence**: Model saved as `model.pkl`

## 🎨 Frontend Features

- **Modern UI**: Beautiful gradient design
- **Responsive**: Works on all devices
- **Real-time**: Instant predictions
- **Form Validation**: Input validation and error handling
- **Loading States**: Visual feedback during operations
- **Price Formatting**: Currency formatting for prices

## 🚀 Deployment

### GitHub Pages (Frontend Only)

1. **Build the React app:**
   ```bash
   cd frontend
   npm run build
   ```

2. **Deploy to GitHub Pages:**
   - Push to GitHub
   - Enable GitHub Pages in repository settings
   - Select source as `gh-pages` branch

### Heroku (Full Stack)

1. **Create Heroku app:**
   ```bash
   heroku create your-app-name
   ```

2. **Add Python buildpack:**
   ```bash
   heroku buildpacks:add heroku/python
   ```

3. **Deploy:**
   ```bash
   git push heroku main
   ```

## 📊 Model Performance

The model achieves good performance on synthetic data:
- **R² Score**: ~0.85-0.90
- **Mean Squared Error**: Low error rate
- **Feature Importance**: Area has highest impact

## 🔧 Customization

### Adding New Features

1. **Backend**: Add new features to `feature_columns` in `app.py`
2. **Frontend**: Add new form fields in `App.js`
3. **Model**: Retrain with new features

### Styling

- **Colors**: Modify gradients in `index.css`
- **Layout**: Adjust grid and spacing
- **Components**: Customize card and button styles

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

## 🆘 Troubleshooting

### Common Issues

1. **CORS Errors**: Ensure Flask-CORS is installed
2. **Model Not Loading**: Check if model.pkl exists
3. **Port Conflicts**: Change ports in app.py and package.json
4. **Dependencies**: Ensure all packages are installed

### Support

For issues and questions:
- Check the console for error messages
- Verify all dependencies are installed
- Ensure both servers are running
- Check API endpoints are accessible

---

**Happy Predicting! 🏠💰**
