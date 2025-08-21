#!/bin/bash
# Simple Python HTTP Server for PWA hosting
# This script starts a local server to serve your PWA

PORT=8080

echo "🚀 Starting Homework Tracker PWA Server..."
echo "📱 Your app will be available at:"
echo "   Local:    http://localhost:$PORT"
echo "   Network:  http://$(hostname -I | awk '{print $1}'):$PORT"
echo ""
echo "📋 To install on your phone:"
echo "   1. Connect your phone to the same WiFi network"
echo "   2. Open your phone's browser"
echo "   3. Go to the Network URL shown above"
echo "   4. Look for 'Add to Home Screen' or install prompt"
echo ""
echo "🛑 Press Ctrl+C to stop the server"
echo ""

# Check if Python 3 is available
if command -v python3 &> /dev/null; then
    python3 -m http.server $PORT
elif command -v python &> /dev/null; then
    python -m SimpleHTTPServer $PORT
else
    echo "❌ Python not found! Please install Python to run this server."
    echo "   You can also use any other web server to serve these files."
    exit 1
fi
