const FtpDeploy = require("ftp-deploy");
const fs = require('fs');
const path = require('path');

const ftpDeploy = new FtpDeploy();

// Load FTP configuration
let config;
try {
  config = require('./ftp-config.js');
  console.log("📋 Loaded configuration from ftp-config.js");
} catch (error) {
  console.log("❌ Could not load ftp-config.js");
  process.exit(1);
}

// Enhanced configuration with better settings
const deployConfig = {
  user: config.user,
  password: config.password,
  host: config.host,
  port: config.port || 21,
  localRoot: path.join(__dirname, "dist"),
  remoteRoot: config.remoteRoot || "/public_html/",
  include: ["*", "**/*"],
  exclude: [
    "**/*.map",
    ".DS_Store",
    "Thumbs.db",
    "*.log"
  ],
  deleteRemote: false,
  forcePasv: true,
  connTimeout: 60000,
  pasvTimeout: 60000,
  keepalive: 10000
};

async function deployWithDetails() {
  console.log("🚀 Starting detailed deployment...");
  console.log("📁 Local directory:", deployConfig.localRoot);
  console.log("🌐 Remote directory:", deployConfig.remoteRoot);
  console.log("🔗 Host:", deployConfig.host);
  
  // Check local files first
  console.log("\n📂 Checking local files to upload:");
  try {
    const files = getAllFiles(deployConfig.localRoot);
    console.log(`Found ${files.length} files to upload:`);
    files.forEach(file => {
      const relativePath = path.relative(deployConfig.localRoot, file);
      console.log(`  📄 ${relativePath}`);
    });
  } catch (error) {
    console.log("❌ Error reading local files:", error.message);
    return;
  }
  
  console.log("\n🔄 Starting upload...");
  
  let uploadedCount = 0;
  let totalFiles = 0;
  
  // Event listeners
  ftpDeploy.on("uploading", function (data) {
    totalFiles++;
    console.log(`📤 [${totalFiles}] Uploading: ${data.filename}`);
  });

  ftpDeploy.on("uploaded", function (data) {
    uploadedCount++;
    console.log(`✅ [${uploadedCount}] Uploaded: ${data.filename}`);
  });

  ftpDeploy.on("log", function (data) {
    console.log(`📝 Log: ${data}`);
  });

  ftpDeploy.on("upload-error", function (data) {
    console.log(`❌ Upload error: ${data.filename} - ${data.err}`);
  });

  try {
    const result = await ftpDeploy.deploy(deployConfig);
    
    console.log("\n🎉 Deployment completed!");
    console.log(`📊 Files uploaded: ${uploadedCount}`);
    console.log(`🌐 Website should be live at: http://${config.host.replace('ftp.', '')}`);
    
    // Test the website
    console.log("\n🔍 Testing website accessibility...");
    testWebsite(config.host.replace('ftp.', ''));
    
  } catch (error) {
    console.error("\n❌ Deployment failed!");
    console.error("Error details:", error.message);
    
    if (error.message.includes("ENOENT")) {
      console.log("\n💡 The remote directory might not exist.");
      console.log("Try these remote paths:");
      console.log("• /public_html/");
      console.log("• /htdocs/");
      console.log("• /www/");
      console.log("• / (root directory)");
    }
  }
}

// Helper function to get all files recursively
function getAllFiles(dirPath, arrayOfFiles = []) {
  const files = fs.readdirSync(dirPath);

  files.forEach(function(file) {
    const fullPath = path.join(dirPath, file);
    if (fs.statSync(fullPath).isDirectory()) {
      arrayOfFiles = getAllFiles(fullPath, arrayOfFiles);
    } else {
      arrayOfFiles.push(fullPath);
    }
  });

  return arrayOfFiles;
}

// Test website function
function testWebsite(domain) {
  const https = require('https');
  const http = require('http');
  
  const testUrl = `http://${domain}`;
  console.log(`🌐 Testing: ${testUrl}`);
  
  const client = testUrl.startsWith('https') ? https : http;
  
  const req = client.get(testUrl, (res) => {
    if (res.statusCode === 200) {
      console.log(`✅ Website is accessible! Status: ${res.statusCode}`);
    } else {
      console.log(`⚠️  Website responded with status: ${res.statusCode}`);
    }
  });
  
  req.on('error', (err) => {
    console.log(`❌ Website test failed: ${err.message}`);
    console.log("💡 This might be normal if DNS hasn't propagated yet");
  });
  
  req.setTimeout(10000, () => {
    console.log("⏱️  Website test timed out (this might be normal)");
    req.destroy();
  });
}

// Check if dist directory exists
const distPath = path.join(__dirname, 'dist');
if (!fs.existsSync(distPath)) {
  console.log("❌ Build directory not found!");
  console.log("📁 Looking for:", distPath);
  console.log("\n💡 Please build your project first:");
  console.log("   npm run build");
  process.exit(1);
}

// Run deployment
deployWithDetails();
