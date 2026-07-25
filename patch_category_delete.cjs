const fs = require('fs');
let content = fs.readFileSync('src/components/TransactionsView.tsx', 'utf-8');

// Add state for category deletion
content = content.replace(
  '  const [newExpenseCat, setNewExpenseCat] = useState("");',
  '  const [newExpenseCat, setNewExpenseCat] = useState("");\n  const [catToDelete, setCatToDelete] = useState<{type: "income"|"expense", cat: string} | null>(null);'
);

// Replace income delete button
content = content.replace(
  /onClick=\{\(\) => \{\n                        if \(window\.confirm[\s\S]*?\}\n                      \}\}/g,
  `onClick={() => setCatToDelete({type: "income", cat})}`
);

// Replace expense delete button
content = content.replace(
  /onClick=\{\(\) => \{\n                          if \(window\.confirm[\s\S]*?\}\n                        \}\}/g,
  `onClick={() => setCatToDelete({type: "expense", cat})}`
);

// Add the custom confirmation modal inside the Manage Categories modal, or anywhere. 
// I'll put it right after the Category Manager Modal </div></div>
content = content.replace(
  /            <\/div>\n          <\/div>\n        <\/div>\n      \)\}\n    <\/div>/,
  `            </div>\n          </div>\n        </div>\n      )}\n\n      {/* Custom Category Delete Confirm Modal */}\n      {catToDelete && (\n        <div className="fixed inset-0 z-[110] flex items-center justify-center p-4">\n          <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm" onClick={() => setCatToDelete(null)} />\n          <div className="relative bg-white dark:bg-slate-900 p-6 rounded-2xl shadow-xl border border-slate-200 dark:border-slate-800 w-full max-w-sm animate-scale-up">\n            <h4 className="text-lg font-bold text-slate-800 dark:text-slate-200 mb-2">\n              {lang === "it" ? "Elimina Categoria" : "Delete Category"}\n            </h4>\n            <p className="text-sm text-slate-500 dark:text-slate-400 mb-6">\n              {lang === "it" \n                ? \`Sei sicuro di voler eliminare la categoria "\${getCategoryName(catToDelete.cat, lang)}"? Le transazioni esistenti con questa categoria non verranno eliminate.\` \n                : \`Are you sure you want to delete the "\${getCategoryName(catToDelete.cat, lang)}" category? Existing transactions with this category will not be deleted.\`}\n            </p>\n            <div className="flex gap-3 justify-end">\n              <button onClick={() => setCatToDelete(null)} className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 dark:bg-slate-800 dark:hover:bg-slate-700 dark:text-slate-300 font-medium rounded-xl text-sm transition-all">\n                {lang === "it" ? "Annulla" : "Cancel"}\n              </button>\n              <button \n                onClick={() => {\n                  if (catToDelete.type === "income") {\n                    onUpdateCategories({...categories, income: categories.income.filter(c => c !== catToDelete.cat)});\n                  } else {\n                    onUpdateCategories({...categories, expense: categories.expense.filter(c => c !== catToDelete.cat)});\n                  }\n                  setCatToDelete(null);\n                }}\n                className="px-4 py-2 bg-rose-600 hover:bg-rose-700 text-white font-medium rounded-xl text-sm shadow-sm transition-all"\n              >\n                {lang === "it" ? "Elimina" : "Delete"}\n              </button>\n            </div>\n          </div>\n        </div>\n      )}\n    </div>`
);


fs.writeFileSync('src/components/TransactionsView.tsx', content);
