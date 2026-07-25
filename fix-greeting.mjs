import fs from 'fs';
let app = fs.readFileSync('src/App.tsx', 'utf-8');
app = app.replace(
  '              {lang === "it" ? "Bentornato, Matteo" : "Welcome back, Matteo"}',
  '              {lang === "it" ? `Bentornato, ${user?.displayName || user?.email?.split("@")[0] || "User"}` : `Welcome back, ${user?.displayName || user?.email?.split("@")[0] || "User"}`}'
);
// Fix the other one if it is there
app = app.replace(
  '<span className="text-xs font-bold text-slate-700 leading-none">Matteo</span>',
  '<span className="text-xs font-bold text-slate-700 leading-none">{user?.displayName || user?.email?.split("@")[0] || "User"}</span>'
);
fs.writeFileSync('src/App.tsx', app);
