import fs from 'fs';
let code = fs.readFileSync('src/App.tsx', 'utf-8');

// Sidebar Desktop Settings Button
const desktopSettingsBtn = `
          <button
            onClick={() => setActiveTab("settings")}
            className={\`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all \${
              activeTab === "settings" ? "bg-blue-600 text-white" : "text-slate-400 hover:text-white hover:bg-slate-800/60"
            }\`}
          >
            <Settings className="w-4.5 h-4.5 opacity-80" />
            {lang === "it" ? "Impostazioni" : "Settings"}
          </button>
`;
code = code.replace(
  '{lang === "it" ? "Azzera Tutti i Dati" : "Reset All Data"}\n          </button>',
  `{lang === "it" ? "Azzera Tutti i Dati" : "Reset All Data"}\n          </button>\n${desktopSettingsBtn}`
);

// Sidebar Mobile Settings Button
const mobileSettingsBtn = `
                <button
                  onClick={() => {
                    setActiveTab("settings");
                    setMobileMenuOpen(false);
                  }}
                  className={\`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all \${
                    activeTab === "settings" ? "bg-blue-600 text-white" : "text-slate-400 hover:text-white hover:bg-slate-800/60"
                  }\`}
                >
                  <Settings className="w-4.5 h-4.5 opacity-80" />
                  {lang === "it" ? "Impostazioni" : "Settings"}
                </button>
`;
code = code.replace(
  '{lang === "it" ? "Azzera Tutti i Dati" : "Reset All Data"}\n                </button>',
  `{lang === "it" ? "Azzera Tutti i Dati" : "Reset All Data"}\n                </button>\n${mobileSettingsBtn}`
);


// Replace Desktop Header Profile click
code = code.replace(
  'className="flex items-center gap-2.5">',
  'className="flex items-center gap-2.5 cursor-pointer hover:opacity-80 transition-opacity" onClick={() => setActiveTab("settings")}>'
);

// Render SettingsView
code = code.replace(
  '{activeTab === "goals" && (',
  `{activeTab === "settings" && (
              <SettingsView 
                lang={lang}
                theme={theme}
                setTheme={setTheme}
                onResetData={handleResetAllData}
                onLogout={() => setIsLoggedIn(false)}
              />
            )}
            {activeTab === "goals" && (`
);

fs.writeFileSync('src/App.tsx', code);
