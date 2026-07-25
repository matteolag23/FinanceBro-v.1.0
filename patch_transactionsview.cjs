const fs = require('fs');
let content = fs.readFileSync('src/components/TransactionsView.tsx', 'utf-8');

// Update Interface
content = content.replace(
  'interface TransactionsViewProps {',
  'interface TransactionsViewProps {\n  categories: {income: string[], expense: string[]};\n  onUpdateCategories: (categories: {income: string[], expense: string[]}) => void;'
);

// Update Props
content = content.replace(
  'export default function TransactionsView({\n  transactions,\n  lang,\n  selectedMonth,\n  selectedCategory,\n  onClearMonth,\n  onClearCategory,\n  onSelectCategory,\n  onSelectMonth,\n  onAddTransaction,\n  onUpdateTransaction,\n  onDeleteTransaction,\n}: TransactionsViewProps) {',
  'export default function TransactionsView({\n  transactions,\n  lang,\n  selectedMonth,\n  selectedCategory,\n  onClearMonth,\n  onClearCategory,\n  onSelectCategory,\n  onSelectMonth,\n  onAddTransaction,\n  onUpdateTransaction,\n  onDeleteTransaction,\n  categories,\n  onUpdateCategories,\n}: TransactionsViewProps) {'
);

// Replace CATEGORIES_IT with categories
content = content.replace(
  /CATEGORIES_IT\.income/g,
  'categories.income'
);
content = content.replace(
  /CATEGORIES_IT\.expense/g,
  'categories.expense'
);

fs.writeFileSync('src/components/TransactionsView.tsx', content);
