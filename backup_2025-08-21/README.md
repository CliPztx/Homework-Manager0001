# Homework Tracker Desktop App

An interactive desktop application to manage your homework and assignments with a beautiful glassmorphism interface.

## Features

- 📚 **Subject Organization** - Organize assignments by subject/class
- 🎯 **Priority Levels** - Set High, Medium, or Low priority for tasks
- 📅 **Due Date Tracking** - Keep track of assignment due dates
- 📊 **Progress Monitoring** - Track task status (Pending → In Progress → Completed)
- 🌙 **Dark/Light Mode** - Toggle between themes for comfort
- 💾 **Local Storage** - All data saved locally on your computer
- 🔍 **Search & Filter** - Find tasks quickly with search and filters
- 🗑️ **Bulk Operations** - Clear completed tasks or all tasks at once

## Installation

### Method 1: Quick Setup (Recommended)
1. Open PowerShell as Administrator
2. Navigate to the app folder:
   ```
   cd "C:\Users\tyler\OneDrive\Desktop\Homework Manager"
   ```
3. Run the setup script:
   ```
   .\setup.bat
   ```

### Method 2: Manual Installation
1. Install Node.js from https://nodejs.org/
2. Open PowerShell in the app directory
3. Install dependencies:
   ```
   npm install
   ```
4. Start the app:
   ```
   npm start
   ```

### Method 3: Build Installer
1. Follow Method 2 first
2. Build the installer:
   ```
   npm run dist
   ```
3. Find the installer in the `dist` folder

## Usage

### Keyboard Shortcuts
- **Ctrl+N** - Focus on new task input
- **Ctrl+Shift+S** - Focus on add subject input
- **Ctrl+F** - Focus on search
- **Ctrl+D** - Toggle dark/light mode
- **Ctrl+Q** - Quit application
- **F11** - Toggle fullscreen
- **F12** - Open developer tools

### Getting Started
1. **Add Subjects** - Start by adding your classes/subjects
2. **Add Tasks** - Use Quick Add or add assignments under specific subjects
3. **Set Priorities** - Choose High, Medium, or Low priority
4. **Track Progress** - Update status as you work on assignments
5. **Stay Organized** - Use search and filters to find tasks quickly

## Technical Details

- **Built with**: Electron, HTML5, CSS3, JavaScript
- **Storage**: Local browser storage (data stays on your computer)
- **Platform**: Windows, macOS, Linux compatible
- **Requirements**: Node.js (for development/building)

## File Structure
```
Homework Manager/
├── index.html          # Main app interface
├── script.js           # Application logic
├── styles.css          # Styling and themes
├── main.js             # Electron main process
├── package.json        # App configuration
├── setup.bat           # Quick setup script
├── assets/             # App icons and resources
└── backup/             # Backup of original files
```

## Troubleshooting

### App won't start
- Make sure Node.js is installed
- Run `npm install` in the app directory
- Try `npm start` from PowerShell

### Data not saving
- Check that the app has write permissions
- Data is stored in browser local storage

### Theme not switching
- Try refreshing the app (Ctrl+R)
- Check if JavaScript is enabled

## Support

If you encounter any issues:
1. Try restarting the app
2. Check the console (F12) for error messages
3. Make sure all files are in the correct locations
4. Verify Node.js is properly installed

## Version History

**v1.0.0** - Initial Release
- Complete homework tracking system
- Dark/light mode support
- Local data storage
- Desktop app functionality
