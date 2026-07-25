const fs = require('fs');
let content = fs.readFileSync('src/types.ts', 'utf-8');

content = content.replace(
  'deleteTxConfirmLong: string;',
  `deleteTxConfirmLong: string;\n  sortBy: string;\n  sortNewest: string;\n  sortOldest: string;\n  sortHighest: string;\n  sortLowest: string;\n  monthFilter: string;`
);

content = content.replace(
  "deleteTxConfirmLong: 'Sei sicuro di voler eliminare questa transazione? L\\'azione è irreversibile.'",
  "deleteTxConfirmLong: 'Sei sicuro di voler eliminare questa transazione? L\\'azione è irreversibile.',\n    sortBy: 'Ordina per',\n    sortNewest: 'Più recenti',\n    sortOldest: 'Meno recenti',\n    sortHighest: 'Importo maggiore',\n    sortLowest: 'Importo minore',\n    monthFilter: 'Mese'"
);

content = content.replace(
  "deleteTxConfirmLong: 'Are you sure you want to delete this transaction? This action is irreversible.'",
  "deleteTxConfirmLong: 'Are you sure you want to delete this transaction? This action is irreversible.',\n    sortBy: 'Sort by',\n    sortNewest: 'Newest',\n    sortOldest: 'Oldest',\n    sortHighest: 'Highest amount',\n    sortLowest: 'Lowest amount',\n    monthFilter: 'Month'"
);

content = content.replace(
  "deleteTxConfirmLong: 'Êtes-vous sûr de vouloir supprimer cette transaction? Cette action est irréversible.'",
  "deleteTxConfirmLong: 'Êtes-vous sûr de vouloir supprimer cette transaction? Cette action est irréversible.',\n    sortBy: 'Trier par',\n    sortNewest: 'Plus récent',\n    sortOldest: 'Plus ancien',\n    sortHighest: 'Montant le plus élevé',\n    sortLowest: 'Montant le plus bas',\n    monthFilter: 'Mois'"
);

content = content.replace(
  "deleteTxConfirmLong: '¿Estás seguro de que quieres eliminar esta transacción? Esta acción es irreversible.'",
  "deleteTxConfirmLong: '¿Estás seguro de que quieres eliminar esta transacción? Esta acción es irreversible.',\n    sortBy: 'Ordenar por',\n    sortNewest: 'Más recientes',\n    sortOldest: 'Más antiguos',\n    sortHighest: 'Mayor importe',\n    sortLowest: 'Menor importe',\n    monthFilter: 'Mes'"
);

content = content.replace(
  "deleteTxConfirmLong: 'Sind Sie sicher, dass Sie diese Transaktion löschen möchten? Diese Aktion ist irreversibel.'",
  "deleteTxConfirmLong: 'Sind Sie sicher, dass Sie diese Transaktion löschen möchten? Diese Aktion ist irreversibel.',\n    sortBy: 'Sortieren nach',\n    sortNewest: 'Neueste',\n    sortOldest: 'Älteste',\n    sortHighest: 'Höchster Betrag',\n    sortLowest: 'Niedrigster Betrag',\n    monthFilter: 'Monat'"
);

fs.writeFileSync('src/types.ts', content);
