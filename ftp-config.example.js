// FTP Configuration Template
// Copy this file to ftp-config.js and update with your actual credentials
// DO NOT commit ftp-config.js to version control for security!

module.exports = {
  // === REQUIRED SETTINGS ===
  user: "your_cpanel_username",      // Your cPanel username
  password: "your_cpanel_password",  // Your cPanel password  
  host: "yourdomain.com",           // Your domain or server IP address
  
  // === OPTIONAL SETTINGS ===
  port: 21,                         // FTP port (21 for FTP, 22 for SFTP)
  localRoot: __dirname + "/dist",   // Local build directory (Vite uses /dist)
  remoteRoot: "/public_html/",      // Remote directory on your server
  
  // File inclusion/exclusion
  include: ["*", "**/*"],           // Include all files and subdirectories
  exclude: [
    "**/*.map",                     // Exclude source maps (optional)
    "node_modules/**",              // Exclude node_modules
    ".git/**",                      // Exclude git files
    "*.log",                        // Exclude log files
    ".DS_Store",                    // Exclude macOS system files
    "Thumbs.db"                     // Exclude Windows system files
  ],
  
  // Deployment options
  deleteRemote: false,              // WARNING: Set to true to delete existing files
  forcePasv: true,                  // Force passive mode (recommended)
  sftp: false,                      // Set to true if using SFTP instead of FTP
  
  // === COMMON HOSTING CONFIGURATIONS ===
  
  // For shared hosting (most common):
  // remoteRoot: "/public_html/"
  
  // For subdomain deployment:
  // remoteRoot: "/public_html/subdomain/"
  
  // For subfolder deployment:
  // remoteRoot: "/public_html/folder-name/"
  
  // === SECURITY NOTES ===
  // 1. Never commit your actual credentials to version control
  // 2. Use environment variables for sensitive data in production
  // 3. Consider using SFTP (sftp: true) for better security
  // 4. Enable two-factor authentication on your hosting account
};

// === ENVIRONMENT VARIABLES EXAMPLE ===
// You can also use environment variables for security:
/*
module.exports = {
  user: process.env.FTP_USER,
  password: process.env.FTP_PASSWORD,
  host: process.env.FTP_HOST,
  // ... other settings
};
*/

// === HOSTING-SPECIFIC EXAMPLES ===

// cPanel/Shared Hosting:
/*
{
  user: "username",
  password: "password",
  host: "yourdomain.com",
  remoteRoot: "/public_html/"
}
*/

// Subdomain on cPanel:
/*
{
  user: "username", 
  password: "password",
  host: "yourdomain.com",
  remoteRoot: "/public_html/subdomain/"
}
*/

// VPS/Dedicated Server:
/*
{
  user: "ftpuser",
  password: "password", 
  host: "server-ip-address",
  remoteRoot: "/var/www/html/"
}
*/
