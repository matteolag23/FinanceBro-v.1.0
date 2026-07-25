import fs from 'fs';
let app = fs.readFileSync('src/App.tsx', 'utf-8');

// 1. Mobile Header: Remove the hamburger menu and center the logo, or keep the logo on the left and the user icon / lang switcher on the right.
// Currently the mobile header has:
// <div className="flex items-center gap-2.5">
//   <button id="mobile-menu-trigger">...Menu/X...</button>
//   <div className="flex items-center gap-2 cursor-pointer hover:opacity-80 transition-opacity" onClick={() => setActiveTab("dashboard")}>
//     <Logo className="w-8 h-8" withText lang={lang} />
//   </div>
// </div>

const oldMobileHeaderLeft = `<div className="flex items-center gap-2.5">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-slate-500 dark:text-slate-400 hover:text-slate-950 dark:hover:text-white hover:bg-slate-50 dark:hover:bg-slate-800 rounded-xl transition-colors"
              id="mobile-menu-trigger"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
            <div className="flex items-center gap-2 cursor-pointer hover:opacity-80 transition-opacity" onClick={() => setActiveTab("dashboard")}>
              <Logo className="w-8 h-8" withText lang={lang} />
            </div>
          </div>`;

const newMobileHeaderLeft = `<div className="flex items-center gap-2 cursor-pointer hover:opacity-80 transition-opacity" onClick={() => setActiveTab("dashboard")}>
            <Logo className="w-8 h-8" withText lang={lang} />
          </div>`;

app = app.replace(oldMobileHeaderLeft, newMobileHeaderLeft);

// 2. Add Bottom Navigation for Mobile
const bottomNav = `
        {/* Mobile Bottom Navigation */}
        <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 flex items-center justify-around z-40 pb-safe" style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}>
          <button 
            onClick={() => setActiveTab('dashboard')} 
            className={\`flex flex-col items-center justify-center pt-3 pb-2 w-full \${activeTab === 'dashboard' ? 'text-blue-600 dark:text-blue-400' : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'}\`}
          >
            <LayoutDashboard className={\`w-5 h-5 mb-1 \${activeTab === 'dashboard' ? 'opacity-100' : 'opacity-70'}\`} />
            <span className="text-[10px] font-bold">{lang === "it" ? "Dash" : "Dash"}</span>
          </button>
          <button 
            onClick={() => setActiveTab('transactions')} 
            className={\`flex flex-col items-center justify-center pt-3 pb-2 w-full \${activeTab === 'transactions' ? 'text-blue-600 dark:text-blue-400' : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'}\`}
          >
            <Receipt className={\`w-5 h-5 mb-1 \${activeTab === 'transactions' ? 'opacity-100' : 'opacity-70'}\`} />
            <span className="text-[10px] font-bold">{lang === "it" ? "Spese" : "Log"}</span>
          </button>
          <button 
            onClick={() => setActiveTab('predictions')} 
            className={\`flex flex-col items-center justify-center pt-3 pb-2 w-full \${activeTab === 'predictions' ? 'text-blue-600 dark:text-blue-400' : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'}\`}
          >
            <Brain className={\`w-5 h-5 mb-1 \${activeTab === 'predictions' ? 'opacity-100' : 'opacity-70'}\`} />
            <span className="text-[10px] font-bold">AI</span>
          </button>
          <button 
            onClick={() => setActiveTab('goals')} 
            className={\`flex flex-col items-center justify-center pt-3 pb-2 w-full \${activeTab === 'goals' ? 'text-blue-600 dark:text-blue-400' : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'}\`}
          >
            <Target className={\`w-5 h-5 mb-1 \${activeTab === 'goals' ? 'opacity-100' : 'opacity-70'}\`} />
            <span className="text-[10px] font-bold">{lang === "it" ? "Goal" : "Goal"}</span>
          </button>
          <button 
            onClick={() => setMobileMenuOpen(true)} 
            className="flex flex-col items-center justify-center pt-3 pb-2 w-full text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200"
          >
            <Menu className="w-5 h-5 mb-1 opacity-70" />
            <span className="text-[10px] font-bold">More</span>
          </button>
        </nav>
`;

app = app.replace('        {/* Mobile Navigation Drawer Overlay */}', bottomNav + '\n        {/* Mobile Navigation Drawer Overlay */}');

// 3. Make sure the main content area has enough padding at the bottom so the bottom nav doesn't cover content
// Currently: <div className="flex-1 overflow-y-auto" id="main-scroll-area">
app = app.replace(
  '<div className="flex-1 overflow-y-auto" id="main-scroll-area">',
  '<div className="flex-1 overflow-y-auto pb-16 md:pb-0" id="main-scroll-area">'
);

fs.writeFileSync('src/App.tsx', app);
