import fs from 'fs';

let content = fs.readFileSync('src/components/TransactionsView.tsx', 'utf-8');

content = content.replace(
`    const parsedAmount = parseFloat(amount);
    if (isNaN(parsedAmount) || parsedAmount <= 0) return;`,
`    const parsedAmount = parseFloat(amount.toString().replace(',', '.'));
    if (isNaN(parsedAmount)) return;`
);

fs.writeFileSync('src/components/TransactionsView.tsx', content);
console.log('Fixed edit string replace');
