const fs = require('fs');
let content = fs.readFileSync('src/components/TransactionsView.tsx', 'utf-8');

// We will change how categories are rendered.
content = content.replace(
  '  const availableCategories = type === "income" ? categories.income : categories.expense;',
  ''
);

content = content.replace(
  /<select\n                  value=\{category\}\n                  onChange=\{\(e\) => setCategory\(e\.target\.value\)\}\n                  className="w-full px-3 py-2\.5 rounded-xl border border-slate-200 dark:border-slate-700 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 outline-none text-sm bg-white dark:bg-slate-900"\n                >\n                  \{availableCategories\.map\(\(cat\) => \(\n                    <option key=\{cat\} value=\{cat\}>\n                      \{getCategoryName\(cat, lang\)\}\n                    <\/option>\n                  \)\)\}\n                <\/select>/,
  `<select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 outline-none text-sm bg-white dark:bg-slate-900"
                >
                  <optgroup label={lang === "it" ? "Uscite (o verso un Fondo)" : "Expenses (or to a Fund)"}>
                    {categories.expense.map((cat) => (
                      <option key={cat} value={cat}>
                        {getCategoryName(cat, lang)}
                      </option>
                    ))}
                  </optgroup>
                  <optgroup label={lang === "it" ? "Entrate (o da un Fondo)" : "Income (or from a Fund)"}>
                    {categories.income.map((cat) => (
                      <option key={cat} value={cat}>
                        {getCategoryName(cat, lang)}
                      </option>
                    ))}
                  </optgroup>
                </select>`
);

// We need to also fix setCategory when toggling type, let's just use the first available of that type.
// But actually we don't necessarily need to reset it, or maybe we do so it's less confusing?
// If we want funds to be usable in both, when they select "Entrata", it might reset to `categories.income[1]`.
// Let's modify the reset logic so it checks if the category is in the other list. If it's a fund, it might be in expense.
// Let's just remove the forced category resets completely.

content = content.replace(
  '                      // Reset category to an appropriate default for expenses\n                      setCategory(categories.expense[1]); // Cibo',
  '                      // If category is not in expense, we could reset it, but since we allow all, we can just leave it or reset it if we want. Let\'s not reset it to allow funds across.'
);

content = content.replace(
  '                      // Reset category to default for incomes\n                      setCategory(categories.income[1]); // Extra',
  '                      // Allow any category.'
);


fs.writeFileSync('src/components/TransactionsView.tsx', content);
