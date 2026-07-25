const fs = require('fs');
let content = fs.readFileSync('src/components/SavingsGoalsView.tsx', 'utf-8');

content = content.replace(
  '          <div className="flex justify-end gap-2.5">',
  `          <div className="pt-2 pb-4">
              <label className="flex items-start gap-3 cursor-pointer bg-slate-50 dark:bg-slate-800/50 p-3 rounded-xl border border-slate-100 dark:border-slate-800">
                <input 
                  type="checkbox" 
                  checked={isManualFund}
                  onChange={(e) => setIsManualFund(e.target.checked)}
                  className="mt-1 w-4 h-4 text-emerald-600 rounded border-slate-300 focus:ring-emerald-500"
                />
                <div>
                  <span className="block text-sm font-bold text-slate-800 dark:text-slate-200">
                    {lang === "it" ? "Questo è un Fondo Spese Future (Accantonamento)" : "This is a Future Expenses Fund"}
                  </span>
                  <span className="block text-xs text-slate-500 mt-0.5">
                    {lang === "it" ? "Il progresso aumenterà quando aggiungi transazioni a questa categoria. L'obiettivo è RAGGIUNGERE la cifra, non limitarla." : "Progress increases when you add transactions to this category. The goal is to REACH the amount, not limit it."}
                  </span>
                </div>
              </label>
          </div>
          <div className="flex justify-end gap-2.5">`
);

fs.writeFileSync('src/components/SavingsGoalsView.tsx', content);
