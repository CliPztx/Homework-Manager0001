@echo off
title Homework Tracker - Portable Edition
echo ====================================
echo    Homework Tracker - Portable
echo ====================================
echo.
echo Starting your Homework Tracker...
echo.
echo This will open in your default browser.
echo The app works completely offline!
echo.
echo Press Ctrl+C to stop the server when done.
echo.

REM Try to find Python (most Windows 10/11 have it)
python --version >nul 2>&1
if %errorlevel% equ 0 (
    echo Using Python HTTP server...
    echo.
    echo Your Homework Tracker will open at: http://localhost:8080
    echo.
    timeout /t 3 >nul
    start "" "http://localhost:8080"
    python -m http.server 8080
    goto :eof
)

REM Try PowerShell HTTP server as fallback
echo Python not found, using PowerShell server...
echo.
echo Your Homework Tracker will open at: http://localhost:8080
echo.
timeout /t 3 >nul
start "" "http://localhost:8080"
powershell -Command "& {Add-Type -AssemblyName System.Web; $listener = New-Object System.Net.HttpListener; $listener.Prefixes.Add('http://localhost:8080/'); $listener.Start(); Write-Host 'Server running at http://localhost:8080/'; Write-Host 'Press Ctrl+C to stop'; while ($listener.IsListening) { $context = $listener.GetContext(); $request = $context.Request; $response = $context.Response; $localPath = $request.Url.LocalPath; if ($localPath -eq '/') { $localPath = '/index.html' }; $filePath = Join-Path (Get-Location) $localPath.TrimStart('/'); if (Test-Path $filePath) { $content = [System.IO.File]::ReadAllBytes($filePath); $response.ContentLength64 = $content.Length; if ($filePath.EndsWith('.html')) { $response.ContentType = 'text/html' } elseif ($filePath.EndsWith('.css')) { $response.ContentType = 'text/css' } elseif ($filePath.EndsWith('.js')) { $response.ContentType = 'application/javascript' }; $response.OutputStream.Write($content, 0, $content.Length) } else { $response.StatusCode = 404; $notFound = [System.Text.Encoding]::UTF8.GetBytes('File not found'); $response.OutputStream.Write($notFound, 0, $notFound.Length) }; $response.Close() } }"
