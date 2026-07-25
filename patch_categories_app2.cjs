const fs = require('fs');
let content = fs.readFileSync('src/App.tsx', 'utf-8');

content = content.replace(
  '<TransactionsView',
  '<TransactionsView\n                categories={categories}\n                onUpdateCategories={setCategories}'
);

fs.writeFileSync('src/App.tsx', content);
