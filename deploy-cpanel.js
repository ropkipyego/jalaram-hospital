const FtpDeploy = require('ftp-deploy');
const fs = require('fs');
const path = require('path');

// Colors for console output
const colors = {
  reset: '\x1b[0m',
  bright: '\x1b[1m',
  red: '\x1b[31m',
  green: '\x1b[32m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m',
  magenta: '\x1b[35m',
  cyan: '\x1b[36m'
};

const log = (message, color = 'reset') => {
  console.log(`${colors[color]}${message}${colors.reset}`);
};

async function deployCPanel() {
  const ftpDeploy = new FtpDeploy();
  
  try {
    // Check if build directory exists
    const distPath = path.join(__dirname, 'dist');
    if (!fs.existsSync(distPath)) {
      log('❌ Build directory not found. Running build first...', 'yellow');
      const { execSync } = require('child_process');
      execSync('npm run build', { stdio: 'inherit' });
    }

    // Load FTP configuration
    let config;
    try {
      config = require('./ftp-config.js');
    } catch (error) {
      log('❌ FTP configuration file not found!', 'red');
      log('Please create ftp-config.js with your cPanel credentials.', 'yellow');
      log('See CPANEL_DEPLOYMENT_GUIDE.md for instructions.', 'cyan');
      process.exit(1);
    }

    // Validate required configuration
    if (!config.user || !config.password || !config.host) {
      log('❌ Missing required FTP credentials!', 'red');
      log('Please update ftp-config.js with your cPanel details:', 'yellow');
      log('- user: Your cPanel username', 'cyan');
      log('- password: Your cPanel password', 'cyan');
      log('- host: Your domain name', 'cyan');
      process.exit(1);
    }

    // cPanel-optimized configuration
    const cPanelConfig = {
      user: config.user,
      password: config.password,
      host: config.host,
      port: config.port || 21,
      localRoot: config.localRoot || path.join(__dirname, 'dist'),
      remoteRoot: config.remoteRoot || '/public_html/',
      include: config.include || ['*', '**/*'],
      exclude: config.exclude || [
        '**/*.map',
        'node_modules/**',
        '.git/**',
        '*.log',
        '.DS_Store',
        'Thumbs.db'
      ],
      deleteRemote: config.deleteRemote || false,
      forcePasv: true, // Required for most cPanel hosting
      sftp: false      // cPanel typically uses FTP, not SFTP
    };

    log('🚀 Starting cPanel Deployment...', 'bright');
    log('', 'reset');
    
    // Display configuration (without password)
    log('📋 Deployment Configuration:', 'cyan');
    log(`   Host: ${cPanelConfig.host}`, 'reset');
    log(`   User: ${cPanelConfig.user}`, 'reset');
    log(`   Remote: ${cPanelConfig.remoteRoot}`, 'reset');
    log(`   Local: ${cPanelConfig.localRoot}`, 'reset');
    log('', 'reset');

    // Count files to upload
    const countFiles = (dir) => {
      let count = 0;
      const files = fs.readdirSync(dir);
      for (const file of files) {
        const filePath = path.join(dir, file);
        if (fs.statSync(filePath).isDirectory()) {
          count += countFiles(filePath);
        } else {
          count++;
        }
      }
      return count;
    };

    const totalFiles = countFiles(cPanelConfig.localRoot);
    log(`📁 Found ${totalFiles} files to upload`, 'blue');
    log('', 'reset');

    // Set up progress tracking
    let uploadedFiles = 0;
    
    ftpDeploy.on('uploading', (data) => {
      uploadedFiles++;
      const percentage = Math.round((uploadedFiles / totalFiles) * 100);
      const progressBar = '█'.repeat(Math.floor(percentage / 5)) + '░'.repeat(20 - Math.floor(percentage / 5));
      process.stdout.write(`\r📤 [${progressBar}] ${percentage}% - ${data.filename}`);
    });

    ftpDeploy.on('uploaded', (data) => {
      // Clear the progress line and show completion
      process.stdout.write(`\r✅ Uploaded: ${data.filename}${' '.repeat(50)}\n`);
    });

    ftpDeploy.on('log', (data) => {
      if (data.includes('error') || data.includes('Error')) {
        log(`❌ ${data}`, 'red');
      }
    });

    // Start deployment
    const startTime = Date.now();
    await ftpDeploy.deploy(cPanelConfig);
    const endTime = Date.now();
    const duration = ((endTime - startTime) / 1000).toFixed(2);

    log('', 'reset');
    log('🎉 Deployment Completed Successfully!', 'green');
    log('', 'reset');
    log('📊 Deployment Summary:', 'cyan');
    log(`   Files uploaded: ${uploadedFiles}`, 'reset');
    log(`   Duration: ${duration} seconds`, 'reset');
    log(`   Target: ${cPanelConfig.host}${cPanelConfig.remoteRoot}`, 'reset');
    log('', 'reset');

    // Determine site URL
    let siteUrl = `https://${cPanelConfig.host}`;
    if (cPanelConfig.remoteRoot !== '/public_html/') {
      const folder = cPanelConfig.remoteRoot.replace('/public_html/', '').replace('/', '');
      if (folder) {
        siteUrl += `/${folder}`;
      }
    }

    log('🌐 Your website is now live!', 'bright');
    log(`   URL: ${siteUrl}`, 'green');
    log('', 'reset');
    
    log('🔍 Next Steps:', 'yellow');
    log('   1. Visit your website to verify it works', 'reset');
    log('   2. Test all pages and functionality', 'reset');
    log('   3. Test appointment booking form', 'reset');
    log('   4. Check mobile responsiveness', 'reset');
    log('', 'reset');

    log('💡 Tips:', 'magenta');
    log('   - Clear browser cache if you see old content', 'reset');
    log('   - Check cPanel File Manager to verify files uploaded', 'reset');
    log('   - Monitor cPanel error logs if issues occur', 'reset');
    log('', 'reset');

  } catch (error) {
    log('', 'reset');
    log('❌ Deployment Failed!', 'red');
    log('', 'reset');
    
    if (error.message.includes('ENOTFOUND')) {
      log('🔍 Connection Error:', 'yellow');
      log('   - Check your host/domain name in ftp-config.js', 'reset');
      log('   - Verify your internet connection', 'reset');
      log('   - Try using your server IP instead of domain', 'reset');
    } else if (error.message.includes('530')) {
      log('🔍 Authentication Error:', 'yellow');
      log('   - Check your username and password in ftp-config.js', 'reset');
      log('   - Verify FTP is enabled in your cPanel', 'reset');
      log('   - Contact your hosting provider if needed', 'reset');
    } else if (error.message.includes('550')) {
      log('🔍 Permission Error:', 'yellow');
      log('   - Check the remote directory path in ftp-config.js', 'reset');
      log('   - Verify folder permissions in cPanel File Manager', 'reset');
      log('   - Ensure the target directory exists', 'reset');
    } else {
      log('🔍 Error Details:', 'yellow');
      log(`   ${error.message}`, 'reset');
    }
    
    log('', 'reset');
    log('📚 For help, check:', 'cyan');
    log('   - CPANEL_DEPLOYMENT_GUIDE.md', 'reset');
    log('   - Your hosting provider documentation', 'reset');
    log('   - cPanel error logs', 'reset');
    
    process.exit(1);
  }
}

// Run deployment
deployCPanel();
