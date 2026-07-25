const fs = require('fs');
let content = fs.readFileSync('src/components/ImportSpreadsheetView.tsx', 'utf-8');
content = content.replace(
  '        headers: { "Content-Type": "application/json" },',
  '        headers: {\n          "Content-Type": "application/json",\n          "x-gemini-api-key": localStorage.getItem("gemini_api_key") || ""\n        },'
);
fs.writeFileSync('src/components/ImportSpreadsheetView.tsx', content);
