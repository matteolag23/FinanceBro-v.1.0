import fs from 'fs';

let app = fs.readFileSync('src/App.tsx', 'utf-8');

// Remove language switcher from sidebar bottom
app = app.replace(
  /\{\/\* Language Selection footer \*\/\}\s*<div className="p-5 border-t border-slate-800\/60 bg-slate-950\/20">\s*<div className="flex items-center justify-between text-\[10px\] font-bold text-slate-400 uppercase tracking-widest mb-3">\s*\{lang === "it" \? "Lingua" : "Language"\}\s*<\/div>\s*<div className="flex bg-slate-800 p-1 rounded-xl border border-slate-700\/80">\s*<button\s*onClick=\{\(\) => setLang\("it"\)\}\s*className=\{`flex-1 py-1\.5 rounded-lg text-xs font-bold transition-all flex items-center justify-center gap-1\.5 \$\{\s*lang === "it" \? "bg-slate-700 text-white shadow-xs" : "text-slate-400 hover:text-white"\s*`\}\s*>\s*<span>🇮🇹<\/span> IT\s*<\/button>\s*<button\s*onClick=\{\(\) => setLang\("en"\)\}\s*className=\{`flex-1 py-1\.5 rounded-lg text-xs font-bold transition-all flex items-center justify-center gap-1\.5 \$\{\s*lang === "en" \? "bg-slate-700 text-white shadow-xs" : "text-slate-400 hover:text-white"\s*`\}\s*>\s*<span>🇬🇧<\/span> EN\s*<\/button>\s*<\/div>\s*<\/div>/,
  ''
);

// Add to desktop header
const langSwitcherDesktop = `
            <div className="flex bg-slate-100 dark:bg-slate-800 p-0.5 rounded-lg border border-slate-200 dark:border-slate-700">
              <button
                onClick={() => setLang("it")}
                className={\`px-2.5 py-1 rounded text-[10px] font-bold \${lang === "it" ? "bg-white dark:bg-slate-700 text-blue-600 dark:text-blue-400 shadow-sm" : "text-slate-500 dark:text-slate-400"}\`}
              >
                IT
              </button>
              <button
                onClick={() => setLang("en")}
                className={\`px-2.5 py-1 rounded text-[10px] font-bold \${lang === "en" ? "bg-white dark:bg-slate-700 text-blue-600 dark:text-blue-400 shadow-sm" : "text-slate-500 dark:text-slate-400"}\`}
              >
                EN
              </button>
            </div>
            `;

app = app.replace(
  '<div className="flex items-center gap-5">',
  '<div className="flex items-center gap-5">\n' + langSwitcherDesktop
);

// Mobile header language switcher already looks fine (it's at the top right)
// Let's check it anyway to make sure it respects dark mode
app = app.replace(
  /<div className="flex bg-slate-100 p-0\.5 rounded-lg border border-slate-200">\s*<button\s*onClick=\{\(\) => setLang\("it"\)\}\s*className=\{`px-2 py-0\.5 rounded text-\[10px\] font-bold \$\{lang === "it" \? "bg-white text-blue-600 shadow-xs" : "text-slate-400"\}`\}\s*>\s*IT\s*<\/button>\s*<button\s*onClick=\{\(\) => setLang\("en"\)\}\s*className=\{`px-2 py-0\.5 rounded text-\[10px\] font-bold \$\{lang === "en" \? "bg-white text-blue-600 shadow-xs" : "text-slate-400"\}`\}\s*>\s*EN\s*<\/button>\s*<\/div>/,
  langSwitcherDesktop
);

fs.writeFileSync('src/App.tsx', app);
