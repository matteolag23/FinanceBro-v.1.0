import fs from 'fs';
let lv = fs.readFileSync('src/components/LoginView.tsx', 'utf-8');

lv = lv.replace(
  'className="mt-6 text-xs text-center text-slate-500"',
  'className="mt-6 text-xs text-center text-slate-500 dark:text-slate-400"'
);

fs.writeFileSync('src/components/LoginView.tsx', lv);
