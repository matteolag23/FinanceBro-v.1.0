import fs from 'fs';

let sv = fs.readFileSync('src/components/SettingsView.tsx', 'utf-8');

sv = sv.replace(
  'interface SettingsViewProps {',
  'interface SettingsViewProps {\n  onUpdateUserName: (name: string) => void;'
);

sv = sv.replace(
  'export default function SettingsView({ lang, theme, setTheme, onResetData, onLogout, user }: SettingsViewProps) {',
  'export default function SettingsView({ lang, theme, setTheme, onResetData, onLogout, user, onUpdateUserName }: SettingsViewProps) {'
);

const accountSection = `          {/* Account Section */}
          <section>
            <h3 className="text-sm font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-4">
              Account
            </h3>
            <div className="bg-slate-50 dark:bg-slate-950/50 rounded-2xl p-4 border border-slate-100 dark:border-slate-800 space-y-4">
              <div className="flex flex-col md:flex-row md:items-center justify-between p-2 gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300 font-bold flex items-center justify-center font-display">
                    {user?.displayName?.charAt(0).toUpperCase() || user?.email?.charAt(0).toUpperCase() || "U"}
                  </div>
                  <div>
                    <input 
                      type="text" 
                      defaultValue={user?.displayName || "User"}
                      onBlur={(e) => onUpdateUserName(e.target.value)}
                      className="font-semibold text-slate-900 dark:text-white bg-transparent border-b border-transparent hover:border-slate-300 dark:hover:border-slate-600 focus:border-blue-500 focus:outline-none transition-colors px-1 -ml-1"
                    />
                    <p className="text-sm text-slate-500 dark:text-slate-400 px-1">{user?.email}</p>
                  </div>
                </div>
                <button onClick={onLogout} className="px-4 py-2 bg-slate-200 dark:bg-slate-700 hover:bg-slate-300 dark:hover:bg-slate-600 text-slate-800 dark:text-slate-200 rounded-xl text-sm font-semibold transition-colors shrink-0">
                  {lang === 'it' ? 'Esci' : 'Sign Out'}
                </button>
              </div>
            </div>
          </section>`;

sv = sv.replace(
  /\{\/\* Account Section \*\/\}[\s\S]*?\{\/\* Data Section \*\/\}/,
  accountSection + '\n\n          {/* Data Section */}'
);

fs.writeFileSync('src/components/SettingsView.tsx', sv);

let app = fs.readFileSync('src/App.tsx', 'utf-8');
app = app.replace(
  'onResetData={handleResetAllData}',
  'onResetData={handleResetAllData}\n                onUpdateUserName={(name) => {\n                  if (user) {\n                    const updated = { ...user, displayName: name };\n                    setUser(updated);\n                  }\n                }}'
);
fs.writeFileSync('src/App.tsx', app);
