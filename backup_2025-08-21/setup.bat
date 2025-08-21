@echo off
echo ====================================
echo    Homework Tracker Setup
echo ====================================
echo.

REM Check if Node.js is installed
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ERROR: Node.js is not installed!
    echo.
    echo Please install Node.js from: https://nodejs.org/
    echo After installation, restart this script.
    echo.
    pause
    exit /b 1
)

echo Node.js found! Setting up Homework Tracker...
echo.

REM Install dependencies
echo Installing dependencies...
call npm install

if %errorlevel% neq 0 (
    echo.
    echo ERROR: Failed to install dependencies!
    echo Please check your internet connection and try again.
    echo.
    pause
    exit /b 1
)

echo.
echo ====================================
echo    Setup Complete!
echo ====================================
echo.
echo Your Homework Tracker is ready to use!
echo.
echo To start the app:
echo   1. Double-click "Start Homework Tracker.bat"
echo   OR
echo   2. Run "npm start" in this folder
echo.
echo Creating desktop shortcut...

REM Create a start script
echo @echo off > "Start Homework Tracker.bat"
echo cd /d "%~dp0" >> "Start Homework Tracker.bat"
echo npm start >> "Start Homework Tracker.bat"

REM Try to create desktop shortcut (Windows)
if exist "%USERPROFILE%\Desktop" (
    copy "Start Homework Tracker.bat" "%USERPROFILE%\Desktop\Start Homework Tracker.bat" >nul 2>&1
    if %errorlevel% equ 0 (
        echo Desktop shortcut created successfully!
    ) else (
        echo Could not create desktop shortcut automatically.
        echo You can manually copy "Start Homework Tracker.bat" to your desktop.
    )
)

echo.
echo ====================================
echo    Ready to Launch!
echo ====================================
echo.
set /p launch="Would you like to start the app now? (y/n): "
if /i "%launch%"=="y" (
    echo Starting Homework Tracker...
    start "" npm start
) else (
    echo You can start the app later using "Start Homework Tracker.bat"
)

echo.
pause
