import fs from 'fs';
let app = fs.readFileSync('src/App.tsx', 'utf-8');
app = app.replace(
  'const handleResetAllData = () => {\n    {\n      setTransactions([]);',
  'const handleResetAllData = () => {\n      setTransactions([]);'
);
app = app.replace(
  'setRecommendations([]);\n      \n    }\n  };',
  'setRecommendations([]);\n  };'
);
fs.writeFileSync('src/App.tsx', app);
