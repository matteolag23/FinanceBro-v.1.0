import fs from 'fs';

let app = fs.readFileSync('src/App.tsx', 'utf-8');

app = app.replace(
  /<div className="relative p-1\.5 text-slate-400 hover:text-slate-600 cursor-pointer transition-colors" title="Notifiche">\s*<div className="absolute top-1 right-1 w-2 h-2 bg-rose-500 rounded-full"><\/div>\s*<span className="text-lg">🔔<\/span>\s*<\/div>/,
  '<button onClick={() => alert(lang === "it" ? "Nessuna nuova notifica" : "No new notifications")} className="relative p-2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 cursor-pointer transition-colors" title="Notifiche">\n              <Bell className="w-5 h-5" />\n            </button>'
);

// We need to import Bell in App.tsx
app = app.replace(
  'import { LayoutDashboard, ReceiptText, Sparkles, UploadCloud, TrendingUp, Settings, Menu, X, Plus, LogOut, Trash2, Target } from "lucide-react";',
  'import { LayoutDashboard, ReceiptText, Sparkles, UploadCloud, TrendingUp, Settings, Menu, X, Plus, LogOut, Trash2, Target, Bell } from "lucide-react";'
);

// We also need to fix user display name in settings view.
fs.writeFileSync('src/App.tsx', app);
