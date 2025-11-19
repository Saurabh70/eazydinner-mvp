# EazyDiner - Netlify Deployment Guide

## Project is Ready for Deployment! ✅

The project has been configured for Netlify deployment with:
- ✅ `netlify.toml` configuration file
- ✅ `_redirects` file for React Router (SPA routing)
- ✅ Build tested and working

## How to Deploy to Netlify

### Method 1: Drag and Drop (Easiest)

1. **Build the project locally** (if you haven't already):
   ```bash
   npm run build
   ```

2. **Go to Netlify**:
   - Visit [https://app.netlify.com](https://app.netlify.com)
   - Sign up or log in

3. **Drag and Drop**:
   - In the Netlify dashboard, find the "Sites" section
   - Look for the drag-and-drop area that says "Want to deploy a new site without connecting to Git? Drag and drop your site output folder here"
   - **Drag the `dist` folder** from your project (NOT the entire project folder)
   - The `dist` folder is created after running `npm run build`

4. **Wait for deployment**:
   - Netlify will automatically deploy your site
   - You'll get a URL like `https://random-name-123.netlify.app`

### Method 2: Netlify CLI (Alternative)

1. **Install Netlify CLI**:
   ```bash
   npm install -g netlify-cli
   ```

2. **Login to Netlify**:
   ```bash
   netlify login
   ```

3. **Deploy**:
   ```bash
   npm run build
   netlify deploy --prod --dir=dist
   ```

### Method 3: Connect to Git (Recommended for Updates)

1. **Push your code to GitHub/GitLab/Bitbucket**

2. **In Netlify Dashboard**:
   - Click "Add new site" → "Import an existing project"
   - Connect your Git repository
   - Netlify will auto-detect settings from `netlify.toml`:
     - Build command: `npm run build`
     - Publish directory: `dist`
   - Click "Deploy site"

3. **Automatic deployments**:
   - Every time you push to your main branch, Netlify will automatically rebuild and deploy

## Important Notes

- ✅ The `_redirects` file ensures React Router works correctly (all routes redirect to index.html)
- ✅ The `netlify.toml` file configures build settings automatically
- ✅ Your app uses localStorage, so data persists per browser/device
- ✅ No backend required - everything runs client-side

## Build Output

After running `npm run build`, you'll find:
- `dist/` folder - This is what you deploy to Netlify
- Contains optimized, minified production files

## Troubleshooting

If you encounter issues:
1. Make sure you're deploying the `dist` folder, not the entire project
2. Check that `netlify.toml` exists in the root
3. Verify `_redirects` file is in the `public/` folder (it will be copied to `dist/` during build)
4. Check Netlify build logs for any errors

## Your App is Ready! 🚀

The project is fully configured and ready to deploy. Just build and drag the `dist` folder to Netlify!

