import fs from 'fs';
let code = fs.readFileSync('src/App.tsx', 'utf-8');

const yearSelectorHTML = `
          <div className="flex flex-wrap gap-1.5 bg-slate-100 dark:bg-slate-800 p-1 rounded-xl border border-slate-200/60 dark:border-slate-700 mx-4">
            <button
              onClick={() => setSelectedYear("all")}
              className={\`px-3 py-1.5 rounded-lg text-xs font-bold transition-all \${
                selectedYear === "all"
                  ? "bg-white dark:bg-slate-900 text-blue-600 dark:text-blue-400 shadow-sm"
                  : "text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700"
              }\`}
            >
              {lang === "it" ? "Tutti gli anni" : "All Years"}
            </button>
            {availableYears.map((yr) => (
              <button
                key={yr}
                onClick={() => setSelectedYear(yr)}
                className={\`px-3 py-1.5 rounded-lg text-xs font-bold transition-all \${
                  selectedYear === yr
                    ? "bg-white dark:bg-slate-900 text-blue-600 dark:text-blue-400 shadow-sm"
                    : "text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700"
                }\`}
              >
                {yr}
              </button>
            ))}
          </div>
`;

// Insert into Desktop Header
code = code.replace(
  '<h2 className="text-lg font-semibold text-slate-800 dark:text-slate-200 font-display">\n            {lang === "it" ? "Bentornato, Matteo" : "Welcome back, Matteo"}\n          </h2>',
  `<div className="flex items-center gap-4">
            <h2 className="text-lg font-semibold text-slate-800 dark:text-slate-200 font-display">
              {lang === "it" ? "Bentornato, Matteo" : "Welcome back, Matteo"}
            </h2>
            ${yearSelectorHTML}
          </div>`
);

// We should also remove dark mode classes for header
code = code.replace(
  'className="hidden md:flex h-16 bg-white border-b border-slate-200/80 items-center justify-between px-8 shrink-0"',
  'className="hidden md:flex h-16 bg-white dark:bg-slate-900 border-b border-slate-200/80 dark:border-slate-800 items-center justify-between px-8 shrink-0"'
);
code = code.replace(
  'className="md:hidden h-16 bg-white border-b border-slate-200 flex items-center justify-between px-4 sticky top-0 z-40"',
  'className="md:hidden h-16 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between px-4 sticky top-0 z-40"'
);

fs.writeFileSync('src/App.tsx', code);
