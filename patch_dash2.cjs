const fs = require('fs');
let content = fs.readFileSync('src/components/DashboardView.tsx', 'utf-8');

// Add Brush import
content = content.replace(
  '  LineChart,\n  Line,\n} from "recharts";',
  '  LineChart,\n  Line,\n  Brush,\n} from "recharts";'
);

// Remove chartTimeframe state
content = content.replace(
  'const [chartTimeframe, setChartTimeframe] = useState<"6m" | "1y" | "all">("1y");',
  ''
);

// Replace filteredMonthlyData logic
const filteredDataLogic = `  // Filter monthly data based on timeframe
  const filteredMonthlyData = useMemo(() => {
    if (chartTimeframe === "all") return monthlyData;
    const numMonths = chartTimeframe === "6m" ? 6 : 12;
    return monthlyData.length > numMonths ? monthlyData.slice(-numMonths) : monthlyData;
  }, [monthlyData, chartTimeframe]);`;

content = content.replace(filteredDataLogic, '');

// Remove the filters UI
const filtersUI = `{isMultiYear && (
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
            )}`;

content = content.replace(filtersUI, '');

// Change BarChart data prop and add Brush if multi year
content = content.replace(
  '<BarChart \n                data={filteredMonthlyData}',
  '<BarChart \n                data={monthlyData}'
);

content = content.replace(
  '<BarChart\n                data={filteredMonthlyData}',
  '<BarChart\n                data={monthlyData}'
);

// Need to find exactly how the data prop is written
fs.writeFileSync('src/components/DashboardView.tsx', content);
