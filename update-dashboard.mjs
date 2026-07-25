import fs from 'fs';
let code = fs.readFileSync('src/components/DashboardView.tsx', 'utf-8');

// Remove states
code = code.replace(/const availableYears = useMemo.*?\n  \}, \[transactions\]\);\n\n  \/\/ Set selectedYear state.*?\n  \}, \[transactions, selectedYear\]\);\n\n  \/\/ Filter transactions for the selected year.*?\n  \}, \[transactions, selectedYear\]\);\n\n  \/\/ Calculate totals for selected year/s, '// Calculate totals for selected year');

// Replace filteredTransactions with transactions
code = code.replaceAll('filteredTransactions', 'transactions');

// Remove year selector HTML
const toRemoveHTML = `<div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white p-4 rounded-2xl border border-slate-100 shadow-sm" id="year-selector-container">
        <div>
          <h2 className="text-xl font-bold text-slate-800 font-display">
            {t.financialOverview}
          </h2>
          <p className="text-sm text-slate-500 mt-0.5">
            {lang === "it" ? "Analisi delle tue entrate e uscite" : "Analysis of your income and expenses"}
          </p>
        </div>
        <div className="flex flex-wrap gap-1.5 bg-slate-100 p-1 rounded-xl border border-slate-200/60" id="year-tabs">
          {availableYears.map((yr) => (
            <button
              key={yr}
              onClick={() => setSelectedYear(yr)}
              className={\`px-4 py-2 rounded-lg text-sm font-bold transition-all \${
                selectedYear === yr
                  ? "bg-white text-blue-600 shadow-sm"
                  : "text-slate-500 hover:text-slate-700 hover:bg-slate-200"
              }\`}
            >
              {yr}
            </button>
          ))}
        </div>
      </div>`;
code = code.replace(toRemoveHTML, '');

// Also remove the reference to selectedYear in the UI
code = code.replaceAll('{selectedYear}', '');
code = code.replaceAll('({selectedYear})', '');

// Wait, the year selector might have different formatting. Let's just use regex.
code = code.replace(/<div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white p-4 rounded-2xl border border-slate-100 shadow-sm" id="year-selector-container">[\s\S]*?<\/div>\n      <\/div>/, '');

fs.writeFileSync('src/components/DashboardView.tsx', code);
