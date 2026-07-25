import fs from 'fs';
let t = fs.readFileSync('src/components/TransactionsView.tsx', 'utf-8');

t = t.replace(
  'const totalFilteredAmount = filteredTransactions.reduce((sum, tx) => sum + tx.amount, 0);',
  'const totalFilteredAmount = filteredTransactions.reduce((sum, tx) => sum + (tx.type === "income" ? tx.amount : -tx.amount), 0);'
);

fs.writeFileSync('src/components/TransactionsView.tsx', t);
