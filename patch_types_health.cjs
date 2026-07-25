const fs = require('fs');
let content = fs.readFileSync('src/types.ts', 'utf-8');

content = content.replace(
  "financialHealthSub: 'Il tuo indicatore di salute finanziaria viene aggiornato in tempo reale analizzando il rapporto tra entrate e uscite dei mesi correnti.'",
  "financialHealthSub: 'Questo indicatore viene aggiornato in tempo reale analizzando il rapporto tra entrate e uscite dei mesi correnti.'"
);

content = content.replace(
  "financialHealthSub: 'Your financial health indicator is updated in real-time by analyzing the ratio of income to expenses of the current months.'",
  "financialHealthSub: 'This indicator is updated in real-time by analyzing the ratio of income to expenses of the current months.'"
);

content = content.replace(
  "financialHealthSub: 'Votre indicateur de santé financière est mis à jour en temps réel en analysant le ratio revenus / dépenses des mois en cours.'",
  "financialHealthSub: 'Cet indicateur est mis à jour en temps réel en analysant le ratio revenus / dépenses des mois en cours.'"
);

content = content.replace(
  "financialHealthSub: 'Su indicador de salud financiera se actualiza en tiempo real analizando la relación entre ingresos y gastos de los meses actuales.'",
  "financialHealthSub: 'Este indicador se actualiza en tiempo real analizando la relación entre ingresos y gastos de los meses actuales.'"
);

content = content.replace(
  "financialHealthSub: 'Ihr finanzieller Gesundheitsindikator wird in Echtzeit aktualisiert, indem das Verhältnis von Einnahmen zu Ausgaben der aktuellen Monate analysiert wird.'",
  "financialHealthSub: 'Dieser Indikator wird in Echtzeit aktualisiert, indem das Verhältnis von Einnahmen zu Ausgaben der aktuellen Monate analysiert wird.'"
);

fs.writeFileSync('src/types.ts', content);
