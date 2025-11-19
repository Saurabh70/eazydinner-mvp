#!/bin/bash

# EazyDiner - GitHub Setup Script
# Run this after creating your GitHub repository

echo "🚀 Setting up EazyDiner for GitHub deployment..."

# Initialize git
git init

# Add all files
git add .

# Create initial commit
git commit -m "Initial commit - EazyDiner Tier-2 MVP"

echo ""
echo "✅ Git initialized and files committed!"
echo ""
echo "📝 Next steps:"
echo "1. Go to GitHub and create a new repository (name it 'eazydinner')"
echo "2. Copy the repository URL (it will look like: https://github.com/YOUR_USERNAME/eazydinner.git)"
echo "3. Run these commands (replace YOUR_USERNAME with your GitHub username):"
echo ""
echo "   git remote add origin https://github.com/YOUR_USERNAME/eazydinner.git"
echo "   git branch -M main"
echo "   git push -u origin main"
echo ""
echo "4. Then go to Netlify and connect your GitHub repository!"

