const fs = require('fs');
let content = fs.readFileSync('src/types.ts', 'utf-8');

content = content.replace(
  "dash: 'Dash',\n    log: 'Spese',\n    goal: 'Goal',",
  "dash: 'Dashboard',\n    log: 'Transazioni',\n    goal: 'Obiettivi',"
);

content = content.replace(
  "dash: 'Dash',\n    log: 'Ausgaben',\n    goal: 'Ziel',",
  "dash: 'Dashboard',\n    log: 'Ausgaben',\n    goal: 'Ziel',"
);

fs.writeFileSync('src/types.ts', content);
