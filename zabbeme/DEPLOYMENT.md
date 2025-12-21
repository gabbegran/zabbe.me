# Deployment Guide for Webhost

This guide will help you deploy your website with the dither background to any webhost.

## Files Structure

Your website consists of:
```
zabbeme/
├── index.html          (Main homepage with React/Three.js dependencies)
├── style.css           (Shared stylesheet)
├── JS/
│   ├── main.js         (JavaScript functionality)
│   └── dither-bg.js    (React/Three.js dither background component)
├── IMAGES/             (All images and icons)
└── subsite/
    └── z.html          (Subsite page with React/Three.js dependencies)
```

**Important:** The site uses React and Three.js via CDN, so an internet connection is required for the background to work.

## Deployment Steps

### Option 1: FTP/SFTP Upload (Most Common)

1. **Prepare Your Files**
   - All files are ready to upload as-is
   - No build process needed (static HTML/CSS/JS)
   - React and Three.js load from CDN (requires internet connection)

2. **Connect to Your Webhost**
   - Use an FTP client like FileZilla, WinSCP, or your hosting provider's file manager
   - Connect using your FTP credentials (usually provided by your hosting provider)

3. **Upload Files**
   - Navigate to your web root directory (usually `public_html`, `www`, `htdocs`, or `html`)
   - Upload ALL files maintaining the folder structure:
     - Upload `index.html` to the root
     - Upload `style.css` to the root
     - Upload the entire `JS/` folder (including `dither-bg.js`)
     - Upload the entire `IMAGES/` folder
     - Upload the entire `subsite/` folder

4. **Verify**
   - Visit your domain: `http://yourdomain.com`
   - Check that the dither background appears
   - Test navigation between pages

### Option 2: cPanel File Manager

1. **Log into cPanel**
   - Access your hosting control panel

2. **Open File Manager**
   - Navigate to `public_html` or `www` directory

3. **Upload Files**
   - Use the "Upload" button
   - Upload all files maintaining the folder structure
   - Or upload a ZIP file and extract it in the web root

4. **Set Permissions** (if needed)
   - Files: `644`
   - Folders: `755`

### Option 3: Git Deployment (If Supported)

1. **Initialize Git** (if not already done)
   ```bash
   git init
   git add .
   git commit -m "Initial commit with dither background"
   ```

2. **Push to Repository**
   - Create a repository on GitHub/GitLab
   - Push your code

3. **Connect to Hosting Service**
   - If your host supports Git deployment (like Netlify, Vercel, or some shared hosts)
   - Connect your repository
   - Set build command: None (static site)
   - Set publish directory: `/` (root)

## Important Notes

### File Paths
- All paths are relative, so they work regardless of domain
- The dither background is implemented via React/Three.js in `JS/dither-bg.js`
- Both `index.html` and `subsite/z.html` load the same React component
- CDN scripts load React, ReactDOM, Three.js, and Babel from unpkg.com

### Browser Compatibility
- The dither background uses WebGL (Three.js) for rendering
- Works in all modern browsers (Chrome, Firefox, Safari, Edge)
- Requires JavaScript enabled
- Requires internet connection (for CDN resources)
- WebGL must be supported (available in all modern browsers)

### Testing Checklist
- [ ] Dither background visible on homepage
- [ ] Dither background visible on subsite page
- [ ] Navigation links work correctly
- [ ] Images load properly
- [ ] JavaScript functionality works (smooth scrolling, etc.)

## Troubleshooting

### Background Not Showing
- Check browser console for errors (F12)
- Verify `JS/dither-bg.js` is uploaded correctly
- Check file permissions (should be readable: 644)
- Verify CDN scripts are loading (check Network tab in browser dev tools)
- Ensure internet connection is available (CDNs need internet)
- Check if WebGL is enabled in browser (test at https://get.webgl.org/)

### Images Not Loading
- Verify `IMAGES/` folder is uploaded
- Check image file names match exactly (case-sensitive on Linux hosts)
- Verify file paths in HTML are correct

### Styles Not Applied
- Clear browser cache (Ctrl+F5 or Cmd+Shift+R)
- Verify `style.css` path is correct in HTML files
- Check that CSS file uploaded successfully

### React/Three.js Errors
- Check browser console for specific error messages
- Verify all CDN URLs are accessible:
  - https://unpkg.com/react@18/umd/react.production.min.js
  - https://unpkg.com/react-dom@18/umd/react-dom.production.min.js
  - https://unpkg.com/three@0.150.0/build/three.min.js
  - https://unpkg.com/@babel/standalone/babel.min.js
- Ensure `JS/dither-bg.js` file exists and is readable
- Check that `id="dither-bg-root"` exists in HTML files

## Support

If you encounter issues:
1. Check browser console for errors
2. Verify all files uploaded correctly
3. Check file permissions
4. Contact your hosting provider if issues persist

