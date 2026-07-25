const fs = require('fs');
let content = fs.readFileSync('src/App.tsx', 'utf-8');

content = content.replace(
  'onClearMonth={() => setSelectedMonth("all")}',
  'onClearMonth={() => setSelectedMonth("all")}\n                onSelectMonth={setSelectedMonth}'
);

fs.writeFileSync('src/App.tsx', content);
