const fs = require('fs');

let content = fs.readFileSync('src/App.tsx', 'utf-8');

content = content.replace(/<p>© 2026 FinanceBro\. \{[\s\S]*?\}<\/p>/g, '<p>© 2026 FinanceBro. {t.createdWithAI}</p>');

fs.writeFileSync('src/App.tsx', content);
