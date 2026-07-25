const fs = require('fs');
let content = fs.readFileSync('src/types.ts', 'utf-8');

content = content.replace(
  '  createdAt: string;\n}',
  '  createdAt: string;\n  isFund?: boolean;\n}'
);

fs.writeFileSync('src/types.ts', content);
