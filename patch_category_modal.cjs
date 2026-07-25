const fs = require('fs');
let content = fs.readFileSync('src/components/TransactionsView.tsx', 'utf-8');

// I need to add a Manage Categories Modal.
const modalCode = `
      {/* Category Manager Modal */}
      {isManageCategoriesOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div 
            className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
            onClick={() => setIsManageCategoriesOpen(false)}
          />
          <div className="relative w-full max-w-lg bg-white dark:bg-slate-900 rounded-3xl shadow-2xl overflow-hidden border border-slate-200 dark:border-slate-800 flex flex-col max-h-[90vh]">
            <div className="p-6 border-b border-slate-100 dark:border-slate-800">
              <h3 className="text-xl font-bold font-display text-slate-800 dark:text-slate-200">
                {lang === "it" ? "Gestisci Categorie" : "Manage Categories"}
              </h3>
            </div>
            <div className="p-6 overflow-y-auto space-y-6">
              <div>
                <h4 className="font-semibold text-emerald-600 mb-3 uppercase tracking-wider text-xs">{lang === "it" ? "Entrate" : "Income"}</h4>
                <div className="flex flex-wrap gap-2">
                  {categories.income.map(cat => (
                    <div key={cat} className="flex items-center gap-1 bg-emerald-50 dark:bg-emerald-900/20 text-emerald-700 dark:text-emerald-300 px-3 py-1.5 rounded-lg text-sm border border-emerald-100 dark:border-emerald-800">
                      {getCategoryName(cat, lang)}
                      <button onClick={() => {
                        const updated = {...categories, income: categories.income.filter(c => c !== cat)};
                        onUpdateCategories(updated);
                      }} className="hover:text-emerald-900 ml-1"><Trash2 className="w-3.5 h-3.5" /></button>
                    </div>
                  ))}
                  <button 
                    onClick={() => {
                      const newCat = prompt(lang === "it" ? "Nuova categoria entrata:" : "New income category:");
                      if (newCat && !categories.income.includes(newCat)) {
                        onUpdateCategories({...categories, income: [...categories.income, newCat]});
                      }
                    }}
                    className="flex items-center gap-1 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 px-3 py-1.5 rounded-lg text-sm hover:bg-slate-200"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
              <div>
                <h4 className="font-semibold text-rose-600 mb-3 uppercase tracking-wider text-xs">{lang === "it" ? "Uscite" : "Expenses"}</h4>
                <div className="flex flex-wrap gap-2">
                  {categories.expense.map(cat => (
                    <div key={cat} className="flex items-center gap-1 bg-rose-50 dark:bg-rose-900/20 text-rose-700 dark:text-rose-300 px-3 py-1.5 rounded-lg text-sm border border-rose-100 dark:border-rose-800">
                      {getCategoryName(cat, lang)}
                      {cat !== "Rettifica" && cat !== "Fondo accantonamento spese future" && (
                        <button onClick={() => {
                          const updated = {...categories, expense: categories.expense.filter(c => c !== cat)};
                          onUpdateCategories(updated);
                        }} className="hover:text-rose-900 ml-1"><Trash2 className="w-3.5 h-3.5" /></button>
                      )}
                    </div>
                  ))}
                  <button 
                    onClick={() => {
                      const newCat = prompt(lang === "it" ? "Nuova categoria uscita:" : "New expense category:");
                      if (newCat && !categories.expense.includes(newCat)) {
                        onUpdateCategories({...categories, expense: [...categories.expense, newCat]});
                      }
                    }}
                    className="flex items-center gap-1 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 px-3 py-1.5 rounded-lg text-sm hover:bg-slate-200"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
            <div className="p-6 border-t border-slate-100 dark:border-slate-800 flex justify-end">
              <button
                onClick={() => setIsManageCategoriesOpen(false)}
                className="px-6 py-2.5 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 font-medium rounded-xl transition-all"
              >
                {lang === "it" ? "Chiudi" : "Close"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
`;

content = content.replace('    </div>\n  );\n}', modalCode);

fs.writeFileSync('src/components/TransactionsView.tsx', content);
