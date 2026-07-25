import fs from 'fs';
let app = fs.readFileSync('src/App.tsx', 'utf-8');
app = app.replace(
  'transactions: INITIAL_TRANSACTIONS,',
  'transactions: [],'
);
app = app.replace(
  'recommendations: INITIAL_RECOMMENDATIONS,',
  'recommendations: [],'
);
fs.writeFileSync('src/App.tsx', app);
