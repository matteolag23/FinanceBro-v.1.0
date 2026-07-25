const fs = require('fs');
let content = fs.readFileSync('src/components/SavingsGoalsView.tsx', 'utf-8');

content = content.replace(
  'const percentage = Math.min(Math.round((actualSpend / target) * 100), 100);',
  'const percentage = Math.max(0, Math.min(Math.round((actualSpend / target) * 100), 100));'
);

content = content.replace(
  'const percentage = Math.min(Math.round((actualSaved / target) * 100), 100);',
  'const percentage = Math.max(0, Math.min(Math.round((actualSaved / target) * 100), 100));'
);

fs.writeFileSync('src/components/SavingsGoalsView.tsx', content);
