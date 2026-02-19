const FtpDeploy = require("ftp-deploy");

// Load your FTP configuration
let config;
try {
  config = require('./ftp-config.js');
  console.log("📋 Loaded configuration from ftp-config.js");
} catch (error) {
  console.log("❌ Could not load ftp-config.js");
  console.log("Please make sure ftp-config.js exists with your credentials");
  process.exit(1);
}

console.log("🔍 Testing FTP connection to:", config.host);
console.log("👤 Username:", config.user);
console.log("🔌 Port:", config.port || 21);

// Test different connection configurations
const testConfigs = [
  {
    name: "Standard FTP",
    config: {
      ...config,
      port: 21,
      forcePasv: true,
      connTimeout: 30000,
      pasvTimeout: 30000
    }
  },
  {
    name: "FTP with longer timeout",
    config: {
      ...config,
      port: 21,
      forcePasv: true,
      connTimeout: 60000,
      pasvTimeout: 60000
    }
  },
  {
    name: "FTP Active Mode",
    config: {
      ...config,
      port: 21,
      forcePasv: false,
      connTimeout: 30000
    }
  },
  {
    name: "Alternative FTP Port",
    config: {
      ...config,
      port: 2121,
      forcePasv: true,
      connTimeout: 30000
    }
  }
];

async function testConnection(testConfig) {
  console.log(`\n🧪 Testing: ${testConfig.name}`);
  console.log(`   Host: ${testConfig.config.host}:${testConfig.config.port}`);
  console.log(`   Passive Mode: ${testConfig.config.forcePasv}`);
  
  const ftpDeploy = new FtpDeploy();
  
  return new Promise((resolve) => {
    const timeout = setTimeout(() => {
      console.log(`   ❌ Timeout after 30 seconds`);
      resolve(false);
    }, 30000);

    // Test with minimal file upload
    const testConf = {
      ...testConfig.config,
      localRoot: __dirname,
      remoteRoot: testConfig.config.remoteRoot,
      include: ["package.json"], // Just upload package.json as test
      deleteRemote: false
    };

    ftpDeploy.deploy(testConf)
      .then(() => {
        clearTimeout(timeout);
        console.log(`   ✅ Connection successful!`);
        resolve(true);
      })
      .catch((error) => {
        clearTimeout(timeout);
        console.log(`   ❌ Failed: ${error.message}`);
        resolve(false);
      });
  });
}

async function runTests() {
  console.log("🚀 Starting FTP connection tests...\n");
  
  let successfulConfig = null;
  
  for (const testConfig of testConfigs) {
    const success = await testConnection(testConfig);
    if (success && !successfulConfig) {
      successfulConfig = testConfig;
      break; // Stop at first successful connection
    }
  }
  
  console.log("\n" + "=".repeat(50));
  
  if (successfulConfig) {
    console.log("🎉 Found working configuration!");
    console.log("✅ Use these settings in your ftp-config.js:");
    console.log(JSON.stringify(successfulConfig.config, null, 2));
  } else {
    console.log("❌ All connection tests failed!");
    console.log("\n💡 Troubleshooting suggestions:");
    console.log("1. Check if FTP is enabled in your cPanel");
    console.log("2. Verify your username and password");
    console.log("3. Try using your server's IP address instead of domain");
    console.log("4. Contact your hosting provider about FTP access");
    console.log("5. Check if your hosting uses a non-standard FTP port");
    
    console.log("\n🔧 Alternative solutions:");
    console.log("• Try SFTP instead (set sftp: true, port: 22)");
    console.log("• Use cPanel File Manager for manual upload");
    console.log("• Check if your hosting supports Git deployment");
  }
}

// Run the tests
runTests().catch(console.error);
