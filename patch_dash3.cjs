const fs = require('fs');
let content = fs.readFileSync('src/components/DashboardView.tsx', 'utf-8');

// Replace remaining filteredMonthlyData
content = content.replace(/filteredMonthlyData/g, 'monthlyData');

// Insert Brush in BarChart
content = content.replace(
  '              </BarChart>',
  '                {isMultiYear && <Brush dataKey="month" height={30} stroke="#94a3b8" />}\n              </BarChart>'
);

// Insert Brush in LineChart
content = content.replace(
  '              </LineChart>',
  '                {isMultiYear && <Brush dataKey="month" height={30} stroke="#94a3b8" />}\n              </LineChart>'
);

fs.writeFileSync('src/components/DashboardView.tsx', content);
