const fs = require('fs');
let content = fs.readFileSync('src/App.tsx', 'utf-8');

// Add ChevronLeft, ChevronRight imports
content = content.replace(
  '  Target,\n  Trash2,\n  Bell,\n} from "lucide-react";',
  '  Target,\n  Trash2,\n  Bell,\n  ChevronLeft,\n  ChevronRight,\n} from "lucide-react";'
);

// Add isSidebarCollapsed state
content = content.replace(
  'const [isSettingsOpen, setIsSettingsOpen] = useState(false);',
  'const [isSettingsOpen, setIsSettingsOpen] = useState(false);\n  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);'
);

// Change layout to h-screen
content = content.replace(
  '<div className="min-h-screen bg-[#F8FAFC] dark:bg-slate-950 flex font-sans antialiased text-slate-800 dark:text-slate-200" id="app-root">',
  '<div className="h-[100dvh] bg-[#F8FAFC] dark:bg-slate-950 flex font-sans antialiased text-slate-800 dark:text-slate-200 overflow-hidden" id="app-root">'
);

// Main content container
content = content.replace(
  '<div className="flex-1 flex flex-col min-h-screen overflow-hidden">',
  '<div className="flex-1 flex flex-col h-full overflow-hidden relative">'
);

// Replace the desktop sidebar
const oldSidebar = `<aside className="hidden md:flex w-64 bg-[#0F172A] dark:bg-slate-950 text-white flex-col shrink-0 border-r border-slate-800" id="desktop-sidebar">
        {/* Brand/Logo */}
        <div className="p-6 flex items-center gap-3 border-b border-slate-800/50">
          <div className="dark"><Logo className="w-9 h-9" withText lang={lang} /></div>
        </div>
        
        {/* Navigation */}
        <nav className="flex-1 px-4 py-6 space-y-1.5" id="desktop-nav">
          <button
            onClick={() => setActiveTab("dashboard")}
            className={\`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all \${
              activeTab === "dashboard"
                ? "bg-blue-600 text-white shadow-lg shadow-blue-600/10"
                : "text-slate-400 hover:text-white hover:bg-slate-800/60"
            }\`}
            id="tab-dashboard"
          >
            <LayoutDashboard className="w-4.5 h-4.5 opacity-80" />
            {t.dashboard}
          </button>

          <button
            onClick={() => {
              setSelectedMonth("all"); setSelectedCategory("all");
              setActiveTab("transactions");
            }}
            className={\`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all \${
              activeTab === "transactions"
                ? "bg-blue-600 text-white shadow-lg shadow-blue-600/10"
                : "text-slate-400 hover:text-white hover:bg-slate-800/60"
            }\`}
            id="tab-transactions"
          >
            <Receipt className="w-4.5 h-4.5 opacity-80" />
            {t.transactions}
          </button>

          <button
            onClick={() => setActiveTab("recommendations")}
            className={\`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all \${
              activeTab === "recommendations"
                ? "bg-blue-600 text-white shadow-lg shadow-blue-600/10"
                : "text-slate-400 hover:text-white hover:bg-slate-800/60"
            }\`}
            id="tab-recommendations"
          >
            <Sparkles className="w-4.5 h-4.5 opacity-80" />
            {t.recommendations}
          </button>

          <button
            onClick={() => setActiveTab("import")}
            className={\`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all \${
              activeTab === "import"
                ? "bg-blue-600 text-white shadow-lg shadow-blue-600/10"
                : "text-slate-400 hover:text-white hover:bg-slate-800/60"
            }\`}
            id="tab-import"
          >
            <FileSpreadsheet className="w-4.5 h-4.5 opacity-80" />
            {t.importSpreadsheet}
          </button>

          <button
            onClick={() => setActiveTab("predictions")}
            className={\`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all \${
              activeTab === "predictions"
                ? "bg-blue-600 text-white shadow-lg shadow-blue-600/10"
                : "text-slate-400 hover:text-white hover:bg-slate-800/60"
            }\`}
            id="tab-predictions"
          >
            <Brain className="w-4.5 h-4.5 opacity-80" />
            {t.mlPredictions}
          </button>

          <button
            onClick={() => setActiveTab("goals")}
            className={\`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all \${
              activeTab === "goals"
                ? "bg-blue-600 text-white shadow-lg shadow-blue-600/10"
                : "text-slate-400 hover:text-white hover:bg-slate-800/60"
            }\`}
            id="tab-goals"
          >
            <Target className="w-4.5 h-4.5 opacity-80" />
            {t.savingsGoals}
          </button>

          

        </nav>
      </aside>`;

