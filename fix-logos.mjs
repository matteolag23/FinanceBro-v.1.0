import fs from 'fs';
let login = fs.readFileSync('src/components/LoginView.tsx', 'utf-8');
login = login.replace(
  'import { Language } from "../types";',
  'import { Language } from "../types";\nimport { Logo } from "./Logo";'
);
login = login.replace(
  /<div className="w-12 h-12 bg-blue-600 rounded-xl flex items-center justify-center font-bold text-2xl text-white mb-4 shadow-lg shadow-blue-500\/30">\s*€\s*<\/div>\s*<h1 className="text-2xl font-bold text-slate-900 dark:text-white font-display">FinanceBro<\/h1>/,
  '<Logo className="w-16 h-16 mb-4" />\n          <h1 className="text-2xl font-bold text-slate-900 dark:text-white font-display">FinanceBro</h1>'
);
fs.writeFileSync('src/components/LoginView.tsx', login);

let app = fs.readFileSync('src/App.tsx', 'utf-8');
app = app.replace(
  'import LoginView, { CustomUser } from "./components/LoginView";',
  'import LoginView, { CustomUser } from "./components/LoginView";\nimport { Logo } from "./components/Logo";'
);
app = app.replace(
  /<div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center font-bold text-xl text-white shadow-md shadow-blue-500\/20">\s*€\s*<\/div>\s*<div>\s*<span className="text-lg font-bold tracking-tight text-white block leading-none font-display">FinanceBro<\/span>\s*<span className="text-\[10px\] text-slate-400 uppercase tracking-widest mt-1 block font-mono font-bold">\s*\{lang === "it" \? "Controllore" : "Controller"\}\s*<\/span>\s*<\/div>/,
  '<div className="dark"><Logo className="w-9 h-9" withText lang={lang} /></div>'
);
app = app.replace(
  /<div className="w-7 h-7 bg-blue-600 rounded-lg flex items-center justify-center font-bold text-base text-white">€<\/div>\s*<span className="text-base font-bold tracking-tight font-display text-slate-900">FinanceBro<\/span>/,
  '<Logo className="w-8 h-8" withText lang={lang} />'
);
app = app.replace(
  /<div className="flex items-center gap-2\.5">\s*<div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center font-bold text-xl text-white">€<\/div>\s*<span className="text-lg font-bold tracking-tight font-display text-white">FinanceBro<\/span>\s*<\/div>/,
  '<div className="dark"><Logo className="w-8 h-8" withText lang={lang} /></div>'
);
fs.writeFileSync('src/App.tsx', app);
