const fs = require('fs');
let content = fs.readFileSync('src/types.ts', 'utf-8');

content = content.replace(
  'deleteTxConfirm: string;',
  `deleteTxConfirm: string;\n  autoCategoryHint: string;\n  deleteTxConfirmLong: string;`
);

content = content.replace(
  "deleteTxConfirm: 'Sei sicuro di voler eliminare questa transazione?',",
  "deleteTxConfirm: 'Sei sicuro di voler eliminare questa transazione?',\n    autoCategoryHint: 'La categoria viene impostata autonomamente dall\\'AI non appena togli il focus dalla Descrizione.',\n    deleteTxConfirmLong: 'Sei sicuro di voler eliminare questa transazione? L\\'azione è irreversibile.',"
);

content = content.replace(
  "deleteTxConfirm: 'Are you sure you want to delete this transaction?',",
  "deleteTxConfirm: 'Are you sure you want to delete this transaction?',\n    autoCategoryHint: 'The category is automatically chosen by AI as soon as you focus out of the Description.',\n    deleteTxConfirmLong: 'Are you sure you want to delete this transaction? This action is irreversible.',"
);

content = content.replace(
  "deleteTxConfirm: 'Êtes-vous sûr de vouloir supprimer cette transaction?',",
  "deleteTxConfirm: 'Êtes-vous sûr de vouloir supprimer cette transaction?',\n    autoCategoryHint: 'La catégorie est choisie automatiquement par l\\'IA dès que vous quittez la description.',\n    deleteTxConfirmLong: 'Êtes-vous sûr de vouloir supprimer cette transaction? Cette action est irréversible.',"
);

content = content.replace(
  "deleteTxConfirm: '¿Estás seguro de que quieres eliminar esta transacción?',",
  "deleteTxConfirm: '¿Estás seguro de que quieres eliminar esta transacción?',\n    autoCategoryHint: 'La categoría es elegida automáticamente por la IA tan pronto como desenfocas la descripción.',\n    deleteTxConfirmLong: '¿Estás seguro de que quieres eliminar esta transacción? Esta acción es irreversible.',"
);

content = content.replace(
  "deleteTxConfirm: 'Sind Sie sicher, dass Sie diese Transaktion löschen möchten?',",
  "deleteTxConfirm: 'Sind Sie sicher, dass Sie diese Transaktion löschen möchten?',\n    autoCategoryHint: 'Die Kategorie wird automatisch von der KI ausgewählt, sobald Sie die Beschreibung verlassen.',\n    deleteTxConfirmLong: 'Sind Sie sicher, dass Sie diese Transaktion löschen möchten? Diese Aktion ist irreversibel.',"
);

fs.writeFileSync('src/types.ts', content);
