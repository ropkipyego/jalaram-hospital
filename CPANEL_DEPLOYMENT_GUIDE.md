# 🚀 cPanel Deployment Guide for Jalaram Hospital Website

## 📋 Prerequisites

### What You Need:
- ✅ cPanel hosting account
- ✅ FTP credentials (username, password, host)
- ✅ Domain name configured
- ✅ Node.js installed locally (for building)

## 🔧 Step 1: Configure FTP Settings

### Update your `ftp-config.js` file:

```javascript
module.exports = {
  // Your cPanel FTP credentials
  user: "your-cpanel-username",        // Usually your domain or hosting username
  password: "your-cpanel-password",    // Your cPanel password
  host: "yourdomain.com",              // Your domain name or server IP
  
  // Standard cPanel settings
  port: 21,                            // Standard FTP port
  localRoot: __dirname + "/dist",      // Local build folder
  remoteRoot: "/public_html/",         // Main domain folder
  
  // File handling
  include: ["*", "**/*"],
  exclude: [
    "**/*.map",
    "node_modules/**", 
    ".git/**",
    "*.log",
    ".DS_Store",
    "Thumbs.db"
  ],
  
  // cPanel-optimized settings
  deleteRemote: false,                 // Keep existing files safe
  forcePasv: true,                     // Required for most shared hosting
  sftp: false                          // Use FTP (not SFTP) for cPanel
}
```

### 🎯 Common cPanel Configurations:

**Main Domain:**
```javascript
remoteRoot: "/public_html/"
```

**Subdomain (e.g., hospital.yourdomain.com):**
```javascript
remoteRoot: "/public_html/hospital/"
```

**Subfolder (e.g., yourdomain.com/hospital):**
```javascript
remoteRoot: "/public_html/hospital/"
```

## 🏗️ Step 2: Build and Deploy

### Option A: Quick Deploy (Recommended)
```bash
npm run deploy:build
```
This will:
1. Build your React app
2. Upload all files to cPanel
3. Show detailed progress

### Option B: Manual Steps
```bash
# 1. Build the project
npm run build

# 2. Deploy to cPanel
npm run deploy
```

### Option C: Test Connection First
```bash
# Test your FTP connection
npm run deploy:test
```

## 📁 Step 3: cPanel File Structure

After deployment, your cPanel should look like this:

```
/public_html/
├── index.html              (Main page)
├── assets/
│   ├── index-[hash].css   (Styles)
│   ├── index-[hash].js    (JavaScript)
│   └── images/            (All images)
├── favicon.ico
└── other static files
```

## 🌐 Step 4: Domain Configuration

### A. Main Domain Setup
If deploying to your main domain (yourdomain.com):
- Files go to `/public_html/`
- No additional setup needed
- Site accessible at `https://yourdomain.com`

### B. Subdomain Setup
If creating a subdomain (hospital.yourdomain.com):

1. **In cPanel:**
   - Go to "Subdomains"
   - Create subdomain: `hospital`
   - Document Root: `/public_html/hospital/`

2. **Update ftp-config.js:**
   ```javascript
   remoteRoot: "/public_html/hospital/"
   ```

### C. Subfolder Setup
If deploying to a folder (yourdomain.com/hospital):

1. **Create folder in cPanel File Manager:**
   - Navigate to `/public_html/`
   - Create folder: `hospital`

2. **Update ftp-config.js:**
   ```javascript
   remoteRoot: "/public_html/hospital/"
   ```

## 🔧 Step 5: Troubleshooting

### Common Issues & Solutions:

#### Issue 1: "Connection Refused"
**Problem:** Can't connect to FTP
**Solutions:**
- Verify FTP credentials in cPanel
- Check if FTP is enabled in cPanel
- Try using your domain IP address instead of domain name
- Contact hosting provider to enable FTP

#### Issue 2: "Permission Denied"
**Problem:** Can't upload files
**Solutions:**
- Check folder permissions (should be 755)
- Verify you're uploading to correct directory
- Ensure cPanel user has write permissions

#### Issue 3: "Site Shows Directory Listing"
**Problem:** Shows file list instead of website
**Solutions:**
- Ensure `index.html` is in the correct directory
- Check that `index.html` is properly named (case-sensitive)
- Verify file uploaded successfully

#### Issue 4: "Blank White Page"
**Problem:** Site loads but shows nothing
**Solutions:**
- Check browser console for JavaScript errors
- Verify all asset files uploaded correctly
- Check file paths in `index.html`

#### Issue 5: "404 Errors for Assets"
**Problem:** CSS/JS files not loading
**Solutions:**
- Ensure `assets/` folder uploaded completely
- Check file permissions (644 for files, 755 for folders)
- Verify paths in `index.html` are correct

## 📊 Step 6: Verification Checklist

After deployment, verify:

- [ ] **Site loads:** Visit your domain
- [ ] **All pages work:** Test navigation
- [ ] **Images display:** Check all images load
- [ ] **Styles applied:** CSS is working
- [ ] **JavaScript works:** Interactive elements function
- [ ] **Forms work:** Test appointment booking
- [ ] **Mobile responsive:** Test on phone
- [ ] **EmailJS works:** Test appointment submissions

## 🔄 Step 7: Future Updates

### For Regular Updates:
```bash
# Make your changes, then:
npm run deploy:build
```

### For Major Updates:
```bash
# Clean deployment (removes old files):
# 1. Set deleteRemote: true in ftp-config.js
# 2. Deploy:
npm run deploy:build
# 3. Set deleteRemote: false again for safety
```

## 🛡️ Step 8: Security & Best Practices

### Security:
- ✅ Never commit `ftp-config.js` with real credentials
- ✅ Use strong passwords
- ✅ Enable 2FA on cPanel
- ✅ Regular backups

### Performance:
- ✅ Enable Gzip compression in cPanel
- ✅ Set up caching headers
- ✅ Optimize images before deployment
- ✅ Use CDN if available

### Maintenance:
- ✅ Regular updates to dependencies
- ✅ Monitor site performance
- ✅ Check for broken links
- ✅ Test forms regularly

## 📞 Need Help?

### Quick Commands:
```bash
# Test connection
npm run deploy:test

# Build and deploy
npm run deploy:build

# Deploy with detailed logs
npm run deploy:detailed
```

### Support Resources:
- cPanel documentation
- Hosting provider support
- Check server error logs in cPanel

## 🎯 Ready to Deploy?

1. **Update `ftp-config.js`** with your credentials
2. **Run `npm run deploy:test`** to verify connection
3. **Run `npm run deploy:build`** to deploy
4. **Visit your domain** to see the live site!

Your Jalaram Hospital website will be live and accessible to patients worldwide! 🌍
