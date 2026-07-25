const fs = require('fs');
let content = fs.readFileSync('src/App.tsx', 'utf-8');

const importBtnDesktop = `          <button
            onClick={() => setActiveTab("import")}
            className={\`w-full flex items-center \${isSidebarCollapsed ? "justify-center px-0" : "gap-3 px-4"} py-3 rounded-xl text-sm font-semibold transition-all \${
              activeTab === "import"
                ? "bg-blue-600 text-white shadow-lg shadow-blue-600/10"
                : "text-slate-400 hover:text-white hover:bg-slate-800/60"
            }\`}
            title={isSidebarCollapsed ? t.importSpreadsheet : undefined}
          >
            <FileSpreadsheet className={\`w-5 h-5 shrink-0 \${activeTab === "import" ? "opacity-100" : "opacity-80"}\`} />
            {!isSidebarCollapsed && <span className="truncate">{t.importSpreadsheet}</span>}
          </button>`;

content = content.replace(importBtnDesktop + '\n\n', '');
// re-add it after goals
content = content.replace(
  '            {!isSidebarCollapsed && <span className="truncate">{t.savingsGoals}</span>}\n          </button>\n        </nav>',
  `            {!isSidebarCollapsed && <span className="truncate">{t.savingsGoals}</span>}\n          </button>\n\n${importBtnDesktop}\n        </nav>`
);

fs.writeFileSync('src/App.tsx', content);
