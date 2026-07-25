import fs from 'fs';

function fixFile(filePath) {
  let content = fs.readFileSync(filePath, 'utf-8');
  content = content.replace(/dark:bg-slate-950\/50\/[0-9]+/g, 'dark:hover:bg-slate-800/50');
  content = content.replace(/hover:bg-slate-50 dark:bg-slate-950\/50/g, 'hover:bg-slate-50 dark:hover:bg-slate-800/50');
  content = content.replace(/hover:bg-blue-50(?! dark)/g, 'hover:bg-blue-50 dark:hover:bg-blue-900/30');
  content = content.replace(/hover:bg-rose-50(?! dark)/g, 'hover:bg-rose-50 dark:hover:bg-rose-900/30');
  
  // Also fix the hover:text colors that lack dark counterparts
  content = content.replace(/hover:text-blue-600(?! dark)/g, 'hover:text-blue-600 dark:hover:text-blue-400');
  content = content.replace(/hover:text-rose-500(?! dark)/g, 'hover:text-rose-500 dark:hover:text-rose-400');
  
  fs.writeFileSync(filePath, content);
}

const files = [
  'src/components/ImportSpreadsheetView.tsx',
  'src/components/TransactionsView.tsx',
  'src/components/PredictionsView.tsx',
  'src/components/SavingsGoalsView.tsx',
  'src/App.tsx'
];

files.forEach(fixFile);
