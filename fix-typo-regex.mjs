import fs from 'fs';
let content = fs.readFileSync('src/components/PredictionsView.tsx', 'utf-8');
content = content.replace('hover:bg-blue-50 dark:hover:bg-blue-900/300', 'hover:bg-blue-500');
fs.writeFileSync('src/components/PredictionsView.tsx', content);

let rv = fs.readFileSync('src/components/RecommendationsView.tsx', 'utf-8');
// Let's check if there's any typo in RecommendationsView too
rv = rv.replace('hover:bg-blue-50 dark:hover:bg-blue-900/300', 'hover:bg-blue-500');
fs.writeFileSync('src/components/RecommendationsView.tsx', rv);

let sv = fs.readFileSync('src/components/SavingsGoalsView.tsx', 'utf-8');
sv = sv.replace('hover:bg-emerald-50 dark:hover:bg-emerald-900/300', 'hover:bg-emerald-500');
fs.writeFileSync('src/components/SavingsGoalsView.tsx', sv);
