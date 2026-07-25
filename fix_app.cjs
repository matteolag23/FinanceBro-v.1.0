const fs = require('fs');
let content = fs.readFileSync('src/App.tsx', 'utf-8');

content = content.replace(
  'return (\n        {/* Landscape blocker for mobile */}',
  'return (\n    <>\n        {/* Landscape blocker for mobile */}'
);

content = content.replace(
  '      </div>\n    </div>\n  );\n}',
  '      </div>\n    </div>\n    </>\n  );\n}'
);

fs.writeFileSync('src/App.tsx', content);
