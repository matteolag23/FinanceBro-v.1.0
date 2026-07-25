const fs = require('fs');
let content = fs.readFileSync('server.ts', 'utf-8');

content = content.replace(/return res\.status\(500\)\.json\(\{ error: "Failed to generate predictions" \}\);/g, 'return res.status(500).json({ error: err.message || "Failed to generate predictions" });');
content = content.replace(/return res\.status\(500\)\.json\(\{ error: "Failed to generate recommendations" \}\);/g, 'return res.status(500).json({ error: err.message || "Failed to generate recommendations" });');
content = content.replace(/return res\.status\(500\)\.json\(\{ error: "Failed to parse spreadsheet" \}\);/g, 'return res.status(500).json({ error: err.message || "Failed to parse spreadsheet" });');
content = content.replace(/return res\.status\(500\)\.json\(\{ error: "Failed to generate savings goals" \}\);/g, 'return res.status(500).json({ error: err.message || "Failed to generate savings goals" });');

fs.writeFileSync('server.ts', content);
