const FtpDeploy = require("ftp-deploy");
const fs = require('fs');
const path = require('path');

const ftpDeploy = new FtpDeploy();

// Load FTP configuration
let config;
try {
  // Try to load from ftp-config.js first
  config = require('./ftp-config.js');
  console.log("📋 Loaded configuration from ftp-config.js");
} catch (error) {
  // Fallback to inline configuration
  console.log("⚠️  ftp-config.js not found, using default configuration");
  console.log("💡 Copy ftp-config.example.js to ftp-config.js and update with your credentials");

  config = {
    user: "cpanel_username",           // Replace with your cPanel username
    password: "cpanel_password",       // Replace with your cPanel password
    host: "yourdomain.com",           // Replace with your domain or server IP
    port: 21,                         // FTP port (usually 21)
    localRoot: __dirname + "/dist",   // Local build directory
    remoteRoot: "/public_html/",      // Remote directory on server
    include: ["*", "**/*"],           // Upload everything
    exclude: [
      "**/*.map",                     // Exclude source maps
      "node_modules/**",              // Exclude node_modules if accidentally included
      ".git/**",                      // Exclude git files
      "*.log",                        // Exclude log files
      ".DS_Store",                    // Exclude macOS system files
      "Thumbs.db"                     // Exclude Windows system files
    ],
    deleteRemote: false,              // Set to true to delete old files (be careful!)
    forcePasv: true,                  // Force passive mode
    sftp: false,                      // Set to true if using SFTP instead of FTP
    // Connection timeout settings
    connTimeout: 60000,               // 60 seconds connection timeout
    pasvTimeout: 60000,               // 60 seconds passive timeout
    keepalive: 10000                  // Keep connection alive
  };
}

// Deploy function with better error handling and progress tracking
async function deployToServer() {
  console.log("🚀 Starting deployment to server...");
  console.log("📁 Local directory:", config.localRoot);
  console.log("🌐 Remote directory:", config.remoteRoot);
  console.log("🔗 Host:", config.host);
  
  try {
    // Event listeners for deployment progress
    ftpDeploy.on("uploading", function (data) {
      console.log("📤 Uploading:", data.filename);
    });

    ftpDeploy.on("uploaded", function (data) {
      console.log("✅ Uploaded:", data.filename);
    });

    ftpDeploy.on("log", function (data) {
      console.log("📝 Log:", data);
    });

    // Start deployment
    const result = await ftpDeploy.deploy(config);
    
    console.log("🎉 Deployment completed successfully!");
    console.log("📊 Deployment summary:");
    console.log("   - Files uploaded:", result.length || "Multiple files");
    console.log("   - Server:", config.host);
    console.log("   - Remote path:", config.remoteRoot);
    console.log("\n🌐 Your website should now be live at: http://" + config.host.replace('cpanel_username.', ''));
    
  } catch (error) {
    console.error("❌ Deployment failed!");
    console.error("Error details:", error.message);
    
    // Common error solutions
    if (error.message.includes("ENOTFOUND")) {
      console.log("\n💡 Possible solutions:");
      console.log("   - Check if the host/domain is correct");
      console.log("   - Verify your internet connection");
    } else if (error.message.includes("530")) {
      console.log("\n💡 Possible solutions:");
      console.log("   - Check your username and password");
      console.log("   - Verify FTP access is enabled in cPanel");
    } else if (error.message.includes("ENOENT")) {
      console.log("\n💡 Possible solutions:");
      console.log("   - Make sure you've built the project first: npm run build");
      console.log("   - Check if the /dist directory exists");
    }
    
    process.exit(1);
  }
}

// Check if dist directory exists before deploying

const distPath = path.join(__dirname, 'dist');
if (!fs.existsSync(distPath)) {
  console.log("❌ Build directory not found!");
  console.log("📁 Looking for:", distPath);
  console.log("\n💡 Please build your project first:");
  console.log("   npm run build");
  console.log("   or");
  console.log("   yarn build");
  process.exit(1);
}

// Run deployment
deployToServer();
