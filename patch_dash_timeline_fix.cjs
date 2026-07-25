const fs = require('fs');
let content = fs.readFileSync('src/components/DashboardView.tsx', 'utf-8');

const filteredDataLogic = `  // Filter monthly data based on timeframe
  const filteredMonthlyData = useMemo(() => {
    if (chartTimeframe === "all") return monthlyData;
    const numMonths = chartTimeframe === "6m" ? 6 : 12;
    return monthlyData.length > numMonths ? monthlyData.slice(-numMonths) : monthlyData;
  }, [monthlyData, chartTimeframe]);`;

content = content.replace(
  '// Aggregate category data for Pie Chart',
  filteredDataLogic + '\n\n  // Aggregate category data for Pie Chart'
);

fs.writeFileSync('src/components/DashboardView.tsx', content);
