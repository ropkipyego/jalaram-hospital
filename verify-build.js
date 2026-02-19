const fs = require('fs');
const path = require('path');

// Colors for console output
const colors = {
  reset: '\x1b[0m',
  green: '\x1b[32m',
  red: '\x1b[31m',
  yellow: '\x1b[33m',
  cyan: '\x1b[36m'
};

const log = (message, color = 'reset') => {
  console.log(`${colors[color]}${message}${colors.reset}`);
};

function verifyBuild() {
  const distPath = path.join(__dirname, 'dist');
  
  log('🔍 Verifying Build for cPanel Deployment...', 'cyan');
  log('', 'reset');
  
  // Check if dist directory exists
  if (!fs.existsSync(distPath)) {
    log('❌ Build directory (dist/) not found!', 'red');
    log('Run: npm run build', 'yellow');
    return false;
  }
  
  // Required files for React SPA
  const requiredFiles = [
    'index.html',
    '.htaccess'
  ];
  
  // Check required files
  let allFilesPresent = true;
  
  log('📋 Checking Required Files:', 'cyan');
  requiredFiles.forEach(file => {
    const filePath = path.join(distPath, file);
    if (fs.existsSync(filePath)) {
      log(`✅ ${file}`, 'green');
    } else {
      log(`❌ ${file} - MISSING!`, 'red');
      allFilesPresent = false;
    }
  });
  
  log('', 'reset');
  
  // Check assets directory
  const assetsPath = path.join(distPath, 'assets');
  if (fs.existsSync(assetsPath)) {
    const assetFiles = fs.readdirSync(assetsPath);
    const cssFiles = assetFiles.filter(f => f.endsWith('.css'));
    const jsFiles = assetFiles.filter(f => f.endsWith('.js'));
    
    log('📁 Assets Directory:', 'cyan');
    log(`✅ CSS files: ${cssFiles.length}`, 'green');
    log(`✅ JS files: ${jsFiles.length}`, 'green');
    log(`✅ Total assets: ${assetFiles.length}`, 'green');
  } else {
    log('❌ Assets directory missing!', 'red');
    allFilesPresent = false;
  }
  
  log('', 'reset');
  
  // Check .htaccess content
  const htaccessPath = path.join(distPath, '.htaccess');
  if (fs.existsSync(htaccessPath)) {
    const htaccessContent = fs.readFileSync(htaccessPath, 'utf8');
    if (htaccessContent.includes('RewriteEngine On') && htaccessContent.includes('index.html')) {
      log('✅ .htaccess properly configured for React SPA', 'green');
    } else {
      log('⚠️  .htaccess may not be properly configured', 'yellow');
    }
  }
  
  // Count total files
  function countFiles(dir) {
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
  }
  
  const totalFiles = countFiles(distPath);
  log('📊 Build Summary:', 'cyan');
  log(`   Total files: ${totalFiles}`, 'reset');
  log(`   Build size: ${(getDirSize(distPath) / 1024 / 1024).toFixed(2)} MB`, 'reset');
  
  log('', 'reset');
  
  if (allFilesPresent) {
    log('🎉 Build verification successful!', 'green');
    log('Your website is ready for cPanel deployment.', 'reset');
    log('', 'reset');
    log('🚀 Deploy with:', 'cyan');
    log('   npm run deploy:cpanel:build', 'yellow');
    return true;
  } else {
    log('❌ Build verification failed!', 'red');
    log('Please fix the missing files and rebuild.', 'yellow');
    return false;
  }
}

function getDirSize(dirPath) {
  let size = 0;
  const files = fs.readdirSync(dirPath);
  
  for (const file of files) {
    const filePath = path.join(dirPath, file);
    const stats = fs.statSync(filePath);
    
    if (stats.isDirectory()) {
      size += getDirSize(filePath);
    } else {
      size += stats.size;
    }
  }
  
  return size;
}

// Run verification
verifyBuild();
