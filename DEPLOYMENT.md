# Vimexx Reseller Hosting Deployment Guide

## Prerequisites
- Vimexx reseller hosting account with cPanel access
- FTP/SFTP credentials
- Domain name configured and pointing to your hosting

---

## Step 1: Build Your Project

### 1.1 Build for Production
Open PowerShell in your project directory:

```powershell
cd c:\Users\jesse\Documents\Projecten\MyDigitalPortfolio
npm run build
```

This creates a `dist` folder with your optimized production files.

### 1.2 Verify Build
Check that the `dist` folder contains:
- `index.html`
- `assets/` folder (with JS, CSS files)
- `models/` folder
- `textures/` folder
- `projects/` folder
- `.htaccess` file

---

## Step 2: Access cPanel

1. Log in to your Vimexx reseller account
2. Access cPanel for your domain
3. URL is typically: `https://yourdomain.com:2083` or via Vimexx control panel

---

## Step 3: Upload Files via File Manager

### Option A: Using cPanel File Manager (Recommended for first time)

1. **Navigate to public_html**
   - In cPanel, open "File Manager"
   - Navigate to `public_html` (or your domain's root folder)
   - Delete default index files if present

2. **Upload dist folder contents**
   - Click "Upload" button
   - Drag and drop ALL contents from your `dist` folder
   - **Important**: Upload the *contents* of dist, not the dist folder itself
   - Wait for upload to complete (models and videos may take time)

3. **Verify .htaccess**
   - Ensure `.htaccess` file is uploaded
   - If hidden, click "Settings" → Show Hidden Files

### Option B: Using FTP/SFTP (Faster for large files)

1. **Download FTP Client**
   - FileZilla (free): https://filezilla-project.org/
   - Or use WinSCP for Windows

2. **Connect to Server**
   - Host: `ftp.yourdomain.com` or IP from Vimexx
   - Username: Your cPanel username
   - Password: Your cPanel password
   - Port: 21 (FTP) or 22 (SFTP)

3. **Upload Files**
   - Navigate to `public_html` on remote side
   - Navigate to `dist` folder on local side
   - Select ALL files in dist folder
   - Drag to `public_html` folder
   - Wait for transfer to complete

---

## Step 4: Configure Domain (if needed)

### If using subdomain:
1. In cPanel → "Subdomains"
2. Create subdomain (e.g., `portfolio.yourdomain.com`)
3. Document root should point to folder with your files

### If using main domain:
1. Files should be in `public_html` or `public_html/yourdomain.com`
2. Vimexx usually auto-configures this

---

## Step 5: Verify Deployment

### 5.1 Check Website
1. Visit your domain: `https://yourdomain.com`
2. You should see your portfolio loading screen
3. Wait for 3D environment to load

### 5.2 Check Assets Loading
Open browser developer tools (F12):
- **Console tab**: Should show no 404 errors
- **Network tab**: All files (models, textures, videos) should load with 200 status
- **Performance**: Check load times

### 5.3 Test Navigation
- Click through all 4 sections
- Test menu navigation
- Submit contact form
- Check mobile responsiveness

---

## Step 6: Troubleshooting

### Issue: 404 Errors for JS/CSS files
**Solution**: 
- Verify all files from `dist/assets` are uploaded
- Check file permissions (should be 644)
- Clear browser cache (Ctrl+F5)

### Issue: 3D Models not loading
**Solution**:
- Check `models/` folder is uploaded to root
- Verify `.glb` files are present
- Check MIME types in `.htaccess`
- Ensure files aren't corrupted during upload

### Issue: Videos not playing
**Solution**:
- Verify `textures/` folder with `.mp4` files uploaded
- Check file sizes (some hosts have limits)
- Test video URLs directly: `yourdomain.com/textures/vscode.mp4`

### Issue: Blank page or routing issues
**Solution**:
- Verify `.htaccess` file is uploaded and active
- Check Apache mod_rewrite is enabled (contact Vimexx support)
- Clear browser cache completely

### Issue: HTTPS not working
**Solution**:
- In cPanel, check SSL/TLS Status
- Install free Let's Encrypt SSL certificate
- Force HTTPS redirect is already in `.htaccess`

### Issue: Slow loading
**Solution**:
- Enable Gzip compression (already in `.htaccess`)
- Check browser caching is working
- Consider CDN for large assets
- Compress video files if too large

---

## Step 7: Performance Optimization on Server

### 7.1 Enable Compression
Already configured in `.htaccess`, but verify in cPanel:
- Go to "Optimize Website"
- Select "Compress All Content"

### 7.2 Setup Caching
- In cPanel → "Cache Manager" or "LiteSpeed Cache" (if available)
- Enable browser caching

### 7.3 SSL Configuration
- In cPanel → "SSL/TLS Status"
- Install SSL certificate (Let's Encrypt is free)
- Enable "Force HTTPS Redirect"

---

## Step 8: Domain Configuration

### DNS Settings (if needed):
Point your domain to Vimexx nameservers (check Vimexx documentation):
```
ns1.vimexx.nl
ns2.vimexx.nl
```

### Propagation Time:
- DNS changes can take 24-48 hours
- Use https://dnschecker.org to verify propagation

---

## File Structure on Server

After deployment, your `public_html` should look like:
```
public_html/
├── .htaccess
├── index.html
├── assets/
│   ├── index-[hash].js
│   ├── index-[hash].css
│   └── ...
├── models/
│   ├── scene.gltf
│   ├── 65b25babcc869a0b68397ce8.glb
│   └── ...
├── textures/
│   ├── baked.png
│   ├── vscode.mp4
│   ├── matrixscreen.mp4
│   └── ...
├── animations/
│   └── *.fbx
└── projects/
    └── *.png
```

---

## Quick Deploy Checklist

- [ ] Run `npm run build`
- [ ] Access Vimexx cPanel
- [ ] Navigate to public_html
- [ ] Upload all files from `dist` folder
- [ ] Verify `.htaccess` is uploaded
- [ ] Check file permissions (644 for files, 755 for folders)
- [ ] Install SSL certificate
- [ ] Test website URL
- [ ] Check all sections work
- [ ] Test on mobile devices
- [ ] Submit test contact form
- [ ] Monitor for errors in browser console

---

## Maintenance

### Updating Website:
1. Make changes locally
2. Test with `npm run dev`
3. Build: `npm run build`
4. Upload new files from `dist` to server
5. Clear browser cache to see changes

### Backup:
- Use cPanel "Backup Wizard" regularly
- Download backups of `public_html`
- Keep local copy of all source code

---

## Support Contacts

**Vimexx Support:**
- Website: https://www.vimexx.nl/klantenservice/
- Phone: Check Vimexx website for current number
- Email: Via support ticket system

**Common cPanel Issues:**
- Most issues can be resolved in cPanel documentation
- Vimexx has Dutch support available

---

## Estimated Deployment Time

- First time setup: 30-60 minutes
- File upload: 10-30 minutes (depends on connection speed)
- DNS propagation: 0-48 hours
- Testing: 15-30 minutes

**Total**: 1-2 hours for first deployment (excluding DNS wait time)

---

## Cost Estimate (Vimexx Reseller)

Check current Vimexx pricing:
- Basic hosting: ~€4-8/month
- Reseller plans: ~€15-30/month
- Domain: ~€8-15/year
- SSL: Free (Let's Encrypt)

---

## Security Best Practices

1. ✅ Keep cPanel password secure
2. ✅ Change FTP password regularly
3. ✅ Use SFTP instead of FTP when possible
4. ✅ Keep local backups
5. ✅ Monitor access logs in cPanel
6. ✅ Enable two-factor authentication if available

---

**Good luck with your deployment! Your optimized portfolio is ready to go live! 🚀**
