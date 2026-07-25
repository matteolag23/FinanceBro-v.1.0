const fs = require('fs');
let content = fs.readFileSync('src/components/TransactionsView.tsx', 'utf-8');

// Add the button next to "Add Transaction"
content = content.replace(
  /          <button\n            onClick=\{handleOpenAdd\}\n            className="w-full sm:w-auto flex items-center justify-center gap-2 px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-xl shadow-md shadow-blue-100 hover:shadow-lg transition-all"\n          >/g,
  '          <button\n            onClick={() => setIsManageCategoriesOpen(true)}\n            className="w-full sm:w-auto flex items-center justify-center gap-2 px-5 py-2.5 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-sm font-medium rounded-xl hover:bg-slate-200 dark:hover:bg-slate-700 transition-all"\n          >\n            <Tag className="w-4 h-4" />\n            <span>{lang === "it" ? "Categorie" : "Categories"}</span>\n          </button>\n          <button\n            onClick={handleOpenAdd}\n            className="w-full sm:w-auto flex items-center justify-center gap-2 px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-xl shadow-md shadow-blue-100 hover:shadow-lg transition-all"\n          >'
);

fs.writeFileSync('src/components/TransactionsView.tsx', content);
