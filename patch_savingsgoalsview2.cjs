const fs = require('fs');
let content = fs.readFileSync('src/components/SavingsGoalsView.tsx', 'utf-8');

content = content.replace(
  /\{\/\* <option value="Cibo \/ uscite con amici">Cibo \/ uscite con amici<\/option>[\s\S]*?<option value="Varie">Varie<\/option>/g,
  ''
);

fs.writeFileSync('src/components/SavingsGoalsView.tsx', content);
