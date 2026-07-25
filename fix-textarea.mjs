import fs from 'fs';
let sv = fs.readFileSync('src/components/ImportSpreadsheetView.tsx', 'utf-8');

sv = sv.replace(
  'dark:bg-slate-950/50/50"',
  'dark:bg-slate-900 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500"'
);

fs.writeFileSync('src/components/ImportSpreadsheetView.tsx', sv);
