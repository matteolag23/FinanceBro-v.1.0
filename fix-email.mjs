import fs from 'fs';
let app = fs.readFileSync('src/App.tsx', 'utf-8');
app = app.replace(
  '<span className="text-[10px] text-slate-400 font-semibold mt-0.5">matteolag23@gmail.com</span>',
  '<span className="text-[10px] text-slate-400 font-semibold mt-0.5">{user?.email}</span>'
);
fs.writeFileSync('src/App.tsx', app);
