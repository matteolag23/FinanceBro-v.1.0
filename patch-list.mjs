import fs from 'fs';

let content = fs.readFileSync('src/components/TransactionsView.tsx', 'utf-8');

content = content.replace(
  '{tx.description}',
  `{tx.description}
                        {tx.receiptImage && (
                          <div className="inline-flex ml-2 items-center text-blue-500 hover:text-blue-600 transition-colors" title={lang === "it" ? "Foto Ricevuta Allegata" : "Receipt Photo Attached"}>
                            <Camera className="w-4 h-4" />
                          </div>
                        )}`
);

fs.writeFileSync('src/components/TransactionsView.tsx', content);
console.log('Patched list');
