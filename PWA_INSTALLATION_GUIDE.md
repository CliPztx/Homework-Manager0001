# 📱 Homework Tracker - Progressive Web App (PWA)

Your homework tracker is now a **Progressive Web App** that can be installed on your phone as a native app!

## 🚀 How to Install on Your Phone

### Method 1: Using Local Server (Recommended)

1. **Start the PWA Server:**
   - Double-click `Start PWA Server.bat` on Windows
   - Or run `start-pwa-server.sh` on Mac/Linux

2. **Connect Your Phone:**
   - Make sure your phone is on the same WiFi network as your computer
   - Open your phone's browser (Chrome, Safari, etc.)
   - Go to the network URL shown in the server output (usually `http://your-computer-name.local:8080`)

3. **Install the App:**
   - **Android (Chrome):** Look for "Add to Home Screen" in the menu or an install banner
   - **iPhone (Safari):** Tap the share button → "Add to Home Screen"
   - **Samsung Internet:** Tap menu → "Add page to" → "Home screen"

### Method 2: Using Online Hosting

1. **Upload to a Web Host:**
   - Upload all files to any web hosting service (GitHub Pages, Netlify, Vercel, etc.)
   - Make sure HTTPS is enabled (required for PWA installation)

2. **Visit and Install:**
   - Go to your hosted URL on your phone
   - Follow the installation steps above

## ✨ PWA Features

When installed, your homework tracker will have:

- **🏠 Home Screen Icon:** Appears like a native app
- **📱 Standalone Mode:** Runs without browser UI
- **⚡ Offline Support:** Works even without internet
- **🔄 Auto Updates:** Updates automatically when you make changes
- **🎨 Native Feel:** Looks and feels like a real app

## 📋 What's Included

- `manifest.json` - App metadata and icons
- `sw.js` - Service worker for offline functionality
- Enhanced icons and splash screens
- Install prompts and banners
- Mobile-optimized interface

## 🔧 Customization

You can customize the PWA by editing:

- `manifest.json` - App name, colors, icons
- `sw.js` - Offline caching behavior
- Icons in the manifest for different sizes

## 🌐 Browser Support

- **Chrome/Edge:** Full PWA support
- **Firefox:** Basic PWA support
- **Safari:** Add to Home Screen support

## 📱 Installation Tips

- **Android:** Works best with Chrome or Samsung Internet
- **iPhone:** Use Safari for best compatibility
- **iPad:** Also works great as a productivity app

Your homework tracker is now ready to be used as a mobile app! 🎉
