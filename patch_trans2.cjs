const fs = require('fs');

let content = fs.readFileSync('src/components/TransactionsView.tsx', 'utf-8');

content = content.replace(
  /\{lang === "it"[\s\S]*?\?\s*"La categoria viene impostata autonomamente dall'AI non appena togli il focus dalla Descrizione\."[\s\S]*?\:\s*"The category is automatically chosen by AI as soon as you focus out of the Description\."\}/gm,
  '{t.autoCategoryHint}'
);

content = content.replace(
  /\{lang === "it"[\s\S]*?\?\s*"Sei sicuro di voler eliminare questa transazione\? L'azione è irreversibile\."[\s\S]*?\:\s*"Are you sure you want to delete this transaction\? This action is irreversible\."\}/gm,
  '{t.deleteTxConfirmLong}'
);

fs.writeFileSync('src/components/TransactionsView.tsx', content);
