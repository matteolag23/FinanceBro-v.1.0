import fs from 'fs';
let iv = fs.readFileSync('src/components/ImportSpreadsheetView.tsx', 'utf-8');

iv = iv.replace(
  'dark:bg-slate-900 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500',
  'dark:bg-slate-950 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 shadow-inner'
);

fs.writeFileSync('src/components/ImportSpreadsheetView.tsx', iv);
