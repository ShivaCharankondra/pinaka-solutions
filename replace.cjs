const fs = require('fs');
const path = require('path');

function walk(dir, callback) {
  fs.readdirSync(dir).forEach(f => {
    let dirPath = path.join(dir, f);
    let isDirectory = fs.statSync(dirPath).isDirectory();
    isDirectory ? walk(dirPath, callback) : callback(path.join(dir, f));
  });
}

walk('src/components', (filePath) => {
  if (filePath.endsWith('.tsx')) {
    let content = fs.readFileSync(filePath, 'utf8');
    let changed = false;
    
    if (content.includes('rounded-full')) {
      content = content.replace(/rounded-full/g, 'rounded-none');
      changed = true;
    }
    
    if (content.includes('rounded-md')) {
      content = content.replace(/rounded-md/g, 'rounded-none');
      changed = true;
    }
    
    if (content.includes('rounded-lg')) {
      content = content.replace(/rounded-lg/g, 'rounded-none');
      changed = true;
    }
    
    if (content.includes('gradient-brand')) {
      content = content.replace(/gradient-brand/g, 'bg-brand-navy text-white');
      changed = true;
    }
    
    if (content.includes('bg-gradient-to-r')) {
      // simpler replacement for specific gradients
      content = content.replace(/bg-gradient-to-r from-\[?[a-zA-Z0-9_().#,-]+\]? to-\[?[a-zA-Z0-9_().#,-]+\]?/g, 'bg-brand-navy text-white');
      changed = true;
    }
    
    if (changed) {
      fs.writeFileSync(filePath, content);
      console.log(`Updated ${filePath}`);
    }
  }
});
