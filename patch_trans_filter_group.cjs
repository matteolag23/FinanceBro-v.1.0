const fs = require('fs');
let content = fs.readFileSync('src/components/TransactionsView.tsx', 'utf-8');

const oldGroups = `const allUniqueCategories = Array.from(new Set(transactions.map((tx) => tx.category)));`;
const newGroups = `const uniqueIncomeCategories = Array.from(new Set(transactions.filter(tx => tx.type === "income").map(tx => tx.category)));
  const uniqueExpenseCategories = Array.from(new Set(transactions.filter(tx => tx.type === "expense").map(tx => tx.category)));`;

content = content.replace(oldGroups, newGroups);

const oldSelect = `<select
                value={selectedCategory}
                onChange={(e) => {
                  if (onSelectCategory) {
                    onSelectCategory(e.target.value);
                  }
                }}
                className="px-3 py-2 rounded-xl text-xs font-medium bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="all">{t.allCategories}</option>
                {allUniqueCategories.map((c) => (
                  <option key={c} value={c}>{getCategoryName(c, lang)}</option>
                ))}
              </select>`;

const newSelect = `<select
                value={selectedCategory}
                onChange={(e) => {
                  if (onSelectCategory) {
                    onSelectCategory(e.target.value);
                  }
                }}
                className="px-3 py-2 rounded-xl text-xs font-medium bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="all">{t.allCategories}</option>
                {(typeFilter === "all" || typeFilter === "income") && uniqueIncomeCategories.length > 0 && (
                  <optgroup label={t.income}>
                    {uniqueIncomeCategories.map((c) => (
                      <option key={c} value={c}>{getCategoryName(c, lang)}</option>
                    ))}
                  </optgroup>
                )}
                {(typeFilter === "all" || typeFilter === "expense") && uniqueExpenseCategories.length > 0 && (
                  <optgroup label={t.expense}>
                    {uniqueExpenseCategories.map((c) => (
                      <option key={c} value={c}>{getCategoryName(c, lang)}</option>
                    ))}
                  </optgroup>
                )}
              </select>`;

content = content.replace(oldSelect, newSelect);

fs.writeFileSync('src/components/TransactionsView.tsx', content);
