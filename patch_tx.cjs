const fs = require('fs');
let content = fs.readFileSync('src/components/TransactionsView.tsx', 'utf-8');

// Replace table start
content = content.replace(
  '<table className="w-full text-left border-collapse">',
  '<table className="hidden md:table w-full text-left border-collapse">'
);

// We need to inject the mobile view just below the table.
// Find the end of the table
const tableEndStr = '</table>';
const tableEndIndex = content.indexOf(tableEndStr) + tableEndStr.length;

const beforeTableEnd = content.slice(0, tableEndIndex);
const afterTableEnd = content.slice(tableEndIndex);

const mobileView = `
            {/* Mobile Cards View */}
            <div className="md:hidden flex flex-col divide-y divide-slate-100 dark:divide-slate-800">
              {filteredTransactions.map((tx) => {
                const isIncome = tx.type === "income";
                return (
                  <div key={tx.id} className="p-4 flex flex-col gap-3">
                    <div className="flex justify-between items-start">
                      <div className="flex flex-col gap-1">
                        <span className="font-semibold text-slate-800 dark:text-slate-200 flex items-center gap-2">
                          {tx.description}
                          {tx.receiptImage && (
                            <Camera className="w-4 h-4 text-blue-500" />
                          )}
                        </span>
                        <span className="font-mono text-xs text-slate-500">{tx.date}</span>
                      </div>
                      <span className={\`font-mono font-bold text-lg \${isIncome ? "text-emerald-600" : "text-rose-600"}\`}>
                        {isIncome ? "+" : "-"}€{Math.abs(tx.amount).toLocaleString(lang === "it" ? "it-IT" : lang === "de" ? "de-DE" : lang === "fr" ? "fr-FR" : lang === "es" ? "es-ES" : "en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                      </span>
                    </div>
                    <div className="flex items-center justify-between mt-1">
                      <div className="flex items-center gap-2">
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400">
                          <Tag className="w-3 h-3 text-slate-400" />
                          {getCategoryName(tx.category, lang)}
                        </span>
                        <span className={\`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold \${
                          isIncome ? "bg-emerald-50 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400" : "bg-rose-50 dark:bg-rose-900/30 text-rose-600 dark:text-rose-400"
                        }\`}>
                          {isIncome ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                          {isIncome ? t.income : t.expense}
                        </span>
                      </div>
                      <div className="flex items-center gap-1">
                        <button
                          onClick={() => handleOpenEdit(tx)}
                          className="p-2 text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 bg-slate-50 hover:bg-blue-50 dark:bg-slate-800 dark:hover:bg-blue-900/30 rounded-lg transition-colors"
                        >
                          <Edit2 className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => setDeleteConfirmId(tx.id)}
                          className="p-2 text-slate-400 hover:text-rose-600 dark:hover:text-rose-400 bg-slate-50 hover:bg-rose-50 dark:bg-slate-800 dark:hover:bg-rose-900/30 rounded-lg transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
`;

content = beforeTableEnd + mobileView + afterTableEnd;

fs.writeFileSync('src/components/TransactionsView.tsx', content);
