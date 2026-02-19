// cPanel FTP Configuration for Jalaram Hospital Website
// Generated on 9/22/2025, 12:00:39 PM

module.exports = {
  // cPanel Credentials
  user: "itadmin@jalaram.co.ke",
  password: "@Brian254",
  host: "jalaram.co.ke",
  
  // Standard cPanel Settings
  port: 21,
  localRoot: __dirname + "/dist",
  remoteRoot: "/public_html/",
  
  // File Handling
  include: ["*", "**/*"],
  exclude: [
    "**/*.map",
    "node_modules/**",
    ".git/**",
    "*.log",
    ".DS_Store",
    "Thumbs.db",
    "*.md",
    "ftp-config*.js",
    "deploy*.js"
  ],
  
  // cPanel Optimized Settings
  deleteRemote: false,
  forcePasv: true,
  sftp: false
};

// Deployment target: main domain
// Site URL: https://jalaram.co.ke
