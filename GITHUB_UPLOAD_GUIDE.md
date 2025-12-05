# 📤 How to Upload to GitHub

## Method 1: Using GitHub Desktop (Easiest)

1. **Download GitHub Desktop**
   - Go to https://desktop.github.com/
   - Install and sign in with your GitHub account

2. **Create New Repository**
   - Click "File" → "New Repository"
   - Name: `algae-bloom-simulator`
   - Description: "Interactive educational simulator for algae bloom dynamics"
   - Choose this folder as the local path
   - Click "Create Repository"

3. **Publish to GitHub**
   - Click "Publish repository" button
   - Uncheck "Keep this code private" if you want it public
   - Click "Publish repository"

4. **Done!** Your project is now on GitHub

## Method 2: Using Git Command Line

1. **Initialize Git** (if not already done)
   ```bash
   git init
   ```

2. **Add all files**
   ```bash
   git add .
   ```

3. **Commit**
   ```bash
   git commit -m "Initial commit: Algae Bloom Simulator with all features"
   ```

4. **Create repository on GitHub**
   - Go to https://github.com/new
   - Name: `algae-bloom-simulator`
   - Don't initialize with README (you already have one)
   - Click "Create repository"

5. **Link and push**
   ```bash
   git remote add origin https://github.com/YOUR_USERNAME/algae-bloom-simulator.git
   git branch -M main
   git push -u origin main
   ```

## Method 3: Upload via GitHub Website

1. **Create new repository**
   - Go to https://github.com/new
   - Name: `algae-bloom-simulator`
   - Click "Create repository"

2. **Upload files**
   - Click "uploading an existing file"
   - Drag and drop all your files
   - Write commit message: "Initial commit"
   - Click "Commit changes"

## 🌐 Enable GitHub Pages (Free Hosting!)

After uploading:

1. Go to your repository on GitHub
2. Click "Settings" tab
3. Scroll to "Pages" section (left sidebar)
4. Under "Source", select "main" branch
5. Click "Save"
6. Wait 1-2 minutes
7. Your site will be live at: `https://YOUR_USERNAME.github.io/algae-bloom-simulator/`

## 📝 Recommended Repository Settings

### Description
```
🌊 Interactive educational simulator for algae bloom dynamics. Features real-time visualization, challenge scenarios, bilingual support (EN/VI), and comprehensive educational content about harmful algal blooms.
```

### Topics (Tags)
Add these topics to help people find your project:
- `education`
- `simulation`
- `environment`
- `algae-blooms`
- `water-quality`
- `marine-biology`
- `climate-change`
- `javascript`
- `html5-canvas`
- `bilingual`
- `educational-game`

### Website
After enabling GitHub Pages, add the URL to your repository

## 🎉 After Upload

Share your project:
- Tweet about it with #AlgaeBloomSimulator
- Share on Reddit (r/webdev, r/environment)
- Post on LinkedIn
- Add to your portfolio
- Submit to educational resource directories

## 📊 Optional: Add a Screenshot

Take a screenshot of your simulator and add it to the repository:
1. Take screenshot of the main page
2. Save as `screenshot.png`
3. Upload to repository
4. Update README.md to include: `![Screenshot](screenshot.png)`

## 🔄 Future Updates

To update your repository:

**GitHub Desktop:**
1. Make changes to files
2. GitHub Desktop will show changes
3. Write commit message
4. Click "Commit to main"
5. Click "Push origin"

**Command Line:**
```bash
git add .
git commit -m "Description of changes"
git push
```

---

**Need help?** Check GitHub's documentation: https://docs.github.com/
