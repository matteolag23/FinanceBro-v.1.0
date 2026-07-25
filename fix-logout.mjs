import fs from 'fs';

let app = fs.readFileSync('src/App.tsx', 'utf-8');
app = app.replace(
  'onLogout={() => setIsLoggedIn(false)}',
  'onLogout={() => auth.signOut()}'
);
fs.writeFileSync('src/App.tsx', app);
