const fs = require('fs');
let content = fs.readFileSync('src/components/DashboardView.tsx', 'utf-8');

// Extract isMultiYear
content = content.replace(
  'const t = TRANSLATIONS[lang];\n  const [chartTimeframe, setChartTimeframe] = useState<"6m" | "1y" | "all">("1y");',
  'const t = TRANSLATIONS[lang];\n  const [chartTimeframe, setChartTimeframe] = useState<"6m" | "1y" | "all">("1y");\n\n  const isMultiYear = useMemo(() => {\n    const years = new Set(transactions.map((t) => new Date(t.date).getFullYear()));\n    return years.size > 1;\n  }, [transactions]);'
);

content = content.replace(
  'const isMultiYear = years.size > 1;',
  '// isMultiYear extracted'
);

// Conditionally render filters
const oldFilters = `<div className="flex items-center bg-slate-100 dark:bg-slate-800/80 p-1 rounded-xl self-start sm:self-auto border border-slate-200 dark:border-slate-700">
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
            </div>`;

const newFilters = `{isMultiYear && (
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

content = content.replace(oldFilters, newFilters);

fs.writeFileSync('src/components/DashboardView.tsx', content);
