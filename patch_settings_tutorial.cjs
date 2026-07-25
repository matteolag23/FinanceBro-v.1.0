const fs = require('fs');
let content = fs.readFileSync('src/components/SettingsView.tsx', 'utf-8');

// Update imports
content = content.replace(
  'import { Moon, Sun, Monitor, Trash2, Shield, Bell, Globe, X } from "lucide-react";',
  'import { Moon, Sun, Monitor, Trash2, Shield, Bell, Globe, X, HelpCircle, CheckCircle } from "lucide-react";'
);

// Add tutorial state
content = content.replace(
  'const [geminiApiKey, setGeminiApiKey] = useState(() => localStorage.getItem("gemini_api_key") || "");',
  'const [geminiApiKey, setGeminiApiKey] = useState(() => localStorage.getItem("gemini_api_key") || "");\n  const [showTutorial, setShowTutorial] = useState(false);\n  const [showSavedMsg, setShowSavedMsg] = useState(false);\n'
);

// Update handleSaveApiKey
content = content.replace(
  /const handleSaveApiKey = \(key: string\) => \{[\s\S]*?\};\n/,
  `const handleSaveApiKey = (key: string) => {
    setGeminiApiKey(key);
    if (key.trim()) {
      localStorage.setItem("gemini_api_key", key.trim());
      if (key.trim().startsWith("AIza")) {
        setShowSavedMsg(true);
        setTimeout(() => setShowSavedMsg(false), 3000);
      }
    } else {
      localStorage.removeItem("gemini_api_key");
      setShowSavedMsg(false);
    }
  };\n`
);

// Update section
const newSection = `          {/* Gemini API Key Section */}
          <section>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">
                Chiave API Gemini (Opzionale)
              </h3>
            </div>
            <div className="bg-slate-50 dark:bg-slate-950/50 rounded-2xl p-4 border border-slate-100 dark:border-slate-800 space-y-3">
              <p className="text-sm text-slate-500 dark:text-slate-400">
                Inserisci la tua chiave API di Gemini per non utilizzare i limiti condivisi dell'app. La tua chiave viene salvata solo localmente in questo browser.
              </p>
              
              <div className="flex items-center gap-2 relative">
                <input 
                  type="password" 
                  value={geminiApiKey}
                  onChange={(e) => handleSaveApiKey(e.target.value)}
                  placeholder="AIzaSy..."
                  className="flex-1 px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none transition-all font-mono text-sm"
                />
                <button
                  type="button"
                  onClick={() => setShowTutorial(true)}
                  className="p-3 bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 rounded-xl hover:bg-blue-100 dark:hover:bg-blue-900/40 transition-colors border border-blue-100 dark:border-blue-800/30 flex items-center justify-center shrink-0"
                  title="Come ottenere la chiave?"
                >
                  <HelpCircle className="w-5 h-5" />
                </button>
                
                {showSavedMsg && (
                  <div className="absolute -bottom-8 left-2 flex items-center gap-1.5 text-emerald-600 dark:text-emerald-400 text-sm font-medium animate-in fade-in slide-in-from-top-2">
                    <CheckCircle className="w-4 h-4" />
                    Chiave valida e salvata!
                  </div>
                )}
              </div>
            </div>
          </section>`;

content = content.replace(
  /\{\/\* Gemini API Key Section \*\/\}[\s\S]*?\{\/\* Account Section \*\/\}/,
  newSection + '\n          {/* Account Section */}'
);

// Add tutorial modal at the end of the component
const tutorialModal = `
      {/* Tutorial Modal */}
      {showTutorial && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm animate-in fade-in">
          <div className="bg-white dark:bg-slate-900 rounded-2xl max-w-lg w-full p-6 shadow-2xl border border-slate-200 dark:border-slate-800 relative max-h-[90vh] overflow-y-auto">
            <button 
              onClick={() => setShowTutorial(false)}
              className="absolute top-4 right-4 p-2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 bg-slate-100 dark:bg-slate-800 rounded-full transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
            
            <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-4 pr-8">Come ottenere una chiave API Gemini</h2>
            
            <div className="space-y-4 text-slate-600 dark:text-slate-400 text-sm">
              <p>Per utilizzare l'Intelligenza Artificiale dell'app, ti consigliamo di ottenere una tua chiave personale gratuita da Google.</p>
              
              <ol className="list-decimal list-inside space-y-3 pl-2">
                <li>Vai su <a href="https://aistudio.google.com/app/apikey" target="_blank" rel="noopener noreferrer" className="text-blue-600 dark:text-blue-400 font-medium hover:underline">Google AI Studio</a> e accedi con il tuo account Google.</li>
                <li>Clicca sul pulsante <strong>"Create API key"</strong>.</li>
                <li>Seleziona o crea un progetto Google Cloud.</li>
                <li>Copia la chiave generata (inizia con <code>AIza...</code>).</li>
                <li>Torna qui e incollala nel campo precedente.</li>
              </ol>
              
              <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-xl mt-6 border border-blue-100 dark:border-blue-900/50 text-blue-800 dark:text-blue-300">
                <strong>Nota sulla privacy:</strong> La tua chiave viene salvata esclusivamente nella memoria locale del tuo browser. Non viene salvata sui nostri server.
              </div>
            </div>
            
            <button 
              onClick={() => setShowTutorial(false)}
              className="mt-6 w-full py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold transition-all"
            >
              Ho capito
            </button>
          </div>
        </div>
      )}
`;

content = content.replace(
  /    <\/div>\s*<\/div>\s*<\/div>\s*<\/div>\s*\);\s*\}/,
  `    </div>\n    </div>\n    </div>\n${tutorialModal}\n    </div>\n  );\n}`
);

fs.writeFileSync('src/components/SettingsView.tsx', content);
