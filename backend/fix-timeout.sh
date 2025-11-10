#!/bin/bash

echo "🔍 Diagnosing MongoDB Connection Timeout..."
echo "============================================"
echo ""

# Check .env file
if [ -f .env ]; then
    echo "✅ .env file exists"
    MONGO_URI=$(grep MONGODB_URI .env | cut -d'=' -f2-)
    if [ -z "$MONGO_URI" ]; then
        echo "❌ MONGODB_URI not found in .env"
        exit 1
    fi
    echo "✅ MONGODB_URI found in .env"
    echo ""
else
    echo "❌ .env file not found"
    exit 1
fi

# Test internet connection
echo "🌐 Testing internet connection..."
if ping -c 1 8.8.8.8 > /dev/null 2>&1; then
    echo "✅ Internet connection working"
else
    echo "❌ No internet connection"
    exit 1
fi
echo ""

# Test DNS resolution
echo "🔍 Testing DNS resolution..."
CLUSTER=$(echo $MONGO_URI | sed -n 's/.*@\([^/]*\).*/\1/p')
if [ -n "$CLUSTER" ]; then
    if nslookup $CLUSTER > /dev/null 2>&1; then
        echo "✅ DNS resolution working for: $CLUSTER"
    else
        echo "❌ Cannot resolve: $CLUSTER"
        echo "   Check your internet connection"
    fi
else
    echo "⚠️  Could not extract cluster name"
fi
echo ""

echo "📋 DIAGNOSIS COMPLETE"
echo "===================="
echo ""
echo "If you're getting timeout errors, the most common cause is:"
echo "❌ Network Access not allowed in MongoDB Atlas"
echo ""
echo "🔧 FIX IT NOW:"
echo "1. Go to: https://cloud.mongodb.com/"
echo "2. Click 'Network Access' (left sidebar)"
echo "3. Click 'Add IP Address'"
echo "4. Select 'Allow Access from Anywhere' (0.0.0.0/0)"
echo "5. Click 'Confirm'"
echo "6. Wait 1-2 minutes"
echo "7. Run: node test-mongodb-connection.js"
echo ""

