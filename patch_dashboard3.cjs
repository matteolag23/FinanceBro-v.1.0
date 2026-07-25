const fs = require('fs');
let content = fs.readFileSync('src/components/DashboardView.tsx', 'utf-8');

content = content.replace(/lang === "it" \? "Limiti di Spesa \(Questo Mese\)" : "Budget Limits \(This Month\)"/g, 't.budgetLimits');
content = content.replace(/lang === "it" \? "Trend della Liquidità Cumulativa \(Giacenza\)" : "Cumulative Wealth Trend \(Liquidity\)"/g, 't.liquidityTrend');

// also replace months logic
content = content.replace(/lang === "it" \? monthsIT\[i\] : monthsEN\[i\]/g, 'lang === "it" ? monthsIT[i] : lang === "es" ? monthsES[i] : lang === "fr" ? monthsFR[i] : lang === "de" ? monthsDE[i] : monthsEN[i]');
content = content.replace(/lang === "it" \? monthsIT\[monthIndex\] : monthsEN\[monthIndex\]/g, 'lang === "it" ? monthsIT[monthIndex] : lang === "es" ? monthsES[monthIndex] : lang === "fr" ? monthsFR[monthIndex] : lang === "de" ? monthsDE[monthIndex] : monthsEN[monthIndex]');

fs.writeFileSync('src/components/DashboardView.tsx', content);
