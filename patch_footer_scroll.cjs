const fs = require('fs');
let content = fs.readFileSync('src/App.tsx', 'utf-8');

const footer = `        {/* Footer copyright */}
        <footer className="bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 py-5 text-center text-xs text-slate-400 dark:text-slate-500 shrink-0" id="app-footer">
          <p>© 2026 FinanceBro. {t.createdWithAI}</p>
        </footer>`;

content = content.replace(footer, '');

const mainEnd = `          </div>
        </main>`;

const mainWithFooter = `          </div>
          
          {/* Footer copyright */}
          <footer className="mt-8 py-5 text-center text-xs text-slate-400 dark:text-slate-500" id="app-footer">
            <p>© 2026 FinanceBro. {t.createdWithAI}</p>
          </footer>
        </main>`;

content = content.replace(mainEnd, mainWithFooter);

fs.writeFileSync('src/App.tsx', content);
