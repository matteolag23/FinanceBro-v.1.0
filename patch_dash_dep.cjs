const fs = require('fs');
let content = fs.readFileSync('src/components/DashboardView.tsx', 'utf-8');

content = content.replace(
  '// isMultiYear extracted',
  'const isMultiYear = years.size > 1;'
);

fs.writeFileSync('src/components/DashboardView.tsx', content);
