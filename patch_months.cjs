const fs = require('fs');

let content = fs.readFileSync('src/components/DashboardView.tsx', 'utf-8');

content = content.replace(
  'const monthsEN = [',
  `const monthsES = ["Ene", "Feb", "Mar", "Abr", "May", "Jun", "Jul", "Ago", "Sep", "Oct", "Nov", "Dic"];\n    const monthsFR = ["Jan", "Fév", "Mar", "Avr", "Mai", "Juin", "Juil", "Août", "Sep", "Oct", "Nov", "Déc"];\n    const monthsDE = ["Jan", "Feb", "Mär", "Apr", "Mai", "Jun", "Jul", "Aug", "Sep", "Okt", "Nov", "Dez"];\n    const monthsEN = [`
);

fs.writeFileSync('src/components/DashboardView.tsx', content);
