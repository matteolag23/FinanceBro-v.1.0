import fs from 'fs';
let server = fs.readFileSync('server.ts', 'utf-8');

server = server.replace(/} catch \(err: any\) {(\s*)console\.error\(([^)]+)\);(\s*)return res\.status\(500\)\.json\({ error: err\.message \|\| ([^}]+) }\);(\s*)}/g, 
`} catch (err: any) {
    console.error($2);
    if (err.status === 429 || (err.message && err.message.includes("429")) || (err.message && err.message.includes("Quota exceeded"))) {
      return res.status(429).json({ error: "AI Quota exceeded" });
    }
    return res.status(500).json({ error: err.message || $4 });
  }`);

fs.writeFileSync('server.ts', server);
console.log('Fixed server.ts');
