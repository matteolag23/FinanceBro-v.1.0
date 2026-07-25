const fs = require('fs');
let content = fs.readFileSync('src/components/SavingsGoalsView.tsx', 'utf-8');

// I will modify computedGoals to calculate fund balance across all time, accounting for incomes as well.

content = content.replace(
  '    const categorySpendMap: Record<string, number> = {};\n    transactions.forEach(tx => {\n      const d = new Date(tx.date);\n      if (d.getMonth() === currentMonth && d.getFullYear() === currentYear && tx.type === "expense") {\n        categorySpendMap[tx.category] = (categorySpendMap[tx.category] || 0) + Math.abs(tx.amount);\n      }\n    });',
  `    const categorySpendMap: Record<string, number> = {};
    const categoryFundMap: Record<string, number> = {};
    transactions.forEach(tx => {
      const d = new Date(tx.date);
      
      // For normal budgets (this month only, expenses only)
      if (d.getMonth() === currentMonth && d.getFullYear() === currentYear && tx.type === "expense") {
        categorySpendMap[tx.category] = (categorySpendMap[tx.category] || 0) + Math.abs(tx.amount);
      }
      
      // For funds (all time, expenses add to fund, incomes subtract from fund)
      if (tx.type === "expense") {
        categoryFundMap[tx.category] = (categoryFundMap[tx.category] || 0) + Math.abs(tx.amount);
      } else if (tx.type === "income") {
        categoryFundMap[tx.category] = (categoryFundMap[tx.category] || 0) - Math.abs(tx.amount);
      }
    });`
);

content = content.replace(
  '      if (category && category !== "Generale" && category !== "General") {\n        const actualSpend = categorySpendMap[category] || 0;',
  `      if (category && category !== "Generale" && category !== "General") {
        const actualSpend = goal.isFund ? (categoryFundMap[category] || 0) : (categorySpendMap[category] || 0);`
);

// We should also change the text "Mese di ..." for funds, since it's an all-time balance.
content = content.replace(
  /                          Mese di \{goal\.monthName \|\| "Mese Corrente"\}\n                        <\/span>/,
  `                          {goal.isFund ? (lang === "it" ? "Totale Accumulato" : "Total Accumulated") : \`Mese di \${goal.monthName || "Mese Corrente"}\`}
                        </span>`
);


fs.writeFileSync('src/components/SavingsGoalsView.tsx', content);
