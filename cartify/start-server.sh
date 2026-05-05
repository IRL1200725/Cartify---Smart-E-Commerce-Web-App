#!/bin/bash
echo "================================================"
echo "  Cartify Backend Server — Setup & Start"
echo "================================================"
echo ""

cd "$(dirname "$0")/server"

# Copy .env.example to .env if it doesn't exist
if [ ! -f ".env" ]; then
    cp ".env.example" ".env"
    echo "Created server/.env from .env.example"
    echo ""
    echo "IMPORTANT: Open server/.env and fill in your email credentials"
    echo "before the forgot-password feature will work."
    echo ""
    read -p "Press Enter to continue..."
fi

# Install dependencies if needed
if [ ! -d "node_modules" ]; then
    echo "Installing dependencies..."
    npm install
    echo ""
fi

echo "Starting Cartify server on http://localhost:3001"
echo ""
node index.js
