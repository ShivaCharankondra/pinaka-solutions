const fs = require('fs');
const path = require('path');

function replaceInFile(filePath, replacements) {
  let content = fs.readFileSync(filePath, 'utf8');
  let changed = false;
  for (const [from, to] of replacements) {
    if (content.includes(from) || (from instanceof RegExp && from.test(content))) {
      content = content.replace(from, to);
      changed = true;
    }
  }
  if (changed) {
    fs.writeFileSync(filePath, content);
    console.log(`Updated ${filePath}`);
  }
}

// 1. button.tsx - rounded-md to rounded-none
replaceInFile('src/components/ui/button.tsx', [
  [/rounded-md/g, 'rounded-none'],
]);

// 2. Navbar.tsx - gradient-brand to bg-brand-navy, rounded-full to rounded-none for buttons
replaceInFile('src/components/Navbar.tsx', [
  ['gradient-brand', 'bg-brand-navy text-white'],
  ['rounded-full', 'rounded-none'], // for navbar buttons, wait let's just do targeted
]);

// Wait, doing this might be risky for the whole file. Let's just do targeted replaces.
