import fs from 'fs';
let app = fs.readFileSync('src/App.tsx', 'utf-8');

app = app.replace(
  'className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-slate-950 text-slate-500"',
  'className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-slate-950 text-slate-500 dark:text-slate-400"'
);

app = app.replace(
  'className="p-2 text-slate-500 hover:text-slate-950 hover:bg-slate-50 rounded-xl transition-colors"',
  'className="p-2 text-slate-500 dark:text-slate-400 hover:text-slate-950 dark:hover:text-white hover:bg-slate-50 dark:hover:bg-slate-800 rounded-xl transition-colors"'
);

app = app.replace(
  'className="p-6 border-t border-slate-800/60 bg-slate-950/20 text-xs text-slate-500"',
  'className="p-6 border-t border-slate-800/60 bg-slate-950/20 text-xs text-slate-400"'
);

fs.writeFileSync('src/App.tsx', app);
