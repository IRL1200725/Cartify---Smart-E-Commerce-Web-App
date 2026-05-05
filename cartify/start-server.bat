@echo off
echo ================================================
echo  Cartify Backend Server — Setup ^& Start
echo ================================================
echo.

cd /d "%~dp0server"

REM Copy .env.example to .env if .env doesn't exist yet
if not exist ".env" (
    copy ".env.example" ".env"
    echo Created server\.env from .env.example
    echo.
    echo IMPORTANT: Open server\.env and fill in your email credentials
    echo before the forgot-password feature will work.
    echo.
    pause
)

REM Install dependencies if node_modules doesn't exist
if not exist "node_modules" (
    echo Installing dependencies...
    npm install
    echo.
)

echo Starting Cartify server on http://localhost:3001
echo.
node index.js
pause
