const fs = require('fs');
let content = fs.readFileSync('src/App.tsx', 'utf-8');

content = content.replace(
  '{/* Landscape blocker for mobile */}\n    {/* Landscape blocker for mobile */}',
  '{/* Landscape blocker for mobile */}'
);

fs.writeFileSync('src/App.tsx', content);
