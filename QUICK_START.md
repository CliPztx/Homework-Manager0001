# 🚀 Quick Start Guide - Homework Tracker Desktop App

## What You're Getting
Your homework tracker is now a **full desktop application** that you can:
- ✅ Search for in Windows Start Menu
- ✅ Pin to taskbar
- ✅ Launch with keyboard shortcuts
- ✅ Use offline (no internet required)
- ✅ Access from anywhere on your computer

## 📦 Installation Options

### Option 1: Quick Setup (EASIEST)
1. **Right-click** on `setup.bat` 
2. Select **"Run as administrator"**
3. Follow the prompts
4. The app will be ready to use!

### Option 2: Manual Setup
1. **Install Node.js** from https://nodejs.org/ (if not already installed)
2. **Open PowerShell** in this folder (Shift + Right-click → "Open PowerShell here")
3. **Run**: `npm install`
4. **Run**: `npm start`

### Option 3: Build Full Installer
1. Complete Option 2 first
2. **Run**: `npm run dist`
3. Find installer in `dist` folder
4. **Install** like any other Windows program

## 🎯 After Installation

### Starting the App
- **Double-click**: `Start Homework Tracker.bat` (created after setup)
- **Or use**: Windows key → type "Homework Tracker"
- **Or run**: `npm start` in PowerShell

### Making it Searchable
After running setup, you can:
1. **Pin to Start Menu**: Right-click app → "Pin to Start"
2. **Pin to Taskbar**: Right-click app → "Pin to taskbar"  
3. **Desktop Shortcut**: Already created during setup
4. **Add to PATH**: For command-line access

## 🎨 App Features

### 🖥️ Desktop Features
- **Native window** with minimize/maximize/close
- **System integration** (appears in Alt+Tab)
- **Menu bar** with File, Edit, View, Tasks, Help
- **Keyboard shortcuts** (Ctrl+N for new task, etc.)
- **Offline operation** (no internet needed)

### 📚 Homework Features  
- **Subject organization** with color coding
- **Priority levels** (High, Medium, Low)
- **Due date tracking** with overdue alerts
- **Progress monitoring** (Pending → In Progress → Completed)
- **Search and filter** functionality
- **Bulk operations** (clear completed, clear all)
- **Dark/Light themes** with automatic saving

## ⌨️ Keyboard Shortcuts
- **Ctrl+N** - New task
- **Ctrl+Shift+S** - Add subject
- **Ctrl+F** - Search tasks
- **Ctrl+D** - Toggle dark mode
- **Ctrl+Q** - Quit app
- **F11** - Fullscreen
- **F12** - Developer tools

## 🔧 Troubleshooting

### "Node.js not found"
- Download from: https://nodejs.org/
- Restart computer after installation
- Run setup again

### "npm not recognized"
- Node.js installation may have failed
- Add Node.js to PATH manually
- Or reinstall Node.js

### App won't start
- Try running as administrator
- Check Windows Defender/antivirus
- Make sure all files are in same folder

### Data not saving
- App stores data locally in browser storage
- Check folder permissions
- Try running as administrator

## 📁 File Structure
```
Homework Manager/
├── 🎯 setup.bat              # Quick installer
├── ▶️ Start Homework Tracker.bat  # App launcher
├── 📄 index.html             # App interface
├── ⚙️ script.js              # App functionality  
├── 🎨 styles.css             # Themes and styling
├── 🖥️ main.js               # Desktop app logic
├── 📦 package.json          # App configuration
├── 📖 README.md             # Documentation
├── 🗂️ assets/               # Icons and resources
└── 💾 backup/               # Original files backup
```

## 🎉 Success Indicators

You'll know it worked when:
- ✅ You can find "Homework Tracker" in Start Menu search
- ✅ The app opens in its own window (not browser)
- ✅ You see a menu bar with File, Edit, View, etc.
- ✅ Your data saves automatically between sessions
- ✅ You can minimize/maximize like any desktop app

## 🆘 Need Help?

1. **Check README.md** for detailed documentation
2. **Look in backup folder** if you need original files
3. **Open Developer Tools** (F12) to see any error messages
4. **Try restarting** the app or computer
5. **Run setup again** if something went wrong

---

**🎓 You now have a professional homework tracking desktop application! 
Ready to organize your academic life like a pro!** 📚✨
