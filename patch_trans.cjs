const fs = require('fs');

let content = fs.readFileSync('src/components/TransactionsView.tsx', 'utf-8');

content = content.replace(/lang === "it" \? "Entrate" \: "Income"/g, 't.income');
content = content.replace(/lang === "it" \? "Uscite" \: "Expenses"/g, 't.expense');
content = content.replace(/lang === "it" \? "it-IT" \: "en-US"/g, 'lang === "it" ? "it-IT" : lang === "de" ? "de-DE" : lang === "fr" ? "fr-FR" : lang === "es" ? "es-ES" : "en-US"');
content = content.replace(/lang === "it" \? "Netto Filtrato" \: "Filtered Net"/g, 't.netFiltered');
content = content.replace(/lang === "it" \? "Vedi tutti i mesi" \: "View all months"/g, 't.viewAllMonths');
content = content.replace(/lang === "it" \? "Vedi tutte le categorie" \: "View all categories"/g, 't.viewAllCategories');
content = content.replace(/lang === "it" \? "Transazione" \: "Transaction"/g, 't.transaction');
content = content.replace(/lang === "it" \? "Transazioni" \: "Transactions"/g, 't.transactionsPlural');
content = content.replace(/lang === "it" \? "Cerca transazione o categoria\.\.\." \: "Search transactions or categories\.\.\."/g, 't.searchPlaceholder');
content = content.replace(/lang === "it" \? "Tutte" \: "All"/g, 't.all');
content = content.replace(/lang === "it" \? "Tutte le categorie" \: "All Categories"/g, 't.allCategories');
content = content.replace(/lang === "it" \? "Foto Ricevuta Allegata" \: "Receipt Photo Attached"/g, 't.receiptAttached');
content = content.replace(/lang === "it" \? "Modifica Transazione" \: "Edit Transaction"/g, 't.editTransaction');
content = content.replace(/lang === "it" \? "Nuova Transazione" \: "New Transaction"/g, 't.newTransaction');
content = content.replace(/lang === "it" \? "Es\: Pranzo con colleghi, Ricarica Vinted\.\.\." \: "e\.g\. Lunch with coworkers, Allowance\.\.\."/g, 't.descPlaceholder');
content = content.replace(/lang === "it" \? "Sei sicuro di voler eliminare questa transazione\? Questa azione è irreversibile\." \: "Are you sure you want to delete this transaction\? This action cannot be undone\."/g, 't.deleteTxConfirm');
content = content.replace(/lang === "it" \? "Elimina Transazione" \: "Delete Transaction"/g, 't.deleteTransaction');
content = content.replace(/lang === "it" \? "Foto Ricevuta \(Opzionale\)" \: "Receipt Photo \(Optional\)"/g, 't.receiptPhotoOption');
content = content.replace(/lang === "it" \? "Elimina" \: "Delete"/g, 't.delete');

fs.writeFileSync('src/components/TransactionsView.tsx', content);
