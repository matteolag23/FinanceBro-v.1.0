import { useState } from "react";
import {
  Sparkles,
  Loader2,
  TrendingUp,
  Award,
  TrendingDown,
  Info,
  ChevronRight,
  RefreshCw,
  Percent,
} from "lucide-react";
import {
  SavingsRecommendation,
  Language,
  TRANSLATIONS,
  Transaction,
} from "../types";

interface RecommendationsViewProps {
  recommendations: SavingsRecommendation[];
  transactions: Transaction[];
  lang: Language;
  onUpdateRecommendations: (newRecs: SavingsRecommendation[]) => void;
}

export default function RecommendationsView({
  recommendations,
  transactions,
  lang,
  onUpdateRecommendations,
}: RecommendationsViewProps) {
  const t = TRANSLATIONS[lang];
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleRegenerate = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await fetch("/api/recommendations", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-gemini-api-key": localStorage.getItem("gemini_api_key") || ""
        },
        body: JSON.stringify({ transactions, lang }),
      });

      let data;
      try {
        data = await response.json();
      } catch (e) {}

      if (!response.ok) {
        if (response.status === 429) {
          throw new Error(lang === "it" ? "Quota AI esaurita (Limite raggiunto). Attendi un minuto e riprova." : "AI Quota exceeded. Please wait a minute and try again.");
        }
        throw new Error(data?.error?.message || data?.error || (t.aiGenerationFailed));
      }

      
      if (data.recommendations) {
        // Map elements with custom local id
        const mappedRecs = data.recommendations.map((rec: any, idx: number) => ({
          ...rec,
          id: `ai-rec-${Date.now()}-${idx}`,
        }));
        onUpdateRecommendations(mappedRecs);
      }
    } catch (err: any) {
      if (err.message && err.message.includes("expected pattern")) return;
      if (!err.message?.includes("Quota") && !err.message?.includes("429")) console.error(err);
      setError(err.message || "Something went wrong while generating recommendations.");
    } finally {
      setIsLoading(false);
    }
  };

  // Calculate potential overall monthly savings
  const totalPotentialSavings = recommendations.reduce(
    (acc, rec) => acc + rec.potentialSavings,
    0
  );

  return (
    <div className="space-y-6" id="recommendations-container">
      {/* Overview Banner Card */}
      <div className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 text-white rounded-3xl p-6 shadow-xl border border-slate-800" id="recs-hero-banner">
        {/* Decorative background blur blobs */}
        <div className="absolute right-0 top-0 -translate-y-1/4 translate-x-1/4 w-80 h-80 bg-blue-500/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute left-1/3 bottom-0 translate-y-1/4 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2">
            <span className="inline-flex items-center gap-1 bg-blue-500/30 text-blue-300 text-xs font-bold px-3 py-1 rounded-full border border-blue-500/20 uppercase tracking-widest">
              <Sparkles className="w-3.5 h-3.5" />
              Machine Learning Advisor
            </span>
            <h3 className="text-2xl font-bold font-display tracking-tight">
              {t.recommendationTitle}
            </h3>
            <p className="text-sm text-slate-300 max-w-xl">
              {t.savingTips} {t.aiInsightsSub}
            </p>
          </div>

          <button
            onClick={handleRegenerate}
            disabled={isLoading}
            className="w-full md:w-auto flex items-center justify-center gap-2.5 px-6 py-3.5 bg-blue-600 hover:bg-blue-500 disabled:bg-slate-800 disabled:text-slate-500 dark:text-slate-500 text-white font-semibold rounded-2xl shadow-lg shadow-indigo-950 transition-all cursor-pointer select-none"
            id="btn-regenerate-insights"
          >
            {isLoading ? (
              <Loader2 className="w-5 h-5 animate-spin" />
            ) : (
              <RefreshCw className="w-5 h-5" />
            )}
            {t.analyzeRegenerate}
          </button>
        </div>

        {/* Potential impact footer metric */}
        {recommendations.length > 0 && (
          <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 gap-4 mt-8 pt-6 border-t border-slate-800/80">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-emerald-500/10 rounded-xl text-emerald-400">
                <TrendingUp className="w-6 h-6" />
              </div>
              <div>
                <p className="text-xs text-slate-400 uppercase tracking-wider">{t.estMonthlySavings}</p>
                <h4 className="text-xl font-extrabold text-emerald-400 font-display">€{totalPotentialSavings.toFixed(2)}</h4>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="p-3 bg-blue-500/10 rounded-xl text-blue-400">
                <Percent className="w-6 h-6" />
              </div>
              <div>
                <p className="text-xs text-slate-400 uppercase tracking-wider">{t.savingsRateImpact}</p>
                <h4 className="text-xl font-extrabold text-blue-400 font-display">
                  +{transactions.length > 0 ? ((totalPotentialSavings / (transactions.reduce((acc, t) => t.type === 'income' ? acc + t.amount : acc, 0) || 1)) * 100).toFixed(1) : "0.0"}%
                </h4>
              </div>
            </div>
          </div>
        )}
      </div>

      {error && (
        <div className="bg-rose-50 border border-rose-200 text-rose-700 px-4 py-3 rounded-xl text-sm" id="recommendation-error">
          {error}
        </div>
      )}

      {/* Loading state visual mock cards skeleton */}
      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6" id="recs-loading-grid">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl p-5 shadow-sm space-y-4 animate-pulse">
              <div className="flex justify-between items-center">
                <div className="w-24 h-5 bg-slate-200 rounded-lg" />
                <div className="w-16 h-7 bg-slate-200 rounded-xl" />
              </div>
              <div className="w-3/4 h-6 bg-slate-200 rounded-lg" />
              <div className="space-y-2">
                <div className="w-full h-4 bg-slate-100 dark:bg-slate-800 rounded-lg" />
                <div className="w-full h-4 bg-slate-100 dark:bg-slate-800 rounded-lg" />
              </div>
              <div className="w-1/2 h-4 bg-slate-100 dark:bg-slate-800 rounded-lg pt-4" />
            </div>
          ))}
        </div>
      ) : recommendations.length === 0 ? (
        <div className="text-center p-12 bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm" id="recs-empty">
          <Info className="w-10 h-10 text-slate-300 dark:text-slate-600 mx-auto mb-3" />
          <h4 className="font-semibold text-slate-800 dark:text-slate-200 text-base">{t.noRecommendations}</h4>
          <p className="text-sm text-slate-400 mt-1 max-w-sm mx-auto">
            {lang === "it" 
              ? "Clicca sul pulsante 'Analizza & Rigenera Consigli' per calcolare le raccomandazioni di risparmio personalizzate con l'intelligenza artificiale."
              : "Click the 'Analyze & Regenerate' button to calculate custom recommendations using artificial intelligence."}
          </p>
        </div>
      ) : (
        /* Recommendations Cards Grid */
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6" id="recommendations-cards-grid">
          {recommendations.map((rec) => {
            // Tailwind values for priority badges
            const badgeStyles = {
              high: "bg-rose-50 border-rose-100 text-rose-700",
              medium: "bg-amber-50 border-amber-100 text-amber-700",
              low: "bg-blue-50 border-blue-100 text-blue-700",
            };

            return (
              <div
                key={rec.id}
                className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl p-5 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between"
              >
                <div>
                  <div className="flex justify-between items-start gap-2">
                    <span className="text-xs font-semibold text-blue-600 bg-blue-50 px-2.5 py-1 rounded-full truncate max-w-[200px]">
                      {rec.category}
                    </span>
                    <span
                      className={`text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded-full border ${badgeStyles[rec.priority]}`}
                    >
                      {rec.priority}
                    </span>
                  </div>

                  <h4 className="text-lg font-bold text-slate-800 dark:text-slate-200 mt-3 font-display">
                    {rec.title}
                  </h4>
                  <p className="text-sm text-slate-500 dark:text-slate-500 mt-2 leading-relaxed">
                    {rec.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-800 space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-xs text-slate-400 font-medium">
                      {t.potentialSavings}
                    </span>
                    <span className="font-mono text-base font-extrabold text-emerald-600">
                      +€{rec.potentialSavings.toFixed(2)}/mese
                    </span>
                  </div>

                  <div className="bg-slate-50 dark:bg-slate-950/50 p-3 rounded-xl border border-slate-100 dark:border-slate-800 flex items-start gap-2.5">
                    <Award className="w-4 h-4 text-amber-500 flex-shrink-0 mt-0.5" />
                    <div>
                      <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-none">Impatto di Lungo Termine</span>
                      <p className="text-xs text-slate-500 dark:text-slate-500 mt-1 leading-relaxed">
                        {rec.impactExplanation}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
