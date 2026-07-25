const fs = require('fs');
let content = fs.readFileSync('src/App.tsx', 'utf-8');

content = content.replace(
  'className="hidden portrait:md:flex portrait:lg:hidden fixed inset-0',
  'className="hidden portrait:md:flex portrait:xl:hidden fixed inset-0'
);

fs.writeFileSync('src/App.tsx', content);
