import fs from 'fs';
let iv = fs.readFileSync('src/components/ImportSpreadsheetView.tsx', 'utf-8');

// Fix Line 286 (Table Header)
iv = iv.replace(
  'tr className="bg-slate-50 dark:hover:bg-slate-800/50 border-b',
  'tr className="bg-slate-50 dark:bg-slate-950/50 border-b'
);

// Fix Line 315 (Footer actions)
iv = iv.replace(
  'gap-4 bg-slate-50 dark:hover:bg-slate-800/50">',
  'gap-4 bg-slate-50 dark:bg-slate-950/50">'
);

// Fix disabled button in Import
iv = iv.replace(
  'disabled:bg-slate-200',
  'disabled:bg-slate-200 dark:disabled:bg-slate-800 dark:disabled:text-slate-500'
);

// Also text-slate-500 in the table header
iv = iv.replace(
  'text-slate-500 dark:text-slate-500 uppercase',
  'text-slate-500 dark:text-slate-400 uppercase'
);

fs.writeFileSync('src/components/ImportSpreadsheetView.tsx', iv);
