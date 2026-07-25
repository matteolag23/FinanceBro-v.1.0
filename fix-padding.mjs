import fs from 'fs';
let app = fs.readFileSync('src/App.tsx', 'utf-8');

app = app.replace(
  '<main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8" id="app-main">',
  '<main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8 pb-20 md:pb-8" id="app-main">'
);

fs.writeFileSync('src/App.tsx', app);
