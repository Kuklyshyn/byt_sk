#!/bin/bash

echo "🚀 Setting up Bazos.sk scraper for Tralo.sk"
echo "==========================================="

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js first:"
    echo "   https://nodejs.org/"
    exit 1
fi

echo "✅ Node.js found: $(node --version)"

# Navigate to scripts directory
cd "$(dirname "$0")"

# Install dependencies
echo "📦 Installing dependencies..."
npm install

if [ $? -eq 0 ]; then
    echo "✅ Dependencies installed successfully!"
    echo ""
    echo "🎯 Ready to scrape! Available commands:"
    echo ""
    echo "  npm run scrape-reality  - Scrape reality listings to SQL file"
    echo "  npm run scrape-all      - Scrape and insert directly to database"
    echo ""
    echo "📋 Recommended workflow:"
    echo "1. Run: npm run scrape-reality"
    echo "2. Copy generated SQL file content"
    echo "3. Paste in Supabase SQL Editor"
    echo "4. Execute to get real bazos.sk listings!"
else
    echo "❌ Failed to install dependencies"
    exit 1
fi