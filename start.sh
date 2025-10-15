#!/bin/bash

# Eventus Onboarding Prototype - Quick Start Script

echo "🚀 Eventus User Onboarding Prototype"
echo "======================================"
echo ""

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js from https://nodejs.org/"
    exit 1
fi

echo "✅ Node.js version: $(node --version)"
echo "✅ npm version: $(npm --version)"
echo ""

# Check if node_modules exists in all directories
if [ ! -d "node_modules" ] || [ ! -d "backend/node_modules" ] || [ ! -d "frontend/node_modules" ]; then
    echo "📦 Installing dependencies..."
    npm run install-all
    echo ""
fi

# Check if database exists, if not seed it
if [ ! -f "backend/eventus.db" ]; then
    echo "🗄️  Database not found. Seeding with mock data..."
    cd backend
    node mockData.js
    cd ..
    echo ""
fi

echo "🎨 Starting Fluent Design prototype..."
echo ""
echo "Frontend will be available at: http://localhost:5173"
echo "Backend API will be available at: http://localhost:3001"
echo ""
echo "Press Ctrl+C to stop the servers"
echo ""

npm run dev

