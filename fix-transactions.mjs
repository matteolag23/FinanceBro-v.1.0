import fs from 'fs';
let tv = fs.readFileSync('src/components/TransactionsView.tsx', 'utf-8');

tv = tv.replace(
  /"text-slate-500 dark:text-slate-500 hover:text-slate-800 dark:text-slate-200"/g,
  '"text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200"'
);

tv = tv.replace(
  'isIncome ? "bg-emerald-50 text-emerald-600" : "bg-rose-50 text-rose-600"',
  'isIncome ? "bg-emerald-50 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400" : "bg-rose-50 dark:bg-rose-900/30 text-rose-600 dark:text-rose-400"'
);

tv = tv.replace(
  'className="p-1.5 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"',
  'className="p-1.5 text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/30 rounded-lg transition-colors"'
);

tv = tv.replace(
  'className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors"',
  'className="p-1.5 text-slate-400 hover:text-rose-600 dark:hover:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-900/30 rounded-lg transition-colors"'
);

tv = tv.replace(
  'text-slate-500 dark:text-slate-500',
  'text-slate-500 dark:text-slate-400'
);

tv = tv.replace(
  'className="block text-xs font-semibold text-slate-500 dark:text-slate-500 uppercase tracking-wider mb-2"',
  'className="block text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2"'
);

fs.writeFileSync('src/components/TransactionsView.tsx', tv);
