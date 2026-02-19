const fs = require('fs');
const path = require('path');

// Fix absolute paths in index.html to relative paths
function fixPaths() {
  const indexPath = path.join(__dirname, 'dist', 'index.html');
  
  if (!fs.existsSync(indexPath)) {
    console.log('❌ dist/index.html not found. Run npm run build first.');
    return;
  }
  
  let content = fs.readFileSync(indexPath, 'utf8');
  
  // Replace absolute paths with relative paths
  content = content.replace(/href="\/assets\//g, 'href="./assets/');
  content = content.replace(/src="\/assets\//g, 'src="./assets/');
  
  fs.writeFileSync(indexPath, content);
  
  console.log('✅ Fixed asset paths in index.html');
  console.log('   Changed /assets/ to ./assets/');
  console.log('   Your build is now ready for any hosting location!');
}

fixPaths();
