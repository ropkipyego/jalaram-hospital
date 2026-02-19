// cPanel FTP Configuration for Jalaram Hospital Website
// Copy this to ftp-config.js and update with your actual credentials

module.exports = {
  // === YOUR CPANEL CREDENTIALS ===
  user: "your-cpanel-username",        // Your cPanel username (usually domain-based)
  password: "your-cpanel-password",    // Your cPanel password
  host: "jalaram.co.ke",               // Your domain name
  
  // === CPANEL STANDARD SETTINGS ===
  port: 21,                            // Standard FTP port for cPanel
  localRoot: __dirname + "/dist",      // Local build directory
  remoteRoot: "/public_html/",         // Main domain directory
  
  // === FILE HANDLING ===
  include: [
    "*",                               // Include all files
    "**/*",                            // Include all subdirectories
    ".*",                              // Include hidden files (like .htaccess)
    "**/.*"                            // Include hidden files in subdirectories
  ],
  exclude: [
    "**/*.map",                        // Exclude source maps (optional)
    "node_modules/**",                 // Exclude node_modules
    ".git/**",                         // Exclude git files
    "*.log",                           // Exclude log files
    ".DS_Store",                       // Exclude macOS system files
    "Thumbs.db",                       // Exclude Windows system files
    "*.md",                            // Exclude markdown files
    "ftp-config*.js",                  // Exclude FTP config files
    "deploy*.js"                       // Exclude deployment scripts
  ],
  
  // === CPANEL OPTIMIZED SETTINGS ===
  deleteRemote: false,                 // Keep existing files (set to true for clean deploy)
  forcePasv: true,                     // Required for most shared hosting
  sftp: false,                         // Use FTP (not SFTP) for cPanel
  
  // === DEPLOYMENT OPTIONS ===
  
  // For main domain (jalaram.co.ke):
  // remoteRoot: "/public_html/"
  
  // For subdomain (hospital.jalaram.co.ke):
  // remoteRoot: "/public_html/hospital/"
  
  // For subfolder (jalaram.co.ke/hospital):
  // remoteRoot: "/public_html/hospital/"
  
  // For addon domain:
  // remoteRoot: "/public_html/addondomain.com/"
};

// === QUICK SETUP GUIDE ===
/*
1. Get your cPanel credentials:
   - Login to your hosting control panel
   - Find FTP accounts or File Manager
   - Note your username, password, and domain

2. Update this file:
   - Replace "your-cpanel-username" with your actual username
   - Replace "your-cpanel-password" with your actual password
   - Replace "jalaram.co.ke" with your actual domain

3. Choose deployment location:
   - Main domain: "/public_html/"
   - Subdomain: "/public_html/subdomain-name/"
   - Subfolder: "/public_html/folder-name/"

4. Save as ftp-config.js (remove -cpanel from filename)

5. Deploy:
   npm run deploy:cpanel:build
*/

// === SECURITY REMINDER ===
/*
⚠️  IMPORTANT SECURITY NOTES:
- Never commit ftp-config.js to version control
- Use strong passwords
- Enable 2FA on your cPanel account
- Consider using environment variables for production
*/
