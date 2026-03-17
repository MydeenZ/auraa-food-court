# 🚀 Push to GitHub - Step by Step Guide

## Quick Commands (Copy & Paste)

### Step 1: Initialize Git Repository
```bash
cd auraa-food-court
git init
```

### Step 2: Add All Files
```bash
git add .
```

### Step 3: Create First Commit
```bash
git commit -m "Initial commit: AURAA Food Court premium landing page"
```

### Step 4: Create GitHub Repository
Go to https://github.com/MydeenZ and create a new repository named `auraa-food-court`

### Step 5: Connect to GitHub
```bash
git remote add origin https://github.com/MydeenZ/auraa-food-court.git
```

### Step 6: Push to GitHub
```bash
git branch -M main
git push -u origin main
```

---

## 📝 Detailed Instructions

### Option A: Using GitHub CLI (Easiest)

1. **Install GitHub CLI** (if not installed):
```bash
brew install gh  # macOS
```

2. **Login to GitHub**:
```bash
gh auth login
```

3. **Create and Push Repository**:
```bash
cd auraa-food-court
git init
git add .
git commit -m "Initial commit: AURAA Food Court premium landing page"
gh repo create auraa-food-court --public --source=. --remote=origin --push
```

Done! ✅

---

### Option B: Using GitHub Website

1. **Go to GitHub**: https://github.com/MydeenZ

2. **Create New Repository**:
   - Click "New" or "+" → "New repository"
   - Repository name: `auraa-food-court`
   - Description: "Premium landing page for AURAA Food Court with animations"
   - Public or Private: Choose your preference
   - **DO NOT** initialize with README (we already have one)
   - Click "Create repository"

3. **Push Your Code**:
```bash
cd auraa-food-court
git init
git add .
git commit -m "Initial commit: AURAA Food Court premium landing page"
git remote add origin https://github.com/MydeenZ/auraa-food-court.git
git branch -M main
git push -u origin main
```

---

## 🔐 Authentication

If prompted for credentials:

### Using Personal Access Token (Recommended):
1. Go to: https://github.com/settings/tokens
2. Generate new token (classic)
3. Select scopes: `repo`
4. Copy the token
5. Use token as password when pushing

### Using SSH (Alternative):
```bash
# Generate SSH key
ssh-keygen -t ed25519 -C "your_email@example.com"

# Add to SSH agent
eval "$(ssh-agent -s)"
ssh-add ~/.ssh/id_ed25519

# Copy public key
cat ~/.ssh/id_ed25519.pub

# Add to GitHub: Settings → SSH and GPG keys → New SSH key
```

Then use SSH URL:
```bash
git remote set-url origin git@github.com:MydeenZ/auraa-food-court.git
```

---

## 📦 What Gets Pushed

✅ All source code
✅ Components
✅ Assets (images)
✅ Configuration files
✅ Documentation (README, guides)
❌ node_modules (excluded by .gitignore)
❌ dist folder (excluded by .gitignore)

---

## 🚀 Deploy from GitHub

After pushing to GitHub, you can deploy directly:

### Vercel:
1. Go to https://vercel.com
2. Import your GitHub repository
3. Vercel auto-detects settings
4. Click "Deploy"

### Netlify:
1. Go to https://netlify.com
2. "New site from Git"
3. Connect to GitHub
4. Select `auraa-food-court` repository
5. Build settings auto-detected
6. Click "Deploy"

---

## 🔄 Future Updates

After making changes:
```bash
git add .
git commit -m "Description of changes"
git push
```

---

## ✅ Verify Push

After pushing, visit:
```
https://github.com/MydeenZ/auraa-food-court
```

You should see all your files! 🎉

---

## 🆘 Troubleshooting

### Error: "remote origin already exists"
```bash
git remote remove origin
git remote add origin https://github.com/MydeenZ/auraa-food-court.git
```

### Error: "failed to push"
```bash
git pull origin main --allow-unrelated-histories
git push -u origin main
```

### Error: "authentication failed"
Use Personal Access Token instead of password

---

## 📞 Need Help?

If you encounter any issues, let me know!
