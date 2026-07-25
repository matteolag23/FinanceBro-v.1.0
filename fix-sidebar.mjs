import fs from 'fs';
let app = fs.readFileSync('src/App.tsx', 'utf-8');

// Remove desktop reset button
app = app.replace(
  /<button\s+onClick=\{handleResetAllData\}\s+className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all text-rose-400 hover:text-white hover:bg-rose-950\/40 mt-4 border border-rose-900\/30"\s+id="btn-reset-data"\s*>\s*<Trash2 className="w-4\.5 h-4\.5 opacity-80 text-rose-400" \/>\s*\{lang === "it" \? "Azzera Tutti i Dati" : "Reset All Data"\}\s*<\/button>/,
  ''
);

// Remove mobile reset button
app = app.replace(
  /<button\s+onClick=\{\(\) => \{\s*handleResetAllData\(\);\s*setMobileMenuOpen\(false\);\s*\}\}\s+className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all text-rose-400 hover:text-white hover:bg-rose-950\/40 mt-4 border border-rose-900\/30"\s*>\s*<Trash2 className="w-4\.5 h-4\.5 opacity-80 text-rose-400" \/>\s*\{lang === "it" \? "Azzera Tutti i Dati" : "Reset All Data"\}\s*<\/button>/,
  ''
);

fs.writeFileSync('src/App.tsx', app);
