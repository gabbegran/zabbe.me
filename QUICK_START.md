# Quick Start Guide

## Test on Localhost (Required First Step)

**You MUST test locally before deploying!**

### Fastest Method - Python:

```powershell
cd C:\PROGRAMMERING\zabbeme
python -m http.server 8000
```

Then open: **http://localhost:8000**

**Stop server:** Press `Ctrl+C`

---

## What Was Changed

✅ **Both HTML files** (`index.html` and `subsite/z.html`):
   - Added React, ReactDOM, Three.js, and Babel CDN scripts
   - Added `<div id="dither-bg-root">` container for the background

✅ **New file:** `JS/dither-bg.js`
   - React component using Three.js for animated dither background
   - WebGL-based rendering for smooth performance

✅ **Updated:** `style.css`
   - Removed old CSS-based background (now using React component)

---

## Files You Need to Upload

When deploying, make sure these files are uploaded:

```
✅ index.html
✅ style.css
✅ JS/
   ✅ main.js
   ✅ dither-bg.js  ← NEW FILE!
✅ IMAGES/ (all images)
✅ subsite/
   ✅ z.html
```

---

## Testing Checklist

Before deploying, test locally:

- [ ] Homepage loads: `http://localhost:8000`
- [ ] Dither background is visible and animated
- [ ] Subsite works: `http://localhost:8000/subsite/z.html`
- [ ] Background appears on both pages
- [ ] No console errors (F12 → Console tab)
- [ ] Navigation works

---

## Deploy to Webhost

Once localhost testing works:

1. Upload all files via FTP/cPanel
2. Maintain folder structure
3. Visit your domain
4. Check browser console if issues occur

See `DEPLOYMENT.md` for detailed instructions.

---

## Need Help?

- **Localhost issues?** → See `LOCALHOST_TESTING.md`
- **Deployment issues?** → See `DEPLOYMENT.md`
- **Background not showing?** → Check browser console (F12)

