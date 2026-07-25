const fs = require('fs');
let content = fs.readFileSync('src/components/TransactionsView.tsx', 'utf-8');

// Add states for category management
content = content.replace(
  '  const [isHoveringCamera, setIsHoveringCamera] = useState(false);',
  '  const [isHoveringCamera, setIsHoveringCamera] = useState(false);\n  const [isManageCategoriesOpen, setIsManageCategoriesOpen] = useState(false);\n  const [newCategoryName, setNewCategoryName] = useState("");\n  const [manageCategoryType, setManageCategoryType] = useState<TransactionType>("expense");'
);

// Add the button next to "Add Transaction"
content = content.replace(
  /          <button\n            onClick=\{handleOpenAdd\}\n            className="flex-1 sm:flex-initial flex items-center justify-center gap-2 px-5 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl shadow-md hover:shadow-lg transition-all shrink-0"/g,
  '          <button\n            onClick={() => setIsManageCategoriesOpen(true)}\n            className="flex-1 sm:flex-initial flex items-center justify-center gap-2 px-5 py-3 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-semibold rounded-xl hover:bg-slate-200 dark:hover:bg-slate-700 transition-all shrink-0"\n          >\n            <Tag className="w-4.5 h-4.5" />\n            {lang === "it" ? "Categorie" : "Categories"}\n          </button>\n          <button\n            onClick={handleOpenAdd}\n            className="flex-1 sm:flex-initial flex items-center justify-center gap-2 px-5 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl shadow-md hover:shadow-lg transition-all shrink-0"'
);

// Add the UI Modal for Manage Categories
const modalUI = `
      {/* Manage Categories Modal */}
      {isManageCategoriesOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm animate-in fade-in">
          <div className="bg-white dark:bg-slate-900 rounded-3xl w-full max-w-md shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden flex flex-col max-h-[90vh]">
            <div className="flex items-center justify-between p-6 border-b border-slate-100 dark:border-slate-800">
              <h2 className="text-xl font-bold font-display text-slate-900 dark:text-white">
                {lang === "it" ? "Gestisci Categorie" : "Manage Categories"}
              </h2>
              <button
                onClick={() => setIsManageCategoriesOpen(false)}
                className="p-2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 bg-slate-100 dark:bg-slate-800 rounded-full transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <div className="p-6 overflow-y-auto flex-1">
              <div className="flex gap-2 mb-6 bg-slate-100 dark:bg-slate-800 p-1.5 rounded-2xl">
                <button
                  type="button"
                  onClick={() => setManageCategoryType("expense")}
                  className={\`flex-1 py-2.5 rounded-xl text-sm font-semibold transition-all \${
                    manageCategoryType === "expense"
                      ? "bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-sm"
                      : "text-slate-500 hover:text-slate-700 dark:hover:text-slate-300"
                  }\`}
                >
                  {t.expense}
                </button>
                <button
                  type="button"
                  onClick={() => setManageCategoryType("income")}
                  className={\`flex-1 py-2.5 rounded-xl text-sm font-semibold transition-all \${
                    manageCategoryType === "income"
                      ? "bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-sm"
                      : "text-slate-500 hover:text-slate-700 dark:hover:text-slate-300"
                  }\`}
                >
                  {t.income}
                </button>
              </div>

              <div className="space-y-3 mb-6">
                {(manageCategoryType === "income" ? categories.income : categories.expense).map(cat => (
                  <div key={cat} className="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-800/50 rounded-xl border border-slate-100 dark:border-slate-800">
                    <span className="text-sm font-medium text-slate-700 dark:text-slate-300">{getCategoryName(cat, lang)}</span>
                    <button
                      onClick={() => {
                        const newCats = { ...categories };
                        newCats[manageCategoryType] = newCats[manageCategoryType].filter(c => c !== cat);
                        onUpdateCategories(newCats);
                      }}
                      className="p-2 text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-500/10 rounded-lg transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>

              <div className="flex gap-2">
                <input
                  type="text"
                  value={newCategoryName}
                  onChange={(e) => setNewCategoryName(e.target.value)}
                  placeholder={lang === "it" ? "Nuova categoria..." : "New category..."}
                  className="flex-1 px-4 py-2 border border-slate-200 dark:border-slate-700 rounded-xl text-sm focus:ring-2 focus:ring-blue-500/20 outline-none"
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && newCategoryName.trim()) {
                      const newCats = { ...categories };
                      newCats[manageCategoryType] = [...newCats[manageCategoryType], newCategoryName.trim()];
                      onUpdateCategories(newCats);
                      setNewCategoryName("");
                    }
                  }}
                />
                <button
                  onClick={() => {
                    if (newCategoryName.trim()) {
                      const newCats = { ...categories };
                      newCats[manageCategoryType] = [...newCats[manageCategoryType], newCategoryName.trim()];
                      onUpdateCategories(newCats);
                      setNewCategoryName("");
                    }
                  }}
                  className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-semibold transition-colors"
                >
                  <Plus className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
`;

content = content.replace(
  '      {/* Add/Edit Modal */}',
  modalUI + '\n      {/* Add/Edit Modal */}'
);

fs.writeFileSync('src/components/TransactionsView.tsx', content);
