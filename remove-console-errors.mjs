import fs from 'fs';

function fixFrontend(file) {
  let content = fs.readFileSync(file, 'utf-8');
  content = content.replace(/console\.error\(err\);/g, 'if (!err.message?.includes("Quota") && !err.message?.includes("429")) console.error(err);');
  fs.writeFileSync(file, content);
}

['src/components/ImportSpreadsheetView.tsx', 'src/components/PredictionsView.tsx', 'src/components/TransactionsView.tsx', 'src/components/RecommendationsView.tsx', 'src/components/SavingsGoalsView.tsx'].forEach(fixFrontend);

let server = fs.readFileSync('server.ts', 'utf-8');
server = server.replace(/console\.error\("Error in ([^"]+)", err\);/g, `
if (err.status !== 429 && !(err.message && err.message.includes("429")) && !(err.message && err.message.includes("Quota exceeded"))) {
  console.error("Error in $1", err);
}
`);
fs.writeFileSync('server.ts', server);
console.log("Fixed files");
