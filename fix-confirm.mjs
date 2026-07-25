import fs from 'fs';
let app = fs.readFileSync('src/App.tsx', 'utf-8');

app = app.replace(
`  const handleDeleteTransaction = (id: string) => {
    if (window.confirm(lang === "it" ? "Sei sicuro di voler eliminare questa transazione?" : "Are you sure you want to delete this transaction?")) {
      setTransactions((prev) => prev.filter((tx) => tx.id !== id));
    }
  };`,
`  const handleDeleteTransaction = (id: string) => {
    setTransactions((prev) => prev.filter((tx) => tx.id !== id));
  };`
);

fs.writeFileSync('src/App.tsx', app);
console.log('Fixed App.tsx window.confirm');
