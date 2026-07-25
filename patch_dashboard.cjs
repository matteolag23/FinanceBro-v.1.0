const fs = require('fs');

let content = fs.readFileSync('src/components/DashboardView.tsx', 'utf-8');

// Income, Expenses, Balance strings
content = content.replace(/\[lang === "it" \? "Entrate" \: "Income"\]/g, '[t.income]');
content = content.replace(/\[lang === "it" \? "Spese" \: "Expenses"\]/g, '[t.expense]');
content = content.replace(/\[lang === "it" \? "Bilancio" \: "Balance"\]/g, '[t.balance]');
content = content.replace(/dataKey=\{lang === "it" \? "Entrate" \: "Income"\}/g, 'dataKey={t.income}');
content = content.replace(/dataKey=\{lang === "it" \? "Spese" \: "Expenses"\}/g, 'dataKey={t.expense}');
content = content.replace(/dataKey=\{lang === "it" \? "Bilancio" \: "Balance"\}/g, 'dataKey={t.balance}');

// Budget
content = content.replace(/lang === "it" \? "Limiti di Spesa \\(Questo Mese\\)" \: "Budget Limits \\(This Month\\)"/g, 't.budgetLimits');
content = content.replace(/lang === "it" \? "Hai superato il limite impostato!" \: "You have exceeded the set limit!"/g, 't.budgetExceeded');
content = content.replace(/lang === "it" \? "Ti stai avvicinando al limite\." \: "You are approaching the limit\."/g, 't.budgetApproaching');

// Trend
content = content.replace(/lang === "it" \? "Trend della Liquidità Cumulativa \\(Giacenza\\)" \: "Cumulative Wealth Trend \\(Liquidity\\)"/g, 't.liquidityTrend');

// Locales formatting
content = content.replace(/lang === "it" \? "it-IT" \: "en-US"/g, 'lang === "it" ? "it-IT" : lang === "de" ? "de-DE" : lang === "fr" ? "fr-FR" : lang === "es" ? "es-ES" : "en-US"');

// financialHealth message string
content = content.replace(/lang === "it"\s*\?\s*"Il tuo indicatore di salute finanziaria viene aggiornato in tempo reale analizzando il rapporto tra entrate e uscite dei mesi correnti\."\s*\:\s*"Your financial health indicator is updated in real-time by analyzing the ratio of income to expenses of the current months\."/gm, 't.financialHealth'); // Note: it's not strictly financialHealth in types.ts but we can use that or I will just leave it if I didn't add it. Let me check what I added for financial health sub message... wait, I didn't add the subtitle! Let me add it.

fs.writeFileSync('src/components/DashboardView.tsx', content);
