const fs = require('fs');
let content = fs.readFileSync('src/components/TransactionsView.tsx', 'utf-8');

// Add state for new categories
content = content.replace(
  '  const [isManageCategoriesOpen, setIsManageCategoriesOpen] = useState(false);',
  '  const [isManageCategoriesOpen, setIsManageCategoriesOpen] = useState(false);\n  const [newIncomeCat, setNewIncomeCat] = useState("");\n  const [newExpenseCat, setNewExpenseCat] = useState("");'
);

// Replace prompt for income
content = content.replace(
  /<button \n                    onClick=\{\(\) => \{\n                      const newCat = prompt\(lang === "it" \? "Nuova categoria entrata:" : "New income category:"\);\n                      if \(newCat && !categories\.income\.includes\(newCat\)\) \{\n                        onUpdateCategories\(\{\.\.\.categories, income: \[\.\.\.categories\.income, newCat\]\}\);\n                      \}\n                    \}\}\n                    className="flex items-center gap-1 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 px-3 py-1.5 rounded-lg text-sm hover:bg-slate-200"\n                  >\n                    <Plus className="w-3.5 h-3.5" \/>\n                  <\/button>/g,
  `<form onSubmit={(e) => {
                    e.preventDefault();
                    if (newIncomeCat.trim() && !categories.income.includes(newIncomeCat.trim())) {
                      onUpdateCategories({...categories, income: [...categories.income, newIncomeCat.trim()]});
                      setNewIncomeCat("");
                    }
                  }} className="flex items-center gap-1">
                    <input 
                      type="text" 
                      value={newIncomeCat} 
                      onChange={e => setNewIncomeCat(e.target.value)} 
                      placeholder={lang === "it" ? "Nuova entrata..." : "New income..."}
                      className="px-3 py-1.5 rounded-lg text-sm border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 outline-none focus:ring-1 focus:ring-emerald-500 w-32"
                    />
                    <button type="submit" className="p-1.5 rounded-lg bg-emerald-100 text-emerald-700 hover:bg-emerald-200 dark:bg-emerald-900/30 dark:text-emerald-400 dark:hover:bg-emerald-900/50">
                      <Plus className="w-4 h-4" />
                    </button>
                  </form>`
);

// Replace prompt for expense
content = content.replace(
  /<button \n                    onClick=\{\(\) => \{\n                      const newCat = prompt\(lang === "it" \? "Nuova categoria uscita:" : "New expense category:"\);\n                      if \(newCat && !categories\.expense\.includes\(newCat\)\) \{\n                        onUpdateCategories\(\{\.\.\.categories, expense: \[\.\.\.categories\.expense, newCat\]\}\);\n                      \}\n                    \}\}\n                    className="flex items-center gap-1 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 px-3 py-1.5 rounded-lg text-sm hover:bg-slate-200"\n                  >\n                    <Plus className="w-3.5 h-3.5" \/>\n                  <\/button>/g,
  `<form onSubmit={(e) => {
                    e.preventDefault();
                    if (newExpenseCat.trim() && !categories.expense.includes(newExpenseCat.trim())) {
                      onUpdateCategories({...categories, expense: [...categories.expense, newExpenseCat.trim()]});
                      setNewExpenseCat("");
                    }
                  }} className="flex items-center gap-1">
                    <input 
                      type="text" 
                      value={newExpenseCat} 
                      onChange={e => setNewExpenseCat(e.target.value)} 
                      placeholder={lang === "it" ? "Nuova uscita..." : "New expense..."}
                      className="px-3 py-1.5 rounded-lg text-sm border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 outline-none focus:ring-1 focus:ring-rose-500 w-32"
                    />
                    <button type="submit" className="p-1.5 rounded-lg bg-rose-100 text-rose-700 hover:bg-rose-200 dark:bg-rose-900/30 dark:text-rose-400 dark:hover:bg-rose-900/50">
                      <Plus className="w-4 h-4" />
                    </button>
                  </form>`
);

// Add confirmation for deletion (income)
content = content.replace(
  /onClick=\{\(\) => \{\n                        const updated = \{\.\.\.categories, income: categories\.income\.filter\(c => c !== cat\)\};\n                        onUpdateCategories\(updated\);\n                      \}\}/g,
  `onClick={() => {
                        if (window.confirm(lang === "it" ? \`Sei sicuro di voler eliminare la categoria "\${getCategoryName(cat, lang)}"?\` : \`Are you sure you want to delete the "\${getCategoryName(cat, lang)}" category?\`)) {
                          const updated = {...categories, income: categories.income.filter(c => c !== cat)};
                          onUpdateCategories(updated);
                        }
                      }}`
);

// Add confirmation for deletion (expense)
content = content.replace(
  /onClick=\{\(\) => \{\n                          const updated = \{\.\.\.categories, expense: categories\.expense\.filter\(c => c !== cat\)\};\n                          onUpdateCategories\(updated\);\n                        \}\}/g,
  `onClick={() => {
                          if (window.confirm(lang === "it" ? \`Sei sicuro di voler eliminare la categoria "\${getCategoryName(cat, lang)}"?\` : \`Are you sure you want to delete the "\${getCategoryName(cat, lang)}" category?\`)) {
                            const updated = {...categories, expense: categories.expense.filter(c => c !== cat)};
                            onUpdateCategories(updated);
                          }
                        }}`
);

fs.writeFileSync('src/components/TransactionsView.tsx', content);
