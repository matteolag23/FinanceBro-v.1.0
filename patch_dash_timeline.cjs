const fs = require('fs');
let content = fs.readFileSync('src/components/DashboardView.tsx', 'utf-8');

// Add timeframe state
content = content.replace(
  'const t = TRANSLATIONS[lang];',
  'const t = TRANSLATIONS[lang];\n  const [chartTimeframe, setChartTimeframe] = useState<"6m" | "1y" | "all">("1y");'
);

// Add filtered data memo
const filteredDataLogic = `  // Filter monthly data based on timeframe
  const filteredMonthlyData = useMemo(() => {
    if (chartTimeframe === "all") return monthlyData;
    const numMonths = chartTimeframe === "6m" ? 6 : 12;
    return monthlyData.length > numMonths ? monthlyData.slice(-numMonths) : monthlyData;
  }, [monthlyData, chartTimeframe]);`;

content = content.replace(
  '// Category breakdown calculation',
  filteredDataLogic + '\n\n  // Category breakdown calculation'
);

// Update BarChart header & use filtered data
const oldBarChartHeader = `<h4 className="text-base font-semibold text-slate-800 dark:text-slate-200 font-display mb-4 flex items-center gap-2">
            <TrendingUp className="w-4 h-4 text-blue-600" />
            {t.monthlyOverview}
          </h4>`;

const newBarChartHeader = `<div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
            <h4 className="text-base font-semibold text-slate-800 dark:text-slate-200 font-display flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-blue-600" />
              {t.monthlyOverview}
            </h4>
            <div className="flex items-center bg-slate-100 dark:bg-slate-800/80 p-1 rounded-xl self-start sm:self-auto border border-slate-200 dark:border-slate-700">
              <button 
                onClick={() => setChartTimeframe("6m")}
                className={\`px-3 py-1 text-xs font-medium rounded-lg transition-all \${chartTimeframe === "6m" ? "bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-sm" : "text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200"}\`}
              >
                6M
              </button>
              <button 
                onClick={() => setChartTimeframe("1y")}
                className={\`px-3 py-1 text-xs font-medium rounded-lg transition-all \${chartTimeframe === "1y" ? "bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-sm" : "text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200"}\`}
              >
                1Y
              </button>
              <button 
                onClick={() => setChartTimeframe("all")}
                className={\`px-3 py-1 text-xs font-medium rounded-lg transition-all \${chartTimeframe === "all" ? "bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-sm" : "text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200"}\`}
              >
                {t.allYears}
              </button>
            </div>
          </div>`;

content = content.replace(oldBarChartHeader, newBarChartHeader);
content = content.replace(/data=\{monthlyData\}/g, 'data={filteredMonthlyData}');

// Remove Brush
const brushCode = `<Brush 
                  dataKey="month" 
                  height={12} 
                  stroke="#cbd5e1"
                  fill="transparent"
                  tickFormatter={() => ""} 
                  travellerWidth={6}
                />`;

content = content.replace(brushCode, '');

// Clean up Recharts imports
content = content.replace(',\n  Brush,', ',');

fs.writeFileSync('src/components/DashboardView.tsx', content);
