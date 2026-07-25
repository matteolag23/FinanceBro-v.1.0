import fs from 'fs';
let app = fs.readFileSync('src/App.tsx', 'utf-8');
app = app.replace(
  'Trash2,',
  'Trash2,\n  Bell,'
);
fs.writeFileSync('src/App.tsx', app);
