const fs = require('fs');
let content = fs.readFileSync('src/components/DashboardView.tsx', 'utf-8');

// Insert Brush in LineChart
content = content.replace(
  '              />\n            </LineChart>',
  '              />\n              {isMultiYear && <Brush dataKey="month" height={30} stroke="#94a3b8" />}\n            </LineChart>'
);

fs.writeFileSync('src/components/DashboardView.tsx', content);
