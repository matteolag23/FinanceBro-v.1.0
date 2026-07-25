const fs = require('fs');

const files = [
  'src/components/SavingsGoalsView.tsx',
  'src/components/PredictionsView.tsx',
  'src/components/TransactionsView.tsx',
  'src/components/ImportSpreadsheetView.tsx',
  'src/components/RecommendationsView.tsx'
];

files.forEach(file => {
  let content = fs.readFileSync(file, 'utf-8');
  content = content.replace(
    /headers: {\s*"Content-Type": "application\/json",\s*},/g,
    'headers: {\n          "Content-Type": "application/json",\n          "X-Gemini-API-Key": localStorage.getItem("gemini_api_key") || "",\n        },'
  );
  fs.writeFileSync(file, content);
});
