#!/bin/bash

echo "🚀 Generating comprehensive test advertisements for Tralo.sk"
echo "📊 This will create 100+ realistic ads across all categories"
echo ""

# Check if .env file exists
if [ ! -f .env ]; then
    echo "❌ Error: .env file not found!"
    echo "Please create .env file with SUPABASE_URL and SUPABASE_ANON_KEY"
    exit 1
fi

# Run the test ads generation script
echo "🔄 Starting ads generation..."
node scripts/generate-test-ads.js

echo ""
echo "✅ Test ads generation completed!"
echo "🌐 You can now view the ads on your Tralo.sk website"