import fs from 'fs';
let sv = fs.readFileSync('src/components/SettingsView.tsx', 'utf-8');

// Import useState
sv = sv.replace(
  'import React from "react";',
  'import React, { useState } from "react";'
);

// Add state for reset confirm
sv = sv.replace(
  'const t = TRANSLATIONS[lang];',
  'const t = TRANSLATIONS[lang];\n  const [showConfirm, setShowConfirm] = useState(false);'
);

// Modify the button to show confirm instead of calling onResetData directly
const originalButton = `<button 
                onClick={onResetData}
                className="shrink-0 px-5 py-2.5 bg-rose-600 hover:bg-rose-700 text-white rounded-xl font-semibold flex items-center gap-2 transition-colors"
              >
                <Trash2 className="w-4 h-4" />
                {lang === 'it' ? 'Azzera Dati' : 'Reset Data'}
              </button>`;
              
const newButtonAndModal = `              {!showConfirm ? (
                <button 
                  onClick={() => setShowConfirm(true)}
                  className="shrink-0 px-5 py-2.5 bg-rose-600 hover:bg-rose-700 text-white rounded-xl font-semibold flex items-center gap-2 transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                  {lang === 'it' ? 'Azzera Dati' : 'Reset Data'}
                </button>
              ) : (
                <div className="flex flex-col sm:flex-row items-center gap-3">
                  <span className="text-sm font-semibold text-rose-800 dark:text-rose-400">
                    {lang === 'it' ? 'Sei sicuro?' : 'Are you sure?'}
                  </span>
                  <div className="flex items-center gap-2">
                    <button 
                      onClick={() => setShowConfirm(false)}
                      className="px-4 py-2 bg-slate-200 dark:bg-slate-700 hover:bg-slate-300 dark:hover:bg-slate-600 text-slate-800 dark:text-slate-200 rounded-xl text-sm font-semibold transition-colors shrink-0"
                    >
                      {lang === 'it' ? 'Annulla' : 'Cancel'}
                    </button>
                    <button 
                      onClick={() => {
                        setShowConfirm(false);
                        onResetData();
                      }}
                      className="px-4 py-2 bg-rose-600 hover:bg-rose-700 text-white rounded-xl text-sm font-semibold transition-colors shrink-0"
                    >
                      {lang === 'it' ? 'Sì, Elimina' : 'Yes, Delete'}
                    </button>
                  </div>
                </div>
              )}`;

sv = sv.replace(originalButton, newButtonAndModal);

fs.writeFileSync('src/components/SettingsView.tsx', sv);

let app = fs.readFileSync('src/App.tsx', 'utf-8');
app = app.replace(
  /const handleResetAllData = \(\) => \{[\s\S]*?if \(confirmed\) \{/,
  `const handleResetAllData = () => {
    {`
);
app = app.replace(
  'const confirmed = window.confirm',
  ''
);

fs.writeFileSync('src/App.tsx', app);
