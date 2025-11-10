#!/bin/bash

echo "🚀 MongoDB Atlas Quick Setup"
echo "=============================="
echo ""
echo "1. Go to: https://www.mongodb.com/cloud/atlas/register"
echo "2. Sign up for free account"
echo "3. Create a FREE cluster (M0)"
echo "4. Click 'Connect' → 'Connect your application'"
echo "5. Copy the connection string"
echo ""
echo "Then run this command with your connection string:"
echo "  ./setup-mongodb.sh 'mongodb+srv://username:password@cluster.mongodb.net/musicplayer'"
echo ""

if [ -z "$1" ]; then
  echo "❌ No connection string provided"
  exit 1
fi

CONNECTION_STRING="$1"

# Update .env file
if [ -f .env ]; then
  # Backup existing .env
  cp .env .env.backup
  echo "✅ Backed up existing .env to .env.backup"
  
  # Update MONGODB_URI
  if [[ "$OSTYPE" == "darwin"* ]]; then
    # macOS
    sed -i '' "s|MONGODB_URI=.*|MONGODB_URI=$CONNECTION_STRING|" .env
  else
    # Linux
    sed -i "s|MONGODB_URI=.*|MONGODB_URI=$CONNECTION_STRING|" .env
  fi
  
  echo "✅ Updated .env file with MongoDB Atlas connection string"
  echo ""
  echo "📝 Your .env file now contains:"
  grep MONGODB_URI .env
  echo ""
  echo "🔄 Please restart your backend server:"
  echo "   cd backend && npm start"
else
  echo "❌ .env file not found"
  exit 1
fi

