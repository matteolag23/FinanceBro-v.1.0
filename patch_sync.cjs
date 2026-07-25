const fs = require('fs');
let content = fs.readFileSync('src/components/DashboardView.tsx', 'utf-8');

content = content.replace(
  '<BarChart ',
  '<BarChart syncId="monthlyCharts" '
);

content = content.replace(
  '<LineChart ',
  '<LineChart syncId="monthlyCharts" '
);

fs.writeFileSync('src/components/DashboardView.tsx', content);
