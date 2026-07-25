const fs = require('fs');
let content = fs.readFileSync('src/components/TransactionsView.tsx', 'utf-8');

// Add onSelectMonth to interface
content = content.replace(
  'onSelectCategory?: (category: string) => void;',
  'onSelectCategory?: (category: string) => void;\n  onSelectMonth?: (month: string) => void;'
);

// Add onSelectMonth to destructured props
content = content.replace(
  'onSelectCategory,\n  onAddTransaction,',
  'onSelectCategory,\n  onSelectMonth,\n  onAddTransaction,'
);

// Generate unique months
const monthsCode = `const allUniqueCategories = Array.from(new Set(transactions.map((tx) => tx.category)));
  const allUniqueMonths = Array.from(new Set(transactions.map((tx) => tx.date.substring(0, 7)))).sort((a, b) => b.localeCompare(a));`;

content = content.replace(
  'const allUniqueCategories = Array.from(new Set(transactions.map((tx) => tx.category)));',
  monthsCode
);

// Add Month Filter to UI
const oldSelectCode = `<select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}`;

const newSelectCode = `<select
                value={selectedMonth}
                onChange={(e) => {
                  if (onSelectMonth) {
                    onSelectMonth(e.target.value);
                  }
                }}
                className="px-3 py-2 rounded-xl text-xs font-medium bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="all">{t.viewAllMonths}</option>
                {allUniqueMonths.map((m) => {
                  const [yyyy, mm] = m.split('-');
                  const date = new Date(parseInt(yyyy), parseInt(mm) - 1, 1);
                  const monthName = date.toLocaleString(lang === "it" ? "it-IT" : lang === "de" ? "de-DE" : lang === "fr" ? "fr-FR" : lang === "es" ? "es-ES" : "en-US", { month: 'long', year: 'numeric' });
                  return <option key={m} value={m}>{monthName.charAt(0).toUpperCase() + monthName.slice(1)}</option>;
                })}
              </select>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}`;

content = content.replace(oldSelectCode, newSelectCode);

fs.writeFileSync('src/components/TransactionsView.tsx', content);
