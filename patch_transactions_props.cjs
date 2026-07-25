const fs = require('fs');
let content = fs.readFileSync('src/components/TransactionsView.tsx', 'utf-8');

content = content.replace(
  '  onDeleteTransaction: (id: string) => void;\n}',
  '  onDeleteTransaction: (id: string) => void;\n  categories: {income: string[], expense: string[]};\n  onUpdateCategories: (categories: {income: string[], expense: string[]}) => void;\n}'
);

content = content.replace(
  '  onDeleteTransaction,\n}: TransactionsViewProps) {',
  '  onDeleteTransaction,\n  categories,\n  onUpdateCategories\n}: TransactionsViewProps) {'
);

fs.writeFileSync('src/components/TransactionsView.tsx', content);
