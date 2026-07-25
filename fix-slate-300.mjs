import fs from 'fs';
function fixFile(filePath) {
  let content = fs.readFileSync(filePath, 'utf-8');
  content = content.replace(
    'className="w-12 h-12 text-slate-300 mx-auto mb-3"',
    'className="w-12 h-12 text-slate-300 dark:text-slate-600 mx-auto mb-3"'
  );
  content = content.replace(
    'className="w-10 h-10 text-slate-300 mx-auto mb-3"',
    'className="w-10 h-10 text-slate-300 dark:text-slate-600 mx-auto mb-3"'
  );
  content = content.replace(
    'p-1 text-slate-300 hover:text-rose-500 dark:hover:text-rose-400',
    'p-1 text-slate-400 hover:text-rose-500 dark:hover:text-rose-400'
  );
  fs.writeFileSync(filePath, content);
}

fixFile('src/components/SavingsGoalsView.tsx');
fixFile('src/components/PredictionsView.tsx');
fixFile('src/components/RecommendationsView.tsx');
