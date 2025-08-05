#!/bin/bash

echo "🚀 Starting Pawnics Development Environment..."

# Check if node_modules exist
if [ ! -d "backend/node_modules" ]; then
    echo "📦 Installing backend dependencies..."
    cd backend && npm install && cd ..
fi

if [ ! -d "frontend/node_modules" ]; then
    echo "📦 Installing frontend dependencies..."
    cd frontend && npm install && cd ..
fi

# Build backend
echo "🔨 Building backend..."
cd backend && npm run build && cd ..

# Start backend in background
echo "🖥️  Starting backend server..."
cd backend && npm run dev &
BACKEND_PID=$!

# Wait a moment for backend to start
sleep 3

# Start frontend
echo "🌐 Starting frontend development server..."
cd frontend && npm start

# Cleanup on exit
trap "kill $BACKEND_PID" EXIT