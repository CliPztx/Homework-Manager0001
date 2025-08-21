@echo off
REM GitHub Pages Deployment Helper
REM This script helps you deploy your homework tracker to GitHub Pages

echo 🚀 GitHub Pages Deployment Helper
echo.
echo This will help you deploy your Homework Tracker to GitHub Pages
echo so you can update it from your laptop and have it auto-update on your phone!
echo.

echo 📋 Prerequisites:
echo    1. GitHub account (free at github.com)
echo    2. Git installed on your computer
echo    3. Your homework tracker files (already here!)
echo.

echo 🔧 What this script will do:
echo    1. Initialize a git repository
echo    2. Add all your files
echo    3. Create initial commit
echo    4. Help you connect to GitHub
echo.

set /p continue="Ready to proceed? (y/n): "
if /i "%continue%" neq "y" (
    echo Deployment cancelled.
    pause
    exit /b
)

echo.
echo 🔄 Initializing Git repository...
git init

echo.
echo 📁 Adding all files...
git add .

echo.
echo 📝 Creating initial commit...
git commit -m "Initial deployment of Homework Tracker PWA"

echo.
echo 🌐 Next Steps (Manual):
echo.
echo 1. Go to github.com and create a new repository
echo 2. Name it: homework-tracker
echo 3. Don't initialize with README (we already have files)
echo 4. Copy the repository URL (it will look like: https://github.com/yourusername/homework-tracker.git)
echo.

set /p repo_url="Paste your GitHub repository URL here: "

echo.
echo 🔗 Connecting to GitHub...
git remote add origin %repo_url%
git branch -M main

echo.
echo ⬆️ Pushing to GitHub...
git push -u origin main

echo.
echo ✅ Deployment Complete!
echo.
echo 📱 To enable GitHub Pages:
echo    1. Go to your repository on GitHub
echo    2. Click Settings tab
echo    3. Scroll to Pages section
echo    4. Set Source to "Deploy from a branch"
echo    5. Select "main" branch
echo    6. Click Save
echo.
echo Your app will be available at:
echo https://yourusername.github.io/homework-tracker
echo.
echo 🔄 To update in the future:
echo    1. Make changes to your files
echo    2. Run: git add .
echo    3. Run: git commit -m "Update description"
echo    4. Run: git push
echo    5. Your phone app will auto-update!
echo.

pause
