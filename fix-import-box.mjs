import fs from 'fs';
let iv = fs.readFileSync('src/components/ImportSpreadsheetView.tsx', 'utf-8');

iv = iv.replace(
  'className="bg-blue-50/50 p-4 rounded-xl border border-blue-100/30 flex gap-3 text-xs text-slate-600 dark:text-slate-400"',
  'className="bg-blue-50/50 dark:bg-blue-900/20 p-4 rounded-xl border border-blue-100/30 dark:border-blue-800/50 flex gap-3 text-xs text-slate-600 dark:text-slate-400"'
);

fs.writeFileSync('src/components/ImportSpreadsheetView.tsx', iv);
