const fs = require('fs');
let content = fs.readFileSync('src/components/SettingsView.tsx', 'utf-8');

// Add state for API Key
content = content.replace(
  'const [showConfirm, setShowConfirm] = useState(false);',
  'const [showConfirm, setShowConfirm] = useState(false);\n  const [geminiApiKey, setGeminiApiKey] = useState(() => localStorage.getItem("gemini_api_key") || "");\n\n  const handleSaveApiKey = (key: string) => {\n    setGeminiApiKey(key);\n    if (key.trim()) {\n      localStorage.setItem("gemini_api_key", key.trim());\n    } else {\n      localStorage.removeItem("gemini_api_key");\n    }\n  };\n'
);

// Add API Key section
const apiKeySection = `
          {/* Gemini API Key Section */}
          <section>
            <h3 className="text-sm font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-4">
              Chiave API Gemini (Opzionale)
            </h3>
            <div className="bg-slate-50 dark:bg-slate-950/50 rounded-2xl p-4 border border-slate-100 dark:border-slate-800 space-y-3">
              <p className="text-sm text-slate-500 dark:text-slate-400">
                Inserisci la tua chiave API di Gemini per non utilizzare i limiti condivisi dell'app. La tua chiave viene salvata solo localmente in questo browser.
              </p>
              <input 
                type="password" 
                value={geminiApiKey}
                onChange={(e) => handleSaveApiKey(e.target.value)}
                placeholder="AIzaSy..."
                className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none transition-all font-mono text-sm"
              />
            </div>
          </section>
`;

content = content.replace(
  '{/* Account Section */}',
  apiKeySection + '\n          {/* Account Section */}'
);

fs.writeFileSync('src/components/SettingsView.tsx', content);
