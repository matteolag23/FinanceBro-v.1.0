import fs from 'fs';
let iv = fs.readFileSync('src/components/ImportSpreadsheetView.tsx', 'utf-8');

iv = iv.replace(
  'className="text-xs text-blue-600 font-semibold hover:text-blue-700 flex items-center gap-1 cursor-pointer bg-blue-50 px-3 py-1.5 rounded-lg border border-blue-100/40"',
  'className="text-xs text-blue-600 dark:text-blue-400 font-semibold hover:text-blue-700 dark:hover:text-blue-300 flex items-center gap-1 cursor-pointer bg-blue-50 dark:bg-blue-900/30 px-3 py-1.5 rounded-lg border border-blue-100/40 dark:border-blue-800/50"'
);

fs.writeFileSync('src/components/ImportSpreadsheetView.tsx', iv);
