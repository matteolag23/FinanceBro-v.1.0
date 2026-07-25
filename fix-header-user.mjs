import fs from 'fs';
let app = fs.readFileSync('src/App.tsx', 'utf-8');

app = app.replace(
  /<div className="w-8 h-8 rounded-full bg-blue-50 border border-blue-200 flex items-center justify-center text-xs font-bold text-blue-700 uppercase font-display">\s*M\s*<\/div>/,
  '<div className="w-8 h-8 rounded-full bg-blue-50 dark:bg-blue-900 border border-blue-200 dark:border-blue-800 flex items-center justify-center text-xs font-bold text-blue-700 dark:text-blue-300 uppercase font-display">{user?.displayName?.charAt(0).toUpperCase() || user?.email?.charAt(0).toUpperCase() || "U"}</div>'
);

app = app.replace(
  '<span className="text-xs font-bold text-slate-700 leading-none">{user?.displayName || user?.email?.split("@")[0] || "User"}</span>',
  '<span className="text-xs font-bold text-slate-700 dark:text-slate-200 leading-none">{user?.displayName || user?.email?.split("@")[0] || "User"}</span>'
);

fs.writeFileSync('src/App.tsx', app);
