@echo off
echo Setting up House Price Prediction Project...

echo.
echo Installing Backend Dependencies...
cd backend
pip install -r requirements.txt
cd ..

echo.
echo Installing Frontend Dependencies...
cd frontend
npm install
cd ..

echo.
echo Setup Complete!
echo.
echo To run the project:
echo 1. Run 'run_backend.bat' in one terminal
echo 2. Run 'run_frontend.bat' in another terminal
echo 3. Open http://localhost:3000 in your browser
echo.
pause
