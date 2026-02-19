# 🚀 Jalaram Hospital Website - FTP Deployment Guide

This guide will help you deploy your Jalaram Hospital React website to your hosting server using FTP.

## 📋 Prerequisites

- Node.js and npm installed
- Built React application (`npm run build`)
- FTP access to your hosting server
- cPanel or hosting control panel access

## 🛠️ Quick Setup

### 1. Install FTP Deploy Package
```bash
npm install --save-dev ftp-deploy
```

### 2. Configure Your FTP Settings
Copy the example configuration:
```bash
cp ftp-config.example.js ftp-config.js
```

Edit `ftp-config.js` with your hosting details:
```javascript
module.exports = {
  user: "your_cpanel_username",
  password: "your_cpanel_password", 
  host: "yourdomain.com",
  remoteRoot: "/public_html/"
};
```

### 3. Build and Deploy
```bash
# Build the project
npm run build

# Deploy to server
node deploy.js
```

## 📁 File Structure

```
jalaram-react-tailwind/
├── deploy.js                 # Main deployment script
├── ftp-config.example.js     # Configuration template
├── ftp-config.js            # Your actual config (don't commit!)
├── setup-deployment.js      # Setup helper script
├── dist/                    # Built files (created by npm run build)
└── DEPLOYMENT.md           # This guide
```

## ⚙️ Configuration Options

### Basic Configuration
```javascript
module.exports = {
  user: "username",           // Your FTP username
  password: "password",       // Your FTP password
  host: "yourdomain.com",    // Your domain or server IP
  port: 21,                  // FTP port (21 for FTP, 22 for SFTP)
  localRoot: __dirname + "/dist",
  remoteRoot: "/public_html/",
  include: ["*", "**/*"],
  deleteRemote: false,       // Set true to delete old files
  forcePasv: true,
  sftp: false               // Set true for SFTP
};
```

### Common Hosting Scenarios

#### Standard cPanel Hosting
```javascript
{
  remoteRoot: "/public_html/"
}
```

#### Subdomain Deployment
```javascript
{
  remoteRoot: "/public_html/subdomain/"
}
```

#### Subfolder Deployment
```javascript
{
  remoteRoot: "/public_html/hospital/"
}
```

## 🔧 Deployment Commands

Add these scripts to your `package.json`:
```json
{
  "scripts": {
    "deploy": "node deploy.js",
    "deploy:build": "npm run build && npm run deploy",
    "deploy:check": "node -e \"console.log('Deployment ready!')\""
  }
}
```

Then use:
```bash
npm run deploy          # Deploy existing build
npm run deploy:build    # Build and deploy
npm run deploy:check    # Test deployment script
```

## 🛡️ Security Best Practices

### 1. Protect Your Credentials
- Never commit `ftp-config.js` to version control
- Add `ftp-config.js` to your `.gitignore`
- Use environment variables for production:

```javascript
module.exports = {
  user: process.env.FTP_USER,
  password: process.env.FTP_PASSWORD,
  host: process.env.FTP_HOST,
  // ...
};
```

### 2. Use SFTP When Possible
```javascript
{
  port: 22,
  sftp: true
}
```

### 3. Enable Two-Factor Authentication
Enable 2FA on your hosting account for additional security.

## 🐛 Troubleshooting

### Common Issues and Solutions

#### "ENOTFOUND" Error
```
❌ Error: getaddrinfo ENOTFOUND yourdomain.com
```
**Solutions:**
- Check if domain/host is correct
- Try using server IP instead of domain
- Verify internet connection

#### "530 Login Authentication Failed"
```
❌ Error: 530 Login authentication failed
```
**Solutions:**
- Verify username and password
- Check if FTP access is enabled in cPanel
- Try creating a dedicated FTP account

#### "ENOENT: no such file or directory"
```
❌ Error: ENOENT: no such file or directory, scandir 'dist'
```
**Solutions:**
- Run `npm run build` first
- Check if build directory exists
- Verify `localRoot` path in config

#### "Permission Denied"
```
❌ Error: 550 Permission denied
```
**Solutions:**
- Check file permissions on server
- Verify you have write access to remote directory
- Contact hosting provider

### Debug Mode
Enable verbose logging:
```javascript
// In deploy.js, add:
ftpDeploy.on("log", function (data) {
  console.log("Debug:", data);
});
```

## 📊 Deployment Checklist

Before deploying:
- [ ] Project builds successfully (`npm run build`)
- [ ] FTP credentials are correct
- [ ] Remote directory path is correct
- [ ] Hosting account has FTP access enabled
- [ ] `.gitignore` includes `ftp-config.js`

After deploying:
- [ ] Website loads correctly
- [ ] All assets (images, CSS, JS) load properly
- [ ] Navigation works on all pages
- [ ] Contact forms and interactive features work
- [ ] Mobile responsiveness is maintained

## 🌐 Hosting-Specific Notes

### cPanel Shared Hosting
- Use `/public_html/` for main domain
- Use `/public_html/subdomain/` for subdomains
- FTP username is usually your cPanel username

### VPS/Dedicated Servers
- Path might be `/var/www/html/` or `/home/user/public_html/`
- May need to create FTP user separately
- Check firewall settings for FTP ports

### Popular Hosting Providers
- **Hostinger**: Standard cPanel setup
- **Bluehost**: Use main cPanel credentials
- **SiteGround**: May require separate FTP account
- **GoDaddy**: Standard setup, check FTP is enabled

## 📞 Support

If you encounter issues:
1. Check the troubleshooting section above
2. Verify your hosting provider's FTP documentation
3. Contact your hosting provider's support
4. Check the [ftp-deploy package documentation](https://www.npmjs.com/package/ftp-deploy)

## 🎉 Success!

Once deployed successfully, your Jalaram Hospital website will be live at your domain. The deployment script will show:

```
🎉 Deployment completed successfully!
📊 Deployment summary:
   - Files uploaded: Multiple files
   - Server: yourdomain.com
   - Remote path: /public_html/

🌐 Your website should now be live at: http://yourdomain.com
```

Visit your website to confirm everything is working correctly!
