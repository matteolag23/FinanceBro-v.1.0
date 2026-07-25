import fs from 'fs';
let app = fs.readFileSync('src/App.tsx', 'utf-8');

app = app.replace(
  /<button onClick=\{\(\) => alert\(lang === "it" \? "Nessuna nuova notifica" : "No new notifications"\)\} className="relative p-2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 cursor-pointer transition-colors" title="Notifiche">\s*<Bell className="w-5 h-5" \/>\s*<\/button>/,
  ''
);

fs.writeFileSync('src/App.tsx', app);
