#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

console.log("🚀 Setting up FTP deployment for Jalaram Hospital website...\n");

// Check if package.json exists
const packageJsonPath = path.join(__dirname, 'package.json');
if (!fs.existsSync(packageJsonPath)) {
  console.log("❌ package.json not found!");
  console.log("Please run this script from your project root directory.");
  process.exit(1);
}

// Read package.json
let packageJson;
try {
  packageJson = JSON.parse(fs.readFileSync(packageJsonPath, 'utf8'));
} catch (error) {
  console.log("❌ Error reading package.json:", error.message);
  process.exit(1);
}

// Add deployment scripts if they don't exist
if (!packageJson.scripts) {
  packageJson.scripts = {};
}

const scriptsToAdd = {
  "deploy": "node deploy.js",
  "deploy:build": "npm run build && npm run deploy",
  "deploy:check": "node -e \"console.log('✅ Deployment script is ready!')\""
};

let scriptsAdded = false;
for (const [scriptName, scriptCommand] of Object.entries(scriptsToAdd)) {
  if (!packageJson.scripts[scriptName]) {
    packageJson.scripts[scriptName] = scriptCommand;
    scriptsAdded = true;
    console.log(`✅ Added script: ${scriptName}`);
  } else {
    console.log(`⚠️  Script already exists: ${scriptName}`);
  }
}

// Add ftp-deploy dependency if not present
if (!packageJson.dependencies) {
  packageJson.dependencies = {};
}
if (!packageJson.devDependencies) {
  packageJson.devDependencies = {};
}

if (!packageJson.dependencies['ftp-deploy'] && !packageJson.devDependencies['ftp-deploy']) {
  packageJson.devDependencies['ftp-deploy'] = "^2.4.7";
  console.log("✅ Added ftp-deploy to devDependencies");
  scriptsAdded = true;
}

// Write updated package.json
if (scriptsAdded) {
  try {
    fs.writeFileSync(packageJsonPath, JSON.stringify(packageJson, null, 2));
    console.log("✅ Updated package.json");
  } catch (error) {
    console.log("❌ Error writing package.json:", error.message);
    process.exit(1);
  }
}

// Copy configuration template if it doesn't exist
const configPath = path.join(__dirname, 'ftp-config.js');
const exampleConfigPath = path.join(__dirname, 'ftp-config.example.js');

if (!fs.existsSync(configPath) && fs.existsSync(exampleConfigPath)) {
  try {
    fs.copyFileSync(exampleConfigPath, configPath);
    console.log("✅ Created ftp-config.js from template");
    console.log("⚠️  Please edit ftp-config.js with your actual FTP credentials");
  } catch (error) {
    console.log("❌ Error creating config file:", error.message);
  }
}

// Create .gitignore entry for config file
const gitignorePath = path.join(__dirname, '.gitignore');
const gitignoreEntry = 'ftp-config.js';

if (fs.existsSync(gitignorePath)) {
  const gitignoreContent = fs.readFileSync(gitignorePath, 'utf8');
  if (!gitignoreContent.includes(gitignoreEntry)) {
    fs.appendFileSync(gitignorePath, `\n# FTP deployment config\n${gitignoreEntry}\n`);
    console.log("✅ Added ftp-config.js to .gitignore");
  }
} else {
  fs.writeFileSync(gitignorePath, `# FTP deployment config\n${gitignoreEntry}\n`);
  console.log("✅ Created .gitignore with ftp-config.js");
}

console.log("\n🎉 FTP deployment setup complete!\n");

console.log("📋 Next steps:");
console.log("1. Install dependencies: npm install");
console.log("2. Edit ftp-config.js with your hosting credentials");
console.log("3. Build your project: npm run build");
console.log("4. Deploy to server: npm run deploy");

console.log("\n📚 Available commands:");
console.log("• npm run deploy          - Deploy built files to server");
console.log("• npm run deploy:build    - Build and deploy in one command");
console.log("• npm run deploy:check    - Check if deployment script is working");

console.log("\n🔒 Security reminders:");
console.log("• Never commit ftp-config.js to version control");
console.log("• Use strong passwords for your hosting account");
console.log("• Consider using SFTP instead of FTP for better security");

console.log("\n🌐 For Jalaram Hospital website deployment:");
console.log("• Make sure your hosting supports Node.js static files");
console.log("• Update the remoteRoot path to match your hosting structure");
console.log("• Test with a small file first before full deployment");
