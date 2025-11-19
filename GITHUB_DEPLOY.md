# Deploy EazyDiner to Netlify via GitHub (EASIEST WAY) 🚀

## Why GitHub Method is Better:
✅ Automatic deployments when you update code
✅ No need to rebuild and drag files every time
✅ Version control for your code
✅ Free hosting on Netlify

## Step-by-Step Instructions:

### Step 1: Create GitHub Repository

1. **Go to GitHub**: https://github.com
2. **Sign up or Log in** (it's free)
3. **Click the "+" icon** (top right) → "New repository"
4. **Name it**: `eazydinner` (or any name you like)
5. **Make it Public** (or Private - both work)
6. **DON'T** check "Initialize with README" (we already have files)
7. **Click "Create repository"**

### Step 2: Push Your Code to GitHub

**Option A: Using GitHub Desktop (Easiest for beginners)**

1. **Download GitHub Desktop**: https://desktop.github.com
2. **Install and sign in** with your GitHub account
3. **Click "File" → "Add Local Repository"**
4. **Browse to your folder**: `/Users/saurabhkumar/Documents/grocery app/eazydinner`
5. **Click "Publish repository"** (top right)
6. **Check "Keep this code private"** if you want (optional)
7. **Click "Publish repository"**

**Option B: Using Terminal (If you prefer command line)**

Open Terminal and run these commands:

```bash
cd "/Users/saurabhkumar/Documents/grocery app/eazydinner"

# Initialize git (if not already done)
git init

# Add all files
git add .

# Commit files
git commit -m "Initial commit - EazyDiner app"

# Add your GitHub repository (replace YOUR_USERNAME with your GitHub username)
git remote add origin https://github.com/YOUR_USERNAME/eazydinner.git

# Push to GitHub
git branch -M main
git push -u origin main
```

### Step 3: Connect to Netlify

1. **Go to Netlify**: https://app.netlify.com
2. **Sign up or Log in** (you can use GitHub to sign in - makes it easier!)
3. **Click "Add new site"** → **"Import an existing project"**
4. **Click "Deploy with GitHub"** (or GitLab/Bitbucket)
5. **Authorize Netlify** to access your GitHub (if needed)
6. **Select your repository**: `eazydinner`
7. **Netlify will auto-detect settings** from `netlify.toml`:
   - Build command: `npm run build`
   - Publish directory: `dist`
8. **Click "Deploy site"**

### Step 4: Wait for Deployment

- Netlify will automatically:
  - Install dependencies (`npm install`)
  - Build your project (`npm run build`)
  - Deploy to a live URL
- Takes about 2-3 minutes
- You'll see a URL like: `https://eazydinner-123.netlify.app`

### Step 5: Customize Your URL (Optional)

1. In Netlify dashboard, go to **"Site settings"**
2. Click **"Change site name"**
3. Enter a custom name like: `eazydinner` or `my-eazydinner`
4. Your new URL will be: `https://eazydinner.netlify.app`

## Future Updates (Super Easy!)

Whenever you make changes:

1. **Make your changes** in the code
2. **Commit and push to GitHub**:
   - GitHub Desktop: Click "Commit to main" → "Push origin"
   - Terminal: `git add .` → `git commit -m "Update"` → `git push`
3. **Netlify automatically rebuilds and deploys!** (takes 2-3 minutes)

## That's It! 🎉

Your app is now live and will automatically update whenever you push to GitHub!

## Need Help?

- **GitHub Desktop**: https://desktop.github.com
- **GitHub Sign Up**: https://github.com/signup
- **Netlify Sign Up**: https://app.netlify.com/signup

