const fs = require('fs');
let content = fs.readFileSync('src/components/DashboardView.tsx', 'utf-8');

content = content.replace(
  /\{\s*lang === "it"\s*\?\s*"Il tuo indicatore di salute finanziaria viene aggiornato in tempo reale analizzando il rapporto tra entrate e uscite dei mesi correnti\."\s*\:\s*"Your financial health indicator is updated in real-time by analyzing the ratio of income to expenses of the current months\."\s*\}/gm,
  '{t.financialHealthSub}'
);

fs.writeFileSync('src/components/DashboardView.tsx', content);
