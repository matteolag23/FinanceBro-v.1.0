const fs = require('fs');

let content = fs.readFileSync('src/components/RecommendationsView.tsx', 'utf-8');

content = content.replace(/lang === "it" \? "Quota AI esaurita \\(Limite raggiunto\\)\. Attendi un minuto e riprova\." \: "AI Quota exceeded\. Please wait a minute and try again\."/g, 't.aiQuotaExceeded');
content = content.replace(/lang === "it" \? "Impossibile generare i consigli AI\." \: "Failed to generate AI recommendations\."/g, 't.aiGenerationFailed');

content = content.replace(/\{lang === "it" \? "In base al tuo bilancio, i nostri algoritmi identificano dove puoi ottimizzare\." \: "Based on your ledger, our models reveal leaks and optimization strategies\."\}/g, '{t.aiInsightsSub}');
content = content.replace(/lang === "it" \? "Analizza & Rigenera Consigli" \: "Analyze & Regenerate Insights"/g, 't.analyzeRegenerate');

content = content.replace(/lang === "it" \? "Risparmio Mensile Stimato" \: "Estimated Monthly Savings"/g, 't.estMonthlySavings');
content = content.replace(/lang === "it" \? "Impatto sul Tasso di Risparmio" \: "Savings Rate Potential Increase"/g, 't.savingsRateImpact');
content = content.replace(/lang === "it" \? "Nessun consiglio disponibile" \: "No recommendations available"/g, 't.noRecommendations');

content = content.replace(/\{lang === "it"[\s\S]*?"Add more transactions to allow the AI to analyze your spending habits\."\}/gm, '{t.noRecommendationsDesc}');

content = content.replace(/lang === "it" \? "Risparmio Potenziale\:" \: "Potential Monthly Savings\:"/g, 't.potentialSavings');

fs.writeFileSync('src/components/RecommendationsView.tsx', content);
