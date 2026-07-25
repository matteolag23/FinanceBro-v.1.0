const fs = require('fs');
let content = fs.readFileSync('server.ts', 'utf-8');

content = content.replace(
  'const userTransactions = transactions || [];',
  'const userTransactions = (transactions || []).filter(t => t.category !== "Rettifica");'
);

content = content.replace(
  'const userTransactions = transactions || [];',
  'const userTransactions = (transactions || []).filter(t => t.category !== "Rettifica");'
);

content = content.replace(
  'const userTransactions = transactions || [];',
  'const userTransactions = (transactions || []).filter(t => t.category !== "Rettifica");'
);

fs.writeFileSync('server.ts', content);
