import { useState, useEffect, useMemo } from "react";
import {
  Brain,
  TrendingUp,
  TrendingDown,
  AlertTriangle,
  CheckCircle,
  Loader2,
  Sparkles,
  Info,
  DollarSign,
  ArrowRight,
  ShieldCheck,
  Edit2,
  Check,
} from "lucide-react";
import {
  ResponsiveContainer,
  ComposedChart,
  Bar,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from "recharts";
import { Transaction, Budget, Language, TRANSLATIONS, getCategoryName } from "../types";

interface PredictionsViewProps {
  transactions: Transaction[];
  budgets: Budget[];
  lang: Language;
  onUpdateBudget: (category: string, newLimit: number) => void;
}

interface Prediction {
  category: string;
  predictedAmount: number;
  historicalAverage: number;
  trendDirection: 'up' | 'down' | 'stable';
  confidenceScore: number;
  riskLevel: 'high' | 'medium' | 'low';
  analysis: string;
}

export default function PredictionsView({
  transactions,
  budgets,
  lang,
  onUpdateBudget,
}: PredictionsViewProps) {
  const t = TRANSLATIONS[lang];
  const [predictions, setPredictions] = useState<Prediction[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  // Budget editing state
  const [editingCategory, setEditingCategory] = useState<string | null>(null);
  const [tempBudgetVal, setTempBudgetVal] = useState<string>("");

  const fetchPredictions = async (forceRegen = false) => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await fetch("/api/predictions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-gemini-api-key": localStorage.getItem("gemini_api_key") || ""
        },
        body: JSON.stringify({ transactions, budgets, lang }),
      });

      let data;
      try {
        data = await response.json();
      } catch (e) {}

      if (!response.ok) {
        if (response.status === 429) {
          throw new Error(lang === "it" ? "Quota AI esaurita (Limite raggiunto). Attendi un minuto e riprova." : "AI Quota exceeded. Please wait a minute and try again.");
        }
        throw new Error(data?.error?.message || data?.error || (lang === "it" ? "Impossibile calcolare le previsioni AI." : "Failed to generate AI predictions."));
      }

      
      if (data.predictions) {
        setPredictions(data.predictions);
        localStorage.setItem("bilancio_predictions_cache", JSON.stringify(data.predictions));
      }
    } catch (err: any) {
      if (err.message && err.message.includes("expected pattern")) return;
      if (!err.message?.includes("Quota") && !err.message?.includes("429")) console.error(err);
      setError(err.message || "Failed to load predictive analysis.");
    } finally {
      setIsLoading(false);
    }
  };

  // On mount, load from localStorage or fetch
  useEffect(() => {
    const cached = localStorage.getItem("bilancio_predictions_cache");
    if (cached) {
      try {
        setPredictions(JSON.parse(cached));
      } catch (e) {
        fetchPredictions();
      }
    } else {
      fetchPredictions();
    }
  }, [transactions]); // Refetch if transactions change

  // Sync risk levels and predictions when budgets are modified locally
  const activePredictions = useMemo(() => {
    return predictions.map(pred => {
      const budget = budgets.find(b => b.category === pred.category);
      const limit = budget ? budget.limit : 150;
      
      // Re-evaluate risk level dynamically based on updated budgets
      let riskLevel: 'high' | 'medium' | 'low' = 'low';
      if (pred.predictedAmount > limit) {
        riskLevel = 'high';
      } else if (pred.predictedAmount > limit * 0.85) {
        riskLevel = 'medium';
      }
      
      return {
        ...pred,
        riskLevel,
        budgetLimit: limit
      };
    });
  }, [predictions, budgets]);

  // Aggregate predictions for chart comparison
  const chartData = useMemo(() => {
    return activePredictions.map(pred => ({
      name: getCategoryName(pred.category, lang),
      [lang === "it" ? "Previsto" : "Predicted"]: Number(pred.predictedAmount.toFixed(2)),
      [lang === "it" ? "Budget Limite" : "Budget Limit"]: pred.budgetLimit,
      [lang === "it" ? "Media Storica" : "Historical Average"]: Number(pred.historicalAverage.toFixed(2)),
    }));
  }, [activePredictions, lang]);

  const handleEditBudgetClick = (category: string, currentLimit: number) => {
    setEditingCategory(category);
    setTempBudgetVal(currentLimit.toString());
  };

  const handleSaveBudget = (category: string) => {
    const parsed = parseFloat(tempBudgetVal);
    if (!isNaN(parsed) && parsed >= 0) {
      onUpdateBudget(category, parsed);
    }
    setEditingCategory(null);
  };

  // High risk categories count
  const highRiskCount = activePredictions.filter(p => p.riskLevel === 'high').length;

  return (
    <div className="space-y-6" id="predictions-view-container">
      {/* Hero Header */}
      <div className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 text-white rounded-3xl p-6 shadow-xl border border-slate-800" id="predictions-hero">
        <div className="absolute right-0 top-0 -translate-y-1/4 translate-x-1/4 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute left-1/4 bottom-0 translate-y-1/4 w-64 h-64 bg-violet-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div className="space-y-2">
            <span className="inline-flex items-center gap-1 bg-indigo-500/30 text-indigo-300 text-xs font-bold px-3 py-1 rounded-full border border-indigo-500/20 uppercase tracking-widest">
              <Brain className="w-3.5 h-3.5 animate-pulse" />
              Machine Learning Engine
            </span>
            <h3 className="text-2xl font-bold font-display tracking-tight">
              {lang === "it" ? "Analisi Predittiva delle Spese" : "Predictive Spending Analysis"}
            </h3>
            <p className="text-sm text-slate-300 max-w-xl">
              {lang === "it"
                ? "Il nostro modello di machine learning analizza la stagionalità ed il trend storico per prevedere le spese del mese prossimo per ciascuna categoria, allertandoti sui rischi di sforamento."
                : "Our machine learning model analyzes seasonality and historical trends to forecast next month's spending, alerting you of potential budget overruns."}
            </p>
          </div>

          <button
            onClick={() => fetchPredictions(true)}
            disabled={isLoading}
            className="w-full lg:w-auto flex items-center justify-center gap-2.5 px-6 py-3.5 bg-blue-600 hover:bg-blue-500 disabled:bg-slate-800 disabled:text-slate-500 dark:text-slate-500 text-white font-semibold rounded-2xl shadow-lg transition-all cursor-pointer select-none border-0"
            id="btn-recalculate-predictions"
          >
            {isLoading ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                {lang === "it" ? "Elaborazione Modello..." : "Processing ML Model..."}
              </>
            ) : (
              <>
                <Sparkles className="w-5 h-5" />
                {lang === "it" ? "Aggiorna Previsioni AI" : "Update AI Predictions"}
              </>
            )}
          </button>
        </div>

        {/* Quick status counters */}
        {activePredictions.length > 0 && !isLoading && (
          <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-8 pt-6 border-t border-slate-800/80">
            <div className="flex items-center gap-3">
              <div className={`p-3 rounded-xl ${highRiskCount > 0 ? "bg-rose-500/10 text-rose-400" : "bg-emerald-500/10 text-emerald-400"}`}>
                <AlertTriangle className="w-6 h-6" />
              </div>
              <div>
                <p className="text-xs text-slate-400 uppercase tracking-wider">{lang === "it" ? "Categorie a Rischio Alto" : "High Risk Categories"}</p>
                <h4 className="text-xl font-extrabold font-display">
                  {highRiskCount} {lang === "it" ? "Rilevate" : "Detected"}
                </h4>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="p-3 bg-blue-500/10 rounded-xl text-blue-400">
                <TrendingUp className="w-6 h-6" />
              </div>
              <div>
                <p className="text-xs text-slate-400 uppercase tracking-wider">{lang === "it" ? "Confidenza Media Modello" : "Model Average Confidence"}</p>
                <h4 className="text-xl font-extrabold text-blue-400 font-display">
                  {(activePredictions.reduce((acc, p) => acc + p.confidenceScore, 0) / activePredictions.length || 85).toFixed(0)}%
                </h4>
              </div>
            </div>

            <div className="flex items-center gap-3 sm:col-span-2 lg:col-span-1">
              <div className="p-3 bg-indigo-500/10 rounded-xl text-indigo-400">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <div>
                <p className="text-xs text-slate-400 uppercase tracking-wider">{lang === "it" ? "Monitoraggio Budget" : "Budget Guard"}</p>
                <h4 className="text-xl font-extrabold text-indigo-400 font-display">
                  {lang === "it" ? "Attivo & Integrato" : "Active & Integrated"}
                </h4>
              </div>
            </div>
          </div>
        )}
      </div>

      {error && (
        <div className="bg-rose-50 border border-rose-200 text-rose-700 px-4 py-3 rounded-xl text-sm" id="predictions-error">
          {error}
        </div>
      )}

      {isLoading ? (
        <div className="flex flex-col items-center justify-center py-16 bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm space-y-4">
          <Loader2 className="w-12 h-12 text-blue-600 animate-spin" />
          <div className="text-center space-y-1">
            <h4 className="font-bold text-slate-800 dark:text-slate-200 text-base">{lang === "it" ? "Elaborazione Modelli Statistici..." : "Training Statistical Models..."}</h4>
            <p className="text-xs text-slate-400 max-w-sm">
              {lang === "it"
                ? "Gemini sta esaminando le transazioni storiche categorizzate ed i budget impostati per calcolare le regressioni."
                : "Gemini is examining categorized transactions and budgets to compute regression curves."}
            </p>
          </div>
        </div>
      ) : activePredictions.length === 0 ? (
        <div className="text-center p-12 bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm">
          <Brain className="w-12 h-12 text-slate-300 dark:text-slate-600 mx-auto mb-3" />
          <h4 className="font-semibold text-slate-800 dark:text-slate-200 text-base">{lang === "it" ? "Nessuna previsione disponibile" : "No predictions available"}</h4>
          <p className="text-sm text-slate-400 mt-1 max-w-sm mx-auto">
            {lang === "it"
              ? "Aggiungi più transazioni nel bilancio prima di poter calcolare le previsioni del mese prossimo."
              : "Add more transactions to the ledger to generate next month's spending forecast."}
          </p>
        </div>
      ) : (
        <>
          {/* Main predictive chart */}
          <div className="bg-white dark:bg-slate-900 rounded-2xl p-5 border border-slate-100 dark:border-slate-800 shadow-sm flex flex-col h-[400px]" id="predictive-chart-card">
            <div className="flex justify-between items-center mb-4">
              <h4 className="text-base font-semibold text-slate-800 dark:text-slate-200 font-display flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-blue-600" />
                {lang === "it" ? "Confronto Spesa Prevista vs Limite Budget" : "Forecasted Spend vs Budget Limit"}
              </h4>
              <span className="text-xs font-semibold text-slate-400 uppercase tracking-widest font-mono">Prossimo Mese</span>
            </div>
            <div className="flex-1 min-h-0">
              <ResponsiveContainer width="100%" height="100%">
                <ComposedChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis dataKey="name" stroke="#94a3b8" fontSize={10} tickLine={false} axisLine={false} />
                  <YAxis stroke="#94a3b8" fontSize={11} tickLine={false} axisLine={false} />
                  <Tooltip
                    contentStyle={{ backgroundColor: "#1e293b", borderRadius: "12px", border: "none", color: "#fff" }}
                    itemStyle={{ fontSize: "12px" }}
                    labelStyle={{ fontWeight: "bold", marginBottom: "4px" }}
                  />
                  <Legend iconType="circle" wrapperStyle={{ fontSize: "12px" }} />
                  <Bar dataKey={lang === "it" ? "Previsto" : "Predicted"} fill="#6366f1" radius={[4, 4, 0, 0]} barSize={20} />
                  <Line type="monotone" dataKey={lang === "it" ? "Budget Limite" : "Budget Limit"} stroke="#ef4444" strokeWidth={2.5} dot={{ r: 3 }} />
                  <Line type="monotone" dataKey={lang === "it" ? "Media Storica" : "Historical Average"} stroke="#10b981" strokeWidth={1.5} strokeDasharray="5 5" dot={false} />
                </ComposedChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* List of category forecasts and risk details */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6" id="forecast-grid-details">
            {/* Category table with quick inline budget edit */}
            <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl p-5 shadow-sm lg:col-span-2 space-y-4">
              <h4 className="text-sm font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider">
                {lang === "it" ? "Dettaglio Previsioni per Categoria" : "Forecast Details by Category"}
              </h4>

              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-slate-50 dark:bg-slate-950/50 border-b border-slate-100 dark:border-slate-800 text-[11px] font-semibold text-slate-500 dark:text-slate-500 uppercase tracking-wider">
                      <th className="py-3 px-4">{t.category}</th>
                      <th className="py-3 px-4 text-right">{lang === "it" ? "Media Storica" : "Hist. Avg"}</th>
                      <th className="py-3 px-4 text-right">{lang === "it" ? "Previsto ML" : "ML Forecast"}</th>
                      <th className="py-3 px-4 text-right">{lang === "it" ? "Soglia Budget" : "Budget Limit"}</th>
                      <th className="py-3 px-4 text-center">{lang === "it" ? "Rischio" : "Risk"}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-sm text-slate-700 dark:text-slate-300">
                    {activePredictions.map((pred) => {
                      const isEditing = editingCategory === pred.category;
                      const isHigh = pred.riskLevel === "high";
                      const isMed = pred.riskLevel === "medium";

                      return (
                        <tr key={pred.category} className="hover:bg-slate-50 dark:hover:bg-slate-800/50 group">
                          <td className="py-3.5 px-4 font-medium text-slate-800 dark:text-slate-200">
                            {getCategoryName(pred.category, lang)}
                          </td>
                          <td className="py-3.5 px-4 text-right font-mono text-xs text-slate-500 dark:text-slate-500">
                            €{pred.historicalAverage.toFixed(2)}
                          </td>
                          <td className="py-3.5 px-4 text-right font-mono font-bold text-indigo-600">
                            €{pred.predictedAmount.toFixed(2)}
                          </td>
                          <td className="py-3.5 px-4 text-right">
                            {isEditing ? (
                              <div className="flex items-center justify-end gap-1.5">
                                <input
                                  type="number"
                                  value={tempBudgetVal}
                                  onChange={(e) => setTempBudgetVal(e.target.value)}
                                  className="w-16 px-1.5 py-0.5 border border-blue-400 rounded text-right text-xs outline-none focus:ring-1 focus:ring-blue-400"
                                  onKeyDown={(e) => {
                                    if (e.key === "Enter") handleSaveBudget(pred.category);
                                  }}
                                />
                                <button
                                  onClick={() => handleSaveBudget(pred.category)}
                                  className="p-1 bg-emerald-100 text-emerald-700 rounded hover:bg-emerald-200 transition-colors cursor-pointer"
                                >
                                  <Check className="w-3 h-3" />
                                </button>
                              </div>
                            ) : (
                              <div className="flex items-center justify-end gap-1.5">
                                <span className="font-mono text-xs text-slate-600 dark:text-slate-400">€{pred.budgetLimit}</span>
                                <button
                                  onClick={() => handleEditBudgetClick(pred.category, pred.budgetLimit)}
                                  className="p-1 text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/30 rounded opacity-0 group-hover:opacity-100 transition-all cursor-pointer"
                                  title={lang === "it" ? "Modifica Soglia Budget" : "Edit Budget Limit"}
                                >
                                  <Edit2 className="w-3 h-3" />
                                </button>
                              </div>
                            )}
                          </td>
                          <td className="py-3.5 px-4 text-center">
                            <span
                              className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                                isHigh
                                  ? "bg-rose-50 text-rose-700 border border-rose-100"
                                  : isMed
                                  ? "bg-amber-50 text-amber-700 border border-amber-100"
                                  : "bg-emerald-50 text-emerald-700 border border-emerald-100"
                              }`}
                            >
                              {pred.riskLevel === "high" ? (lang === "it" ? "Alto Rischio" : "High Risk") : pred.riskLevel === "medium" ? (lang === "it" ? "Medio Rischio" : "Med Risk") : (lang === "it" ? "Basso Rischio" : "Low Risk")}
                            </span>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>

            {/* AI Advisor Explanation Cards */}
            <div className="space-y-4" id="predictions-ai-side-analysis">
              <h4 className="text-sm font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider flex items-center gap-1.5">
                <Brain className="w-4 h-4 text-indigo-500" />
                {lang === "it" ? "Commenti Predittivi AI" : "AI Predictive Insights"}
              </h4>

              <div className="space-y-3 max-h-[380px] overflow-y-auto pr-1">
                {activePredictions.map((pred) => {
                  const isHigh = pred.riskLevel === "high";
                  const isMed = pred.riskLevel === "medium";

                  return (
                    <div
                      key={pred.category}
                      className={`p-4 rounded-xl border text-xs space-y-2 transition-all ${
                        isHigh
                          ? "bg-rose-50/50 border-rose-100 hover:bg-rose-50 dark:hover:bg-rose-900/30"
                          : isMed
                          ? "bg-amber-50/50 border-amber-100 hover:bg-amber-50"
                          : "bg-slate-50 dark:bg-slate-950/50 border-slate-100 dark:border-slate-800 hover:bg-slate-100 dark:bg-slate-800/50"
                      }`}
                    >
                      <div className="flex justify-between items-center font-bold">
                        <span className="text-slate-800 dark:text-slate-200">{getCategoryName(pred.category, lang)}</span>
                        <span className="font-mono text-slate-500 dark:text-slate-500">{pred.confidenceScore}% conf.</span>
                      </div>
                      <p className="text-slate-600 dark:text-slate-400 leading-relaxed leading-relaxed font-sans">{pred.analysis}</p>
                      
                      <div className="flex items-center gap-1.5 text-[10px] font-semibold text-slate-400 pt-1">
                        <span>{lang === "it" ? "Trend" : "Trend"}:</span>
                        <span className="flex items-center gap-0.5">
                          {pred.trendDirection === "up" ? (
                            <span className="text-rose-600 flex items-center gap-0.5">
                              <TrendingUp className="w-3.5 h-3.5" /> {lang === "it" ? "In crescita" : "Upward"}
                            </span>
                          ) : pred.trendDirection === "down" ? (
                            <span className="text-emerald-600 flex items-center gap-0.5">
                              <TrendingDown className="w-3.5 h-3.5" /> {lang === "it" ? "In discesa" : "Downward"}
                            </span>
                          ) : (
                            <span className="text-slate-500 dark:text-slate-500">{lang === "it" ? "Stabile" : "Stable"}</span>
                          )}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
