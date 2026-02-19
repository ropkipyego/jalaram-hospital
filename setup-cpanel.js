const fs = require('fs');
const path = require('path');
const readline = require('readline');

// Colors for console output
const colors = {
  reset: '\x1b[0m',
  bright: '\x1b[1m',
  red: '\x1b[31m',
  green: '\x1b[32m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m',
  cyan: '\x1b[36m'
};

const log = (message, color = 'reset') => {
  console.log(`${colors[color]}${message}${colors.reset}`);
};

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

const question = (prompt) => {
  return new Promise((resolve) => {
    rl.question(prompt, resolve);
  });
};

async function setupCPanel() {
  log('🏥 Jalaram Hospital - cPanel Deployment Setup', 'bright');
  log('', 'reset');
  
  // Check if ftp-config.js already exists
  const configPath = path.join(__dirname, 'ftp-config.js');
  if (fs.existsSync(configPath)) {
    log('⚠️  ftp-config.js already exists!', 'yellow');
    const overwrite = await question('Do you want to overwrite it? (y/N): ');
    if (overwrite.toLowerCase() !== 'y') {
      log('Setup cancelled. Your existing configuration is preserved.', 'cyan');
      rl.close();
      return;
    }
  }

  log('Please provide your cPanel hosting details:', 'cyan');
  log('(You can find these in your hosting control panel)', 'reset');
  log('', 'reset');

  // Collect user input
  const username = await question('cPanel Username: ');
  const password = await question('cPanel Password: ');
  const domain = await question('Domain Name (e.g., jalaram.co.ke): ');
  
  log('', 'reset');
  log('Where do you want to deploy your website?', 'cyan');
  log('1. Main domain (jalaram.co.ke)', 'reset');
  log('2. Subdomain (hospital.jalaram.co.ke)', 'reset');
  log('3. Subfolder (jalaram.co.ke/hospital)', 'reset');
  
  const deployType = await question('Choose option (1-3): ');
  
  let remoteRoot = '/public_html/';
  let deployDescription = 'main domain';
  
  if (deployType === '2') {
    const subdomain = await question('Subdomain name (e.g., hospital): ');
    remoteRoot = `/public_html/${subdomain}/`;
    deployDescription = `subdomain (${subdomain}.${domain})`;
  } else if (deployType === '3') {
    const folder = await question('Folder name (e.g., hospital): ');
    remoteRoot = `/public_html/${folder}/`;
    deployDescription = `subfolder (${domain}/${folder})`;
  }

  // Generate configuration
  const config = `// cPanel FTP Configuration for Jalaram Hospital Website
// Generated on ${new Date().toLocaleString()}

module.exports = {
  // cPanel Credentials
  user: "${username}",
  password: "${password}",
  host: "${domain}",
  
  // Standard cPanel Settings
  port: 21,
  localRoot: __dirname + "/dist",
  remoteRoot: "${remoteRoot}",
  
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

// Deployment target: ${deployDescription}
// Site URL: https://${domain}${remoteRoot === '/public_html/' ? '' : remoteRoot.replace('/public_html/', '').replace('/', '')}
`;

  // Write configuration file
  fs.writeFileSync(configPath, config);
  
  log('', 'reset');
  log('✅ Configuration created successfully!', 'green');
  log('', 'reset');
  
  log('📋 Setup Summary:', 'cyan');
  log(`   Host: ${domain}`, 'reset');
  log(`   Username: ${username}`, 'reset');
  log(`   Deploy to: ${deployDescription}`, 'reset');
  log(`   Remote path: ${remoteRoot}`, 'reset');
  log('', 'reset');
  
  // Determine site URL
  let siteUrl = `https://${domain}`;
  if (remoteRoot !== '/public_html/') {
    const folder = remoteRoot.replace('/public_html/', '').replace('/', '');
    if (folder) {
      siteUrl += `/${folder}`;
    }
  }
  
  log('🌐 Your site will be available at:', 'bright');
  log(`   ${siteUrl}`, 'green');
  log('', 'reset');
  
  log('🚀 Ready to deploy!', 'yellow');
  log('Run these commands:', 'cyan');
  log('', 'reset');
  log('   npm run deploy:cpanel:build    # Build and deploy', 'bright');
  log('   npm run deploy:test           # Test connection first', 'reset');
  log('', 'reset');
  
  log('⚠️  Security Reminder:', 'yellow');
  log('   - Never commit ftp-config.js to version control', 'reset');
  log('   - Keep your credentials secure', 'reset');
  log('   - Enable 2FA on your cPanel account', 'reset');
  
  rl.close();
}

// Run setup
setupCPanel().catch(error => {
  log('❌ Setup failed:', 'red');
  log(error.message, 'reset');
  rl.close();
  process.exit(1);
});
