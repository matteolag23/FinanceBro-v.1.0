import fs from 'fs';

function fixFile(file) {
  let content = fs.readFileSync(file, 'utf-8');
  
  content = content.replace(/data\?\.error/g, 'data?.error?.message || data?.error');
  
  fs.writeFileSync(file, content);
  console.log('Fixed', file);
}

fixFile('src/components/ImportSpreadsheetView.tsx');
fixFile('src/components/PredictionsView.tsx');
fixFile('src/components/TransactionsView.tsx');
fixFile('src/components/RecommendationsView.tsx');
fixFile('src/components/SavingsGoalsView.tsx');

