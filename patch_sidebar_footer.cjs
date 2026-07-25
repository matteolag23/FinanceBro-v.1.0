const fs = require('fs');
let content = fs.readFileSync('src/App.tsx', 'utf-8');

const sidebarFooter = `<div className="p-6 border-t border-slate-800/60 bg-slate-950/20 text-xs text-slate-400">
                <p>© 2026 FinanceBro</p>
              </div>`;

content = content.replace(sidebarFooter, '');

fs.writeFileSync('src/App.tsx', content);
