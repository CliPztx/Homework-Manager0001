@echo off
REM Simple Python HTTP Server for PWA hosting (Windows)
REM This script starts a local server to serve your PWA

set PORT=8080

echo 🚀 Starting Homework Tracker PWA Server...
echo 📱 Your app will be available at:
echo    Local:    http://localhost:%PORT%
echo    Network:  http://%COMPUTERNAME%.local:%PORT%
echo.
echo 📋 To install on your phone:
echo    1. Connect your phone to the same WiFi network
echo    2. Open your phone's browser
echo    3. Go to the Network URL shown above
echo    4. Look for 'Add to Home Screen' or install prompt
echo.
echo 🛑 Press Ctrl+C to stop the server
echo.

REM Check if Python 3 is available
python --version >nul 2>&1
if %errorlevel% == 0 (
    echo Starting Python HTTP server...
    python -m http.server %PORT%
) else (
    echo ❌ Python not found! Please install Python to run this server.
    echo    You can also use any other web server to serve these files.
    pause
)
