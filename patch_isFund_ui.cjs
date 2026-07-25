const fs = require('fs');
let content = fs.readFileSync('src/components/SavingsGoalsView.tsx', 'utf-8');

// I will replace:
// <span className="text-emerald-600">{percentage}% {lang === "it" ? "Speso" : "Spent"}</span>
// With logic handling `goal.isFund`

content = content.replace(
  '<span className="text-emerald-600">{percentage}% {lang === "it" ? "Speso" : "Spent"}</span>',
  '<span className="text-emerald-600">{percentage}% {lang === "it" ? (goal.isFund ? "Accumulato" : "Speso") : (goal.isFund ? "Saved" : "Spent")}</span>'
);

content = content.replace(
  /goal\.isExceeded \? "bg-rose-500 animate-pulse" : percentage >= 85 \? "bg-amber-500" : "bg-emerald-500"/g,
  'goal.isFund ? (percentage >= 100 ? "bg-emerald-500" : "bg-blue-500") : (goal.isExceeded ? "bg-rose-500 animate-pulse" : percentage >= 85 ? "bg-amber-500" : "bg-emerald-500")'
);

fs.writeFileSync('src/components/SavingsGoalsView.tsx', content);
