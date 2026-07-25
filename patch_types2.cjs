const fs = require('fs');

let content = fs.readFileSync('src/types.ts', 'utf-8');

// Add to interface
content = content.replace(
  'financialHealthCritical: string;',
  `financialHealthCritical: string;\n  financialHealthSub: string;`
);

content = content.replace(
  "financialHealthCritical: 'Critico! Stai spendendo più di quanto guadagni.',",
  "financialHealthCritical: 'Critico! Stai spendendo più di quanto guadagni.',\n    financialHealthSub: 'Il tuo indicatore di salute finanziaria viene aggiornato in tempo reale analizzando il rapporto tra entrate e uscite dei mesi correnti.',"
);

content = content.replace(
  "financialHealthCritical: 'Critical! You are spending more than you earn.',",
  "financialHealthCritical: 'Critical! You are spending more than you earn.',\n    financialHealthSub: 'Your financial health indicator is updated in real-time by analyzing the ratio of income to expenses of the current months.',"
);

content = content.replace(
  "financialHealthCritical: 'Critique! Vous dépensez plus que vous ne gagnez.',",
  "financialHealthCritical: 'Critique! Vous dépensez plus que vous ne gagnez.',\n    financialHealthSub: 'Votre indicateur de santé financière est mis à jour en temps réel en analysant le ratio revenus / dépenses des mois en cours.',"
);

content = content.replace(
  "financialHealthCritical: '¡Crítico! Estás gastando más de lo que ganas.',",
  "financialHealthCritical: '¡Crítico! Estás gastando más de lo que ganas.',\n    financialHealthSub: 'Su indicador de salud financiera se actualiza en tiempo real analizando la relación entre ingresos y gastos de los meses actuales.',"
);

content = content.replace(
  "financialHealthCritical: 'Kritisch! Sie geben mehr aus, als Sie verdienen.',",
  "financialHealthCritical: 'Kritisch! Sie geben mehr aus, als Sie verdienen.',\n    financialHealthSub: 'Ihr finanzieller Gesundheitsindikator wird in Echtzeit aktualisiert, indem das Verhältnis von Einnahmen zu Ausgaben der aktuellen Monate analysiert wird.',"
);

fs.writeFileSync('src/types.ts', content);
