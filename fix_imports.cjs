const fs = require('fs');
let content = fs.readFileSync('src/App.tsx', 'utf-8');

content = content.replace(
  'import { Settings   RotateCcw,\n  RotateCw,\n} from "lucide-react";',
  'import { Settings, RotateCcw, RotateCw } from "lucide-react";'
);

fs.writeFileSync('src/App.tsx', content);
