const fs = require('fs');
let content = fs.readFileSync('src/App.tsx', 'utf-8');

content = content.replace(
  '<SavingsGoalsView',
  '<SavingsGoalsView\n                categories={categories}'
);

fs.writeFileSync('src/App.tsx', content);