const newSidebar = `<aside className={\`hidden md:flex \${isSidebarCollapsed ? "w-20" : "w-64"} transition-all duration-300 ease-in-out bg-[#0F172A] dark:bg-slate-950 text-white flex-col shrink-0 border-r border-slate-800 relative z-30\`} id="desktop-sidebar">
        
        {/* Toggle Collapse Button */}
        <button 
          onClick={() => setIsSidebarCollapsed(!isSidebarCollapsed)} 
          className="absolute -right-3.5 top-8 bg-slate-800 text-slate-300 hover:text-white p-1 rounded-full border border-slate-700 shadow-md z-40 transition-colors"
          title={isSidebarCollapsed ? "Espandi Menu" : "Riduci Menu"}
        >
          {isSidebarCollapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
        </button>

        {/* Brand/Logo */}
        <div className={\`p-6 flex items-center \${isSidebarCollapsed ? "justify-center px-4" : "gap-3"} border-b border-slate-800/50 min-h-[85px]\`}>
          <div className="dark">
             <Logo className={\`\${isSidebarCollapsed ? "w-8 h-8" : "w-9 h-9"} transition-all duration-300\`} withText={!isSidebarCollapsed} lang={lang} />
          </div>
        </div>
        
        {/* Navigation */}
        <nav className="flex-1 px-3 py-6 space-y-2 overflow-y-auto overflow-x-hidden" id="desktop-nav">
          <button
            onClick={() => setActiveTab("dashboard")}
            className={\`w-full flex items-center \${isSidebarCollapsed ? "justify-center px-0" : "gap-3 px-4"} py-3 rounded-xl text-sm font-semibold transition-all \${
              activeTab === "dashboard"
                ? "bg-blue-600 text-white shadow-lg shadow-blue-600/10"
                : "text-slate-400 hover:text-white hover:bg-slate-800/60"
            }\`}
            title={isSidebarCollapsed ? t.dashboard : undefined}
          >
            <LayoutDashboard className={\`w-5 h-5 shrink-0 \${activeTab === "dashboard" ? "opacity-100" : "opacity-80"}\`} />
            {!isSidebarCollapsed && <span className="truncate">{t.dashboard}</span>}
          </button>

          <button
            onClick={() => {
              setSelectedMonth("all"); setSelectedCategory("all");
              setActiveTab("transactions");
            }}
            className={\`w-full flex items-center \${isSidebarCollapsed ? "justify-center px-0" : "gap-3 px-4"} py-3 rounded-xl text-sm font-semibold transition-all \${
              activeTab === "transactions"
                ? "bg-blue-600 text-white shadow-lg shadow-blue-600/10"
                : "text-slate-400 hover:text-white hover:bg-slate-800/60"
            }\`}
            title={isSidebarCollapsed ? t.transactions : undefined}
          >
            <Receipt className={\`w-5 h-5 shrink-0 \${activeTab === "transactions" ? "opacity-100" : "opacity-80"}\`} />
            {!isSidebarCollapsed && <span className="truncate">{t.transactions}</span>}
          </button>

          <button
            onClick={() => setActiveTab("recommendations")}
            className={\`w-full flex items-center \${isSidebarCollapsed ? "justify-center px-0" : "gap-3 px-4"} py-3 rounded-xl text-sm font-semibold transition-all \${
              activeTab === "recommendations"
                ? "bg-blue-600 text-white shadow-lg shadow-blue-600/10"
                : "text-slate-400 hover:text-white hover:bg-slate-800/60"
            }\`}
            title={isSidebarCollapsed ? t.recommendations : undefined}
          >
            <Sparkles className={\`w-5 h-5 shrink-0 \${activeTab === "recommendations" ? "opacity-100" : "opacity-80"}\`} />
            {!isSidebarCollapsed && <span className="truncate">{t.recommendations}</span>}
          </button>

          <button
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
          </button>

          <button
            onClick={() => setActiveTab("predictions")}
            className={\`w-full flex items-center \${isSidebarCollapsed ? "justify-center px-0" : "gap-3 px-4"} py-3 rounded-xl text-sm font-semibold transition-all \${
              activeTab === "predictions"
                ? "bg-blue-600 text-white shadow-lg shadow-blue-600/10"
                : "text-slate-400 hover:text-white hover:bg-slate-800/60"
            }\`}
            title={isSidebarCollapsed ? t.mlPredictions : undefined}
          >
            <Brain className={\`w-5 h-5 shrink-0 \${activeTab === "predictions" ? "opacity-100" : "opacity-80"}\`} />
            {!isSidebarCollapsed && <span className="truncate">{t.mlPredictions}</span>}
          </button>

          <button
            onClick={() => setActiveTab("goals")}
            className={\`w-full flex items-center \${isSidebarCollapsed ? "justify-center px-0" : "gap-3 px-4"} py-3 rounded-xl text-sm font-semibold transition-all \${
              activeTab === "goals"
                ? "bg-blue-600 text-white shadow-lg shadow-blue-600/10"
                : "text-slate-400 hover:text-white hover:bg-slate-800/60"
            }\`}
            title={isSidebarCollapsed ? t.savingsGoals : undefined}
          >
            <Target className={\`w-5 h-5 shrink-0 \${activeTab === "goals" ? "opacity-100" : "opacity-80"}\`} />
            {!isSidebarCollapsed && <span className="truncate">{t.savingsGoals}</span>}
          </button>
        </nav>
      </aside>`;

content = content.replace(oldSidebar, newSidebar);

fs.writeFileSync('src/App.tsx', content);
