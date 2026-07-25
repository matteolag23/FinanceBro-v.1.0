import fs from 'fs';
let app = fs.readFileSync('src/App.tsx', 'utf-8');

app = app.replace(
  /<div className="flex items-center gap-2\.5 cursor-pointer hover:opacity-80 transition-opacity" onClick=\{\(\) => setActiveTab\("settings"\)\}>\s*<button\s*onClick=\{\(\) => setMobileMenuOpen\(!mobileMenuOpen\)\}\s*className="p-2 text-slate-500 dark:text-slate-400 hover:text-slate-950 dark:hover:text-white hover:bg-slate-50 dark:hover:bg-slate-800 rounded-xl transition-colors"\s*id="mobile-menu-trigger"\s*>\s*\{mobileMenuOpen \? <X className="w-5 h-5" \/> : <Menu className="w-5 h-5" \/>\}\s*<\/button>\s*<div className="flex items-center gap-2">\s*<Logo className="w-8 h-8" withText lang=\{lang\} \/>\s*<\/div>\s*<\/div>/,
  `<div className="flex items-center gap-2.5">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-slate-500 dark:text-slate-400 hover:text-slate-950 dark:hover:text-white hover:bg-slate-50 dark:hover:bg-slate-800 rounded-xl transition-colors"
              id="mobile-menu-trigger"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
            <div className="flex items-center gap-2 cursor-pointer hover:opacity-80 transition-opacity" onClick={() => setActiveTab("dashboard")}>
              <Logo className="w-8 h-8" withText lang={lang} />
            </div>
          </div>`
);

fs.writeFileSync('src/App.tsx', app);
