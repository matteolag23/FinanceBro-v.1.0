const fs = require('fs');
let content = fs.readFileSync('src/App.tsx', 'utf-8');

const importBtnMobile = `                <button
                  onClick={() => {
                    setActiveTab("import");
                    setMobileMenuOpen(false);
                  }}
                  className={\`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all \${
                    activeTab === "import" ? "bg-blue-600 text-white" : "text-slate-400 hover:text-white hover:bg-slate-800/60"
                  }\`}
                >
                  <FileSpreadsheet className="w-4.5 h-4.5 opacity-80" />
                  {t.importSpreadsheet}
                </button>`;

content = content.replace(importBtnMobile + '\n\n', '');

content = content.replace(
  '                  <Target className="w-4.5 h-4.5 opacity-80" />\n                  {t.savingsGoals}\n                </button>',
  `                  <Target className="w-4.5 h-4.5 opacity-80" />\n                  {t.savingsGoals}\n                </button>\n\n${importBtnMobile}`
);

fs.writeFileSync('src/App.tsx', content);
