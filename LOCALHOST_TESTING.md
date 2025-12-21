# Localhost Testing Guide

This guide will help you test your website with the React Bits Dither background on your local machine.

## Why You Need a Local Server

Since the implementation uses:
- **React** (via CDN)
- **Babel** (to transpile JSX in the browser)
- **Three.js** (for WebGL rendering)

You **cannot** simply double-click the HTML file. Browsers block local file access for security reasons when using these technologies. You **must** use a local web server.

## Quick Start - Choose Your Method

### Option 1: Python HTTP Server (Recommended - Simplest)

**Windows:**
```powershell
# Navigate to your project folder
cd C:\PROGRAMMERING\zabbeme

# Python 3 (most common)
python -m http.server 8000

# Or if you have Python 2
python -m SimpleHTTPServer 8000
```

**Then open your browser and visit:**
```
http://localhost:8000
```

**To stop the server:** Press `Ctrl+C` in the terminal

---

### Option 2: Node.js (serve package)

**If you have Node.js installed:**

```powershell
# Navigate to your project folder
cd C:\PROGRAMMERING\zabbeme

# Install serve globally (one time only)
npm install -g serve

# Run the server
serve .
```

**Or use npx (no installation needed):**
```powershell
npx serve .
```

**Then open your browser and visit:**
```
http://localhost:3000
```

---

### Option 3: PHP Built-in Server

**If you have PHP installed:**

```powershell
# Navigate to your project folder
cd C:\PROGRAMMERING\zabbeme

# Start PHP server
php -S localhost:8000
```

**Then open your browser and visit:**
```
http://localhost:8000
```

---

### Option 4: VS Code Live Server Extension

1. **Install Extension:**
   - Open VS Code
   - Go to Extensions (Ctrl+Shift+X)
   - Search for "Live Server"
   - Install the "Live Server" extension by Ritwick Dey

2. **Run Server:**
   - Right-click on `index.html`
   - Select "Open with Live Server"
   - Browser will open automatically

---

## Testing Checklist

Once your server is running, verify:

- [ ] **Homepage loads** (`http://localhost:8000/index.html` or just `http://localhost:8000`)
- [ ] **Dither background is visible** (animated pixelated pattern)
- [ ] **Background is behind content** (z-index working correctly)
- [ ] **Subsite page works** (`http://localhost:8000/subsite/z.html`)
- [ ] **Dither background appears on subsite** too
- [ ] **Navigation links work**
- [ ] **No console errors** (Press F12 to check)
- [ ] **Resize window** - background should adapt

## Troubleshooting

### Background Not Showing

1. **Check Browser Console (F12):**
   - Look for red error messages
   - Common issues:
     - "Failed to load resource" → Check if CDN links are accessible
     - "React is not defined" → CDN scripts not loading
     - "THREE is not defined" → Three.js not loading

2. **Check Network Tab (F12 → Network):**
   - Verify all CDN scripts are loading (status 200)
   - Check if `dither-bg.js` is loading correctly

3. **Clear Browser Cache:**
   - Press `Ctrl+Shift+Delete`
   - Clear cached images and files
   - Or use `Ctrl+F5` to hard refresh

### "CORS policy" or "Cross-Origin" Errors

- Make sure you're using a local server (not opening file://)
- Check that all CDN URLs are accessible from your network

### React/Three.js Not Loading

- Check your internet connection (CDNs need internet)
- Try opening CDN URLs directly in browser:
  - https://unpkg.com/react@18/umd/react.production.min.js
  - https://unpkg.com/three@0.150.0/build/three.min.js

### Port Already in Use

If you get "port already in use" error:
- Use a different port: `python -m http.server 8080`
- Or stop the process using that port

**Windows - Find and kill process:**
```powershell
# Find process using port 8000
netstat -ano | findstr :8000

# Kill process (replace PID with actual number)
taskkill /PID <PID> /F
```

## Expected Behavior

When working correctly, you should see:
- ✅ Smooth animated dither pattern in the background
- ✅ Subtle wave-like motion
- ✅ Pixelated/dithered effect
- ✅ Dark theme (black background with white dither)
- ✅ No performance issues (smooth 60fps)

## Performance Tips

If the background is laggy:
- Close other browser tabs
- Check browser console for errors
- Try a different browser (Chrome/Firefox recommended)
- Reduce animation complexity in `dither-bg.js` if needed

## Next Steps

Once everything works on localhost:
1. Test all pages thoroughly
2. Check on different browsers
3. Test on mobile devices (if applicable)
4. Follow `DEPLOYMENT.md` to upload to your webhost

## Quick Reference

**Start Python Server:**
```powershell
cd C:\PROGRAMMERING\zabbeme
python -m http.server 8000
```

**Access Site:**
- Homepage: `http://localhost:8000`
- Subsite: `http://localhost:8000/subsite/z.html`

**Stop Server:**
- Press `Ctrl+C` in terminal

