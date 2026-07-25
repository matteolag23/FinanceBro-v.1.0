const fs = require('fs');
let content = fs.readFileSync('src/components/SavingsGoalsView.tsx', 'utf-8');

// Update Interface
content = content.replace(
  'interface SavingsGoalsViewProps {',
  'interface SavingsGoalsViewProps {\n  categories: {income: string[], expense: string[]};'
);

// Update Props
content = content.replace(
  'export default function SavingsGoalsView({',
  'export default function SavingsGoalsView({\n  categories,'
);

// Add isFund form state
content = content.replace(
  '  const [manualDesc, setManualDesc] = useState("");',
  '  const [manualDesc, setManualDesc] = useState("");\n  const [isManualFund, setIsManualFund] = useState(false);'
);

// Update Create function to include isFund flag
content = content.replace(
  '      reasoning: lang === "it" ? "Definito dall\'utente." : "User-defined.",\n      isActivated: true,\n      createdAt: new Date().toISOString(),\n    };',
  '      reasoning: lang === "it" ? "Definito dall\'utente." : "User-defined.",\n      isActivated: true,\n      createdAt: new Date().toISOString(),\n      isFund: isManualFund,\n    };'
);

// Update form UI to have "Fondo" checkbox/button
content = content.replace(
  '                <option value="Cibo / uscite con amici">Cibo / uscite con amici</option>',
  '                {categories.expense.map(c => <option key={c} value={c}>{getCategoryName(c, lang)}</option>)}\n                {/* <option value="Cibo / uscite con amici">Cibo / uscite con amici</option>'
);
content = content.replace(
  '                <option value="Viaggi">Viaggi</option>\n              </select>',
  '                <option value="Viaggi">Viaggi</option> */}\n              </select>'
);

content = content.replace(
  '          <div className="flex justify-end pt-2">',
  '            <div className="space-y-1.5 md:col-span-3">\n              <label className="flex items-center gap-2 cursor-pointer">\n                <input \n                  type="checkbox" \n                  checked={isManualFund}\n                  onChange={(e) => setIsManualFund(e.target.checked)}\n                  className="w-4 h-4 text-emerald-600 rounded border-slate-300 focus:ring-emerald-500"\n                />\n                <span className="text-sm font-medium text-slate-700 dark:text-slate-300">\n                  {lang === "it" ? "Questo è un Fondo di Risparmio (Vuoi raggiungere la cifra, non starci sotto)" : "This is a Savings Fund (You want to reach this amount, not stay under it)"}\n                </span>\n              </label>\n            </div>\n          </div>\n          <div className="flex justify-end pt-2">'
);

// Update progress calculation
content = content.replace(
  '        const percentage = Math.min(Math.round((actualSpend / target) * 100), 100);\n        const isExceeded = actualSpend > target;',
  '        const percentage = Math.min(Math.round((actualSpend / target) * 100), 100);\n        const isExceeded = goal.isFund ? false : (actualSpend > target);\n        const isSavingsSuccess = goal.isFund ? (actualSpend >= target) : false;'
);

// UI adjustments for Fund
content = content.replace(
  /                            \? \(goal\.isExceeded \? "bg-rose-500 animate-pulse" : percentage >= 85 \? "bg-amber-500" : "bg-emerald-500"\)/g,
  '                            ? (goal.isFund ? (isSavingsSuccess ? "bg-emerald-500" : "bg-blue-500") : (goal.isExceeded ? "bg-rose-500 animate-pulse" : percentage >= 85 ? "bg-amber-500" : "bg-emerald-500"))'
);
content = content.replace(
  '                            {goal.isExceeded ? (',
  '                            {goal.isFund ? (\n                              <span className="text-blue-700 dark:text-blue-300">Accumulati</span>\n                            ) : goal.isExceeded ? ('
);
content = content.replace(
  '                              <span className="text-emerald-700 dark:text-emerald-300">Spesi</span>\n                            )}',
  '                              <span className="text-emerald-700 dark:text-emerald-300">Spesi</span>\n                            )}'
);

fs.writeFileSync('src/components/SavingsGoalsView.tsx', content);
