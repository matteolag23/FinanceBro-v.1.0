import fs from 'fs';

let sv = fs.readFileSync('src/components/SettingsView.tsx', 'utf-8');

// Import User type from firebase
sv = sv.replace(
  'import { Moon, Sun, Monitor, Trash2, Shield, Bell } from "lucide-react";',
  'import { Moon, Sun, Monitor, Trash2, Shield, Bell } from "lucide-react";\nimport { User } from "firebase/auth";'
);

// Add user prop
sv = sv.replace(
  'onLogout: () => void;\n}',
  'onLogout: () => void;\n  user?: User | null;\n}'
);
sv = sv.replace(
  'export default function SettingsView({ lang, theme, setTheme, onResetData, onLogout }: SettingsViewProps) {',
  'export default function SettingsView({ lang, theme, setTheme, onResetData, onLogout, user }: SettingsViewProps) {'
);

// Replace hardcoded "Matteo" and email
sv = sv.replace(
  '<p className="font-semibold text-slate-900 dark:text-white">Matteo</p>',
  '<p className="font-semibold text-slate-900 dark:text-white">{user?.displayName || "User"}</p>'
);
sv = sv.replace(
  '<p className="text-sm text-slate-500 dark:text-slate-500 dark:text-slate-400">matteolag23@gmail.com</p>',
  '<p className="text-sm text-slate-500 dark:text-slate-500 dark:text-slate-400">{user?.email}</p>'
);
sv = sv.replace(
  '<div className="w-10 h-10 rounded-full bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300 font-bold flex items-center justify-center font-display">\n                    M\n                  </div>',
  '<div className="w-10 h-10 rounded-full bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300 font-bold flex items-center justify-center font-display">\n                    {user?.email?.charAt(0).toUpperCase() || "U"}\n                  </div>'
);
fs.writeFileSync('src/components/SettingsView.tsx', sv);

// Also pass user in App.tsx
let app = fs.readFileSync('src/App.tsx', 'utf-8');
app = app.replace(
  'onLogout={() => auth.signOut()}',
  'onLogout={() => auth.signOut()}\n                user={user}'
);
fs.writeFileSync('src/App.tsx', app);
