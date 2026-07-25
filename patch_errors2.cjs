const fs = require('fs');
let content = fs.readFileSync('server.ts', 'utf-8');

content = content.replace(/return res\.status\(500\)\.json\(\{ error: "Failed to parse spreadsheet with AI" \}\);/g, 'return res.status(500).json({ error: err.message || "Failed to parse spreadsheet with AI" });');
content = content.replace(/return res\.status\(500\)\.json\(\{ error: "Failed to generate expense predictions" \}\);/g, 'return res.status(500).json({ error: err.message || "Failed to generate expense predictions" });');

fs.writeFileSync('server.ts', content);
