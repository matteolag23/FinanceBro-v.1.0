const fs = require('fs');
let content = fs.readFileSync('server.ts', 'utf-8');

// Remove from the CATEGORIES_IT constant
content = content.replace(
  '    "Spese future",\n    "Rettifica"\n  ]\n};',
  '    "Spese future"\n  ]\n};'
);

// Remove from prompt string
content = content.replace(
  '"Tennis / racchetta", "Spese future", "Rettifica"]',
  '"Tennis / racchetta", "Spese future"]'
);

fs.writeFileSync('server.ts', content);
