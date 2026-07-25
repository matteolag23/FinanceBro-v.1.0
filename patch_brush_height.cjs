const fs = require('fs');
let content = fs.readFileSync('src/components/DashboardView.tsx', 'utf-8');

content = content.replace(/height=\{25\}/g, 'height={16}');

fs.writeFileSync('src/components/DashboardView.tsx', content);
