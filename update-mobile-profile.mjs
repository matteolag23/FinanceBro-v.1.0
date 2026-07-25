import fs from 'fs';
let code = fs.readFileSync('src/App.tsx', 'utf-8');
code = code.replace(
  '<div className="w-8 h-8 rounded-full bg-blue-50 border border-blue-200 flex items-center justify-center text-xs font-bold text-blue-700 uppercase">',
  '<div className="w-8 h-8 rounded-full bg-blue-50 dark:bg-blue-900 border border-blue-200 dark:border-blue-800 flex items-center justify-center text-xs font-bold text-blue-700 dark:text-blue-300 uppercase cursor-pointer hover:opacity-80" onClick={() => setActiveTab("settings")}>'
);
fs.writeFileSync('src/App.tsx', code);
