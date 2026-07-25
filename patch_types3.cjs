const fs = require('fs');

let content = fs.readFileSync('src/types.ts', 'utf-8');

content = content.replace(
  'financialHealthSub: string;',
  `financialHealthSub: string;
  netFiltered: string;
  viewAllMonths: string;
  viewAllCategories: string;
  transaction: string;
  transactionsPlural: string;
  searchPlaceholder: string;
  all: string;
  receiptAttached: string;
  editTransaction: string;
  newTransaction: string;
  descPlaceholder: string;
  receiptPhotoOption: string;
  deleteTransaction: string;
  deleteTxConfirm: string;`
);

content = content.replace(
  "financialHealthSub: 'Il tuo indicatore di salute finanziaria viene aggiornato in tempo reale analizzando il rapporto tra entrate e uscite dei mesi correnti.',",
  "financialHealthSub: 'Il tuo indicatore di salute finanziaria viene aggiornato in tempo reale analizzando il rapporto tra entrate e uscite dei mesi correnti.',\n    netFiltered: 'Netto Filtrato',\n    viewAllMonths: 'Vedi tutti i mesi',\n    viewAllCategories: 'Vedi tutte le categorie',\n    transaction: 'Transazione',\n    transactionsPlural: 'Transazioni',\n    searchPlaceholder: 'Cerca transazione o categoria...',\n    all: 'Tutte',\n    receiptAttached: 'Foto Ricevuta Allegata',\n    editTransaction: 'Modifica Transazione',\n    newTransaction: 'Nuova Transazione',\n    descPlaceholder: 'Es: Pranzo con colleghi, Ricarica Vinted...',\n    receiptPhotoOption: 'Foto Ricevuta (Opzionale)',\n    deleteTransaction: 'Elimina Transazione',\n    deleteTxConfirm: 'Sei sicuro di voler eliminare questa transazione?',"
);

content = content.replace(
  "financialHealthSub: 'Your financial health indicator is updated in real-time by analyzing the ratio of income to expenses of the current months.',",
  "financialHealthSub: 'Your financial health indicator is updated in real-time by analyzing the ratio of income to expenses of the current months.',\n    netFiltered: 'Filtered Net',\n    viewAllMonths: 'View all months',\n    viewAllCategories: 'View all categories',\n    transaction: 'Transaction',\n    transactionsPlural: 'Transactions',\n    searchPlaceholder: 'Search transactions or categories...',\n    all: 'All',\n    receiptAttached: 'Receipt Photo Attached',\n    editTransaction: 'Edit Transaction',\n    newTransaction: 'New Transaction',\n    descPlaceholder: 'e.g. Lunch with coworkers, Allowance...',\n    receiptPhotoOption: 'Receipt Photo (Optional)',\n    deleteTransaction: 'Delete Transaction',\n    deleteTxConfirm: 'Are you sure you want to delete this transaction?',"
);

content = content.replace(
  "financialHealthSub: 'Votre indicateur de santé financière est mis à jour en temps réel en analysant le ratio revenus / dépenses des mois en cours.',",
  "financialHealthSub: 'Votre indicateur de santé financière est mis à jour en temps réel en analysant le ratio revenus / dépenses des mois en cours.',\n    netFiltered: 'Net filtré',\n    viewAllMonths: 'Voir tous les mois',\n    viewAllCategories: 'Voir toutes les catégories',\n    transaction: 'Transaction',\n    transactionsPlural: 'Transactions',\n    searchPlaceholder: 'Rechercher des transactions...',\n    all: 'Tout',\n    receiptAttached: 'Photo de reçu jointe',\n    editTransaction: 'Modifier la transaction',\n    newTransaction: 'Nouvelle transaction',\n    descPlaceholder: 'Ex: Déjeuner, Salaire...',\n    receiptPhotoOption: 'Photo de reçu (Optionnel)',\n    deleteTransaction: 'Supprimer la transaction',\n    deleteTxConfirm: 'Êtes-vous sûr de vouloir supprimer cette transaction?',"
);

content = content.replace(
  "financialHealthSub: 'Su indicador de salud financiera se actualiza en tiempo real analizando la relación entre ingresos y gastos de los meses actuales.',",
  "financialHealthSub: 'Su indicador de salud financiera se actualiza en tiempo real analizando la relación entre ingresos y gastos de los meses actuales.',\n    netFiltered: 'Neto Filtrado',\n    viewAllMonths: 'Ver todos los meses',\n    viewAllCategories: 'Ver todas las categorías',\n    transaction: 'Transacción',\n    transactionsPlural: 'Transacciones',\n    searchPlaceholder: 'Buscar transacciones...',\n    all: 'Todo',\n    receiptAttached: 'Foto de recibo adjunta',\n    editTransaction: 'Editar transacción',\n    newTransaction: 'Nueva transacción',\n    descPlaceholder: 'Ej: Almuerzo, Salario...',\n    receiptPhotoOption: 'Foto de recibo (Opcional)',\n    deleteTransaction: 'Eliminar transacción',\n    deleteTxConfirm: '¿Estás seguro de que quieres eliminar esta transacción?',"
);

content = content.replace(
  "financialHealthSub: 'Ihr finanzieller Gesundheitsindikator wird in Echtzeit aktualisiert, indem das Verhältnis von Einnahmen zu Ausgaben der aktuellen Monate analysiert wird.',",
  "financialHealthSub: 'Ihr finanzieller Gesundheitsindikator wird in Echtzeit aktualisiert, indem das Verhältnis von Einnahmen zu Ausgaben der aktuellen Monate analysiert wird.',\n    netFiltered: 'Gefiltertes Netto',\n    viewAllMonths: 'Alle Monate anzeigen',\n    viewAllCategories: 'Alle Kategorien anzeigen',\n    transaction: 'Transaktion',\n    transactionsPlural: 'Transaktionen',\n    searchPlaceholder: 'Transaktionen suchen...',\n    all: 'Alle',\n    receiptAttached: 'Belegfoto angehängt',\n    editTransaction: 'Transaktion bearbeiten',\n    newTransaction: 'Neue Transaktion',\n    descPlaceholder: 'z.B. Mittagessen, Gehalt...',\n    receiptPhotoOption: 'Belegfoto (Optional)',\n    deleteTransaction: 'Transaktion löschen',\n    deleteTxConfirm: 'Sind Sie sicher, dass Sie diese Transaktion löschen möchten?',"
);

fs.writeFileSync('src/types.ts', content);
