import fs from 'fs';

let app = fs.readFileSync('src/App.tsx', 'utf-8');
app = app.replaceAll('React.useMemo', 'useMemo');
// For the sorting bug: `const uniqueYears = Array.from(new Set(years)).sort((a, b) => b - a);` - it might be typed as unknown or something.
app = app.replace('.sort((a, b) => b - a)', '.sort((a, b) => (b as number) - (a as number))');
fs.writeFileSync('src/App.tsx', app);

let dash = fs.readFileSync('src/components/DashboardView.tsx', 'utf-8');
dash = dash.replaceAll('Anno {selectedYear}', 'Anno {new Date().getFullYear()}');
dash = dash.replaceAll('({selectedYear})', '');
fs.writeFileSync('src/components/DashboardView.tsx', dash);

let meta = fs.readFileSync('metadata.json', 'utf-8');
meta = meta.replace('"Bilancio Personale AI"', '"Finance Bro"');
fs.writeFileSync('metadata.json', meta);

