const fs = require('fs');
let content = fs.readFileSync('src/App.tsx', 'utf-8');

content = content.replace(
  /return \(\s*\{\/\* Landscape blocker for mobile \*\/\}/,
  'return (\n    <>\n      {/* Landscape blocker for mobile */}'
);

fs.writeFileSync('src/App.tsx', content);
