import fs from 'fs';
let app = fs.readFileSync('src/App.tsx', 'utf-8');

app = app.replace(
  '<button \n            onClick={() => setMobileMenuOpen(true)} \n            className="flex flex-col items-center justify-center pt-3 pb-2 w-full text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200"\n          >\n            <Menu className="w-5 h-5 mb-1 opacity-70" />\n            <span className="text-[10px] font-bold">More</span>\n          </button>',
  `<button 
            onClick={() => setMobileMenuOpen(true)} 
            className={\`flex flex-col items-center justify-center pt-3 pb-2 w-full \${['settings', 'recommendations'].includes(activeTab) ? 'text-blue-600 dark:text-blue-400' : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'}\`}
          >
            <Menu className={\`w-5 h-5 mb-1 \${['settings', 'recommendations'].includes(activeTab) ? 'opacity-100' : 'opacity-70'}\`} />
            <span className="text-[10px] font-bold">More</span>
          </button>`
);

fs.writeFileSync('src/App.tsx', app);
