import React, { useState, useRef } from "react";
import { Language, TRANSLATIONS } from "../types";
import { Moon, Sun, Monitor, Trash2, Shield, Bell, Globe, X, HelpCircle, CheckCircle } from "lucide-react";
import { CustomUser } from "./LoginView";

interface SettingsViewProps {
  onUpdateUserName: (name: string) => void;
  lang: Language;
  setLang: (lang: Language) => void;
  theme: "light" | "dark" | "system";
  setTheme: (theme: "light" | "dark" | "system") => void;
  onResetData: () => void;
  onLogout: () => void;
  user?: CustomUser | null;
  onClose: () => void;
}

export default function SettingsView({ lang, setLang, theme, setTheme, onResetData, onLogout, user, onUpdateUserName, onClose }: SettingsViewProps) {
  const t = TRANSLATIONS[lang];
  const [showConfirm, setShowConfirm] = useState(false);
  const [geminiApiKey, setGeminiApiKey] = useState(() => localStorage.getItem("gemini_api_key") || "");
  const [showTutorial, setShowTutorial] = useState(false);
  const [showSavedMsg, setShowSavedMsg] = useState(false);
  const saveTimeoutRef = useRef<NodeJS.Timeout | null>(null);


  const handleSaveApiKey = (key: string) => {
    setGeminiApiKey(key);
    if (key.trim()) {
      localStorage.setItem("gemini_api_key", key.trim());
      if (key.trim().startsWith("AIza")) {
        setShowSavedMsg(true);
        if (saveTimeoutRef.current) clearTimeout(saveTimeoutRef.current);
        saveTimeoutRef.current = setTimeout(() => setShowSavedMsg(false), 3000);
      }
    } else {
      localStorage.removeItem("gemini_api_key");
      setShowSavedMsg(false);
    }
  };


  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6" id="settings-modal">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />
      
      {/* Modal Dialog */}
      <div className="relative w-full max-w-2xl bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-slate-100 dark:border-slate-800 max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-slate-100 dark:border-slate-800 shrink-0">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white font-display">
            {lang === 'it' ? 'Impostazioni' : 'Settings'}
          </h2>
          <button 
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 rounded-full transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto">
          <div className="space-y-8">
          {/* Language Section */}
          <section>
            <h3 className="text-sm font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-4">
              {t.languageName}
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              <button 
                onClick={() => setLang("it")}
                className={`flex flex-col items-center justify-center p-3 rounded-2xl border-2 transition-all ${lang === 'it' ? 'border-blue-600 bg-blue-50 dark:bg-blue-900/20' : 'border-slate-100 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700'}`}
              >
                <span className="text-2xl mb-1">🇮🇹</span>
                <span className={`font-semibold text-sm ${lang === 'it' ? 'text-blue-700 dark:text-blue-400' : 'text-slate-600 dark:text-slate-400'}`}>
                  Italiano
                </span>
              </button>
              
              <button 
                onClick={() => setLang("en")}
                className={`flex flex-col items-center justify-center p-3 rounded-2xl border-2 transition-all ${lang === 'en' ? 'border-blue-600 bg-blue-50 dark:bg-blue-900/20' : 'border-slate-100 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700'}`}
              >
                <span className="text-2xl mb-1">🇬🇧/🇺🇸</span>
                <span className={`font-semibold text-sm ${lang === 'en' ? 'text-blue-700 dark:text-blue-400' : 'text-slate-600 dark:text-slate-400'}`}>
                  English
                </span>
              </button>

              <button 
                onClick={() => setLang("fr")}
                className={`flex flex-col items-center justify-center p-3 rounded-2xl border-2 transition-all ${lang === 'fr' ? 'border-blue-600 bg-blue-50 dark:bg-blue-900/20' : 'border-slate-100 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700'}`}
              >
                <span className="text-2xl mb-1">🇫🇷</span>
                <span className={`font-semibold text-sm ${lang === 'fr' ? 'text-blue-700 dark:text-blue-400' : 'text-slate-600 dark:text-slate-400'}`}>
                  Français
                </span>
              </button>

              <button 
                onClick={() => setLang("es")}
                className={`flex flex-col items-center justify-center p-3 rounded-2xl border-2 transition-all ${lang === 'es' ? 'border-blue-600 bg-blue-50 dark:bg-blue-900/20' : 'border-slate-100 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700'}`}
              >
                <span className="text-2xl mb-1">🇪🇸</span>
                <span className={`font-semibold text-sm ${lang === 'es' ? 'text-blue-700 dark:text-blue-400' : 'text-slate-600 dark:text-slate-400'}`}>
                  Español
                </span>
              </button>

              <button 
                onClick={() => setLang("de")}
                className={`flex flex-col items-center justify-center p-3 rounded-2xl border-2 transition-all ${lang === 'de' ? 'border-blue-600 bg-blue-50 dark:bg-blue-900/20' : 'border-slate-100 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700'}`}
              >
                <span className="text-2xl mb-1">🇩🇪</span>
                <span className={`font-semibold text-sm ${lang === 'de' ? 'text-blue-700 dark:text-blue-400' : 'text-slate-600 dark:text-slate-400'}`}>
                  Deutsch
                </span>
              </button>
            </div>
          </section>

          {/* Appearance Section */}
          <section>
            <h3 className="text-sm font-bold text-slate-400 dark:text-slate-500 dark:text-slate-500 uppercase tracking-wider mb-4">
              {t.appearance}
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <button 
                onClick={() => setTheme("light")}
                className={`flex flex-col items-center justify-center p-4 rounded-2xl border-2 transition-all ${theme === 'light' ? 'border-blue-600 bg-blue-50 dark:bg-blue-900/20' : 'border-slate-100 dark:border-slate-800 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700'}`}
              >
                <Sun className={`w-8 h-8 mb-2 ${theme === 'light' ? 'text-blue-600' : 'text-slate-400'}`} />
                <span className={`font-semibold ${theme === 'light' ? 'text-blue-700 dark:text-blue-400' : 'text-slate-600 dark:text-slate-400 dark:text-slate-300'}`}>
                  {t.light}
                </span>
              </button>
              
              <button 
                onClick={() => setTheme("dark")}
                className={`flex flex-col items-center justify-center p-4 rounded-2xl border-2 transition-all ${theme === 'dark' ? 'border-blue-600 bg-blue-50 dark:bg-blue-900/20' : 'border-slate-100 dark:border-slate-800 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700'}`}
              >
                <Moon className={`w-8 h-8 mb-2 ${theme === 'dark' ? 'text-blue-600' : 'text-slate-400'}`} />
                <span className={`font-semibold ${theme === 'dark' ? 'text-blue-700 dark:text-blue-400' : 'text-slate-600 dark:text-slate-400 dark:text-slate-300'}`}>
                  {t.dark}
                </span>
              </button>

              <button 
                onClick={() => setTheme("system")}
                className={`flex flex-col items-center justify-center p-4 rounded-2xl border-2 transition-all ${theme === 'system' ? 'border-blue-600 bg-blue-50 dark:bg-blue-900/20' : 'border-slate-100 dark:border-slate-800 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700'}`}
              >
                <Monitor className={`w-8 h-8 mb-2 ${theme === 'system' ? 'text-blue-600' : 'text-slate-400'}`} />
                <span className={`font-semibold ${theme === 'system' ? 'text-blue-700 dark:text-blue-400' : 'text-slate-600 dark:text-slate-400 dark:text-slate-300'}`}>
                  {t.system}
                </span>
              </button>
            </div>
          </section>

                    
                    {/* Gemini API Key Section */}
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
              </div>
              
              {showSavedMsg && (
                <div className="flex items-center gap-1.5 text-emerald-600 dark:text-emerald-400 text-sm font-medium animate-in fade-in slide-in-from-top-2 pt-1 pl-2">
                  <CheckCircle className="w-4 h-4" />
                  Chiave valida e salvata correttamente!
                </div>
              )}
            </div>
          </section>
          {/* Account Section */}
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
                  {t.signOut}
                </button>
              </div>
            </div>
          </section>

          {/* Data Section */}
          <section>
            <h3 className="text-sm font-bold text-slate-400 dark:text-slate-500 dark:text-slate-500 uppercase tracking-wider mb-4">
              {t.data}
            </h3>
            <div className="bg-rose-50 dark:bg-rose-950/30 rounded-2xl p-4 border border-rose-100 dark:border-rose-900 flex flex-col md:flex-row items-center justify-between gap-4">
              <div>
                <p className="font-semibold text-rose-900 dark:text-rose-400">
                  {t.dangerZone}
                </p>
                <p className="text-sm text-rose-700 dark:text-rose-500 mt-1">
                  {t.deleteDataDesc}
                </p>
              </div>
                            {!showConfirm ? (
                <button 
                  onClick={() => setShowConfirm(true)}
                  className="shrink-0 px-5 py-2.5 bg-rose-600 hover:bg-rose-700 text-white rounded-xl font-semibold flex items-center gap-2 transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                  {t.resetData}
                </button>
              ) : (
                <div className="flex flex-col sm:flex-row items-center gap-3">
                  <span className="text-sm font-semibold text-rose-800 dark:text-rose-400">
                    {t.areYouSure}
                  </span>
                  <div className="flex items-center gap-2">
                    <button 
                      onClick={() => setShowConfirm(false)}
                      className="px-4 py-2 bg-slate-200 dark:bg-slate-700 hover:bg-slate-300 dark:hover:bg-slate-600 text-slate-800 dark:text-slate-200 rounded-xl text-sm font-semibold transition-colors shrink-0"
                    >
                      {t.cancelBtn}
                    </button>
                    <button 
                      onClick={() => {
                        setShowConfirm(false);
                        onResetData();
                      }}
                      className="px-4 py-2 bg-rose-600 hover:bg-rose-700 text-white rounded-xl text-sm font-semibold transition-colors shrink-0"
                    >
                      {t.yesDelete}
                    </button>
                  </div>
                </div>
              )}
            </div>
          </section>
        </div>
    </div>
    </div>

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

    </div>
  );
}
