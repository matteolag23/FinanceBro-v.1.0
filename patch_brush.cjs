const fs = require('fs');
let content = fs.readFileSync('src/components/DashboardView.tsx', 'utf-8');

const defaultStartIndex = 'Math.max(0, monthlyData.length - 12)';

content = content.replace(
  '{isMultiYear && <Brush dataKey="month" height={30} stroke="#94a3b8" />}',
  `{isMultiYear && (
                  <Brush 
                    dataKey="month" 
                    height={25} 
                    stroke="#cbd5e1" 
                    fill="transparent"
                    startIndex={Math.max(0, monthlyData.length - 12)}
                    tickFormatter={() => ''} 
                  />
                )}`
);

content = content.replace(
  '{isMultiYear && <Brush dataKey="month" height={30} stroke="#94a3b8" />}',
  `{isMultiYear && (
                <Brush 
                  dataKey="month" 
                  height={25} 
                  stroke="#cbd5e1" 
                  fill="transparent"
                  startIndex={Math.max(0, monthlyData.length - 12)}
                  tickFormatter={() => ''} 
                />
              )}`
);

fs.writeFileSync('src/components/DashboardView.tsx', content);
