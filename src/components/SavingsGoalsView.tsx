import React, { useState, useMemo } from "react";
import {
  Target,
  Sparkles,
  Award,
  Calendar,
  CheckCircle,
  Loader2,
  TrendingUp,
  Percent,
  Play,
  Check,
  AlertCircle,
  Trash2,
  Info,
  Plus,
} from "lucide-react";
import { Transaction, Language, TRANSLATIONS, getCategoryName } from "../types";

interface SavingsGoalsViewProps {
  categories: {income: string[], expense: string[]};
  transactions: Transaction[];
  goals: any[];
  lang: Language;
  onUpdateGoals: (newGoals: any[]) => void;
}

export default function SavingsGoalsView({
  categories,
  transactions,
  goals,
  lang,
  onUpdateGoals,
}: SavingsGoalsViewProps) {
  const t = TRANSLATIONS[lang];
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Form states for manually creating a goal
  const [showAddForm, setShowAddForm] = useState(false);
  const [manualTitle, setManualTitle] = useState("");
  const [manualCategory, setManualCategory] = useState("Generale");
  const [manualTarget, setManualTarget] = useState("");
  const [manualDesc, setManualDesc] = useState("");
  const [isManualFund, setIsManualFund] = useState(false);

  const handleGenerateGoals = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await fetch("/api/savings-goals", {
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
        throw new Error(data?.error?.message || data?.error || (lang === "it" ? "Impossibile generare gli obiettivi AI." : "Failed to generate AI goals."));
      }

      
      if (data.goals) {
        const enriched = data.goals.map((g: any) => ({
          ...g,
          isActivated: false,
          currentProgress: 0,
          createdAt: new Date().toISOString(),
        }));
        onUpdateGoals(enriched);
        
      }
    } catch (err: any) {
      if (err.message && err.message.includes("expected pattern")) return;
      if (!err.message?.includes("Quota") && !err.message?.includes("429")) console.error(err);
      setError(err.message || "Failed to contact Gemini API for goals.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleToggleActivate = (goalId: string) => {
    const updated = goals.map((g) => {
      if (g.id === goalId) {
        return { ...g, isActivated: !g.isActivated };
      }
      return g;
    });
    onUpdateGoals(updated);
    
  };

  const handleDeleteGoal = (goalId: string) => {
    const updated = goals.filter((g) => g.id !== goalId);
    onUpdateGoals(updated);
    
  };

  const handleCreateManualGoal = (e: React.FormEvent) => {
    e.preventDefault();
    if (!manualTitle || !manualTarget) return;

    const newGoal = {
      id: `manual-goal-${Date.now()}`,
      category: manualCategory,
      title: manualTitle,
      targetAmount: parseFloat(manualTarget) || 50,
      description: manualDesc || (lang === "it" ? "Obiettivo inserito manualmente." : "Manually added objective."),
      reasoning: lang === "it" ? "Definito dall'utente." : "User-defined.",
      isActivated: true,
      createdAt: new Date().toISOString(),
      isFund: isManualFund,
    };

    const updated = [newGoal, ...goals];
    onUpdateGoals(updated);
    

    // Reset fields
    setManualTitle("");
    setManualCategory("Generale");
    setManualTarget("");
    setManualDesc("");
    setShowAddForm(false);
  };

  // Dynamically compute real progress for each activated goal based on actual transaction state!
  const computedGoals = useMemo(() => {
    // Let's find current month transactions to monitor active reduction targets
    // We will extract transactions from the latest month in the dataset
    if (transactions.length === 0) {
      return goals.map(g => ({ ...g, actualSpend: 0, percentage: 0, isExceeded: false }));
    }

    // Determine latest logged month in transactions
    const dates = transactions.map(t => new Date(t.date));
    const maxDate = new Date(Math.max(...dates.map(d => d.getTime())));
    const currentMonth = maxDate.getMonth();
    const currentYear = maxDate.getFullYear();

    // Spend map for this month
    const categorySpendMap: Record<string, number> = {};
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
    });

    return goals.map((goal) => {
      if (!goal.isActivated) {
        return { ...goal, actualSpend: 0, percentage: 0, isExceeded: false, monthName: "" };
      }

      // Check if it's a specific category or general
      const category = goal.category;
      const target = goal.targetAmount;

      const monthName = maxDate.toLocaleDateString(lang === "it" ? "it-IT" : "en-US", { month: "long" });

      if (category && category !== "Generale" && category !== "General") {
        const actualSpend = goal.isFund ? (categoryFundMap[category] || 0) : (categorySpendMap[category] || 0);
        // If it is a reduction goal (e.g. Keep under €100), progress is actualSpend / target
        const percentage = Math.max(0, Math.min(Math.round((actualSpend / target) * 100), 100));
        const isExceeded = goal.isFund ? false : (actualSpend > target);
        const isSavingsSuccess = goal.isFund ? (actualSpend >= target) : false;

        return {
          ...goal,
          actualSpend,
          percentage,
          isExceeded,
          monthName,
        };
      } else {
        // General savings goal (e.g., save 10% of monthly income)
        // Let's compute total income and total expenses of current month
        let totalIncomeThisMonth = 0;
        let totalExpenseThisMonth = 0;
        transactions.forEach(tx => {
          const d = new Date(tx.date);
          if (d.getMonth() === currentMonth && d.getFullYear() === currentYear) {
            if (tx.type === "income") totalIncomeThisMonth += Math.abs(tx.amount);
            else totalExpenseThisMonth += Math.abs(tx.amount);
          }
        });

        const actualSaved = Math.max(totalIncomeThisMonth - totalExpenseThisMonth, 0);
        const percentage = Math.max(0, Math.min(Math.round((actualSaved / target) * 100), 100));
        const isExceeded = false; // For savings targets, exceeding is GOOD, so it's never an "overspending" error

        return {
          ...goal,
          actualSpend: actualSaved, // tracks amount saved
          percentage,
          isExceeded: actualSaved < target && percentage < 100, // True means still working on it
          isSavingsSuccess: actualSaved >= target,
          monthName,
        };
      }
    });
  }, [goals, transactions, lang]);

  const activeCount = goals.filter((g) => g.isActivated).length;

  return (
    <div className="space-y-6" id="savings-goals-container">
      {/* Hero Banner */}
      <div className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-emerald-950 to-slate-900 text-white rounded-3xl p-6 shadow-xl border border-slate-800" id="goals-hero">
        <div className="absolute right-0 top-0 -translate-y-1/4 translate-x-1/4 w-80 h-80 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute left-1/4 bottom-0 translate-y-1/4 w-64 h-64 bg-teal-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div className="space-y-2">
            <span className="inline-flex items-center gap-1 bg-emerald-500/30 text-emerald-300 text-xs font-bold px-3 py-1 rounded-full border border-emerald-500/20 uppercase tracking-widest">
              <Target className="w-3.5 h-3.5 animate-pulse" />
              Smart Target Planner
            </span>
            <h3 className="text-2xl font-bold font-display tracking-tight">
              {lang === "it" ? "Obiettivi di Risparmio Personalizzati" : "Personalized Savings Goals"}
            </h3>
            <p className="text-sm text-slate-300 max-w-xl">
              {lang === "it"
                ? "L'IA rileva le tue abitudini di spesa in eccesso e calcola obiettivi intelligenti e motivanti, monitorando in tempo reale le tue spese per garantirti il successo."
                : "The AI checks your spending leakages and models achievable milestones, showing active performance trackers against your transaction database."}
            </p>
          </div>

          <div className="w-full lg:w-auto flex flex-col sm:flex-row gap-3">
            <button
              onClick={() => setShowAddForm(!showAddForm)}
              className="flex items-center justify-center gap-2 px-5 py-3.5 bg-slate-800 hover:bg-slate-700 text-white font-semibold rounded-2xl border border-slate-700/80 cursor-pointer select-none"
            >
              <Plus className="w-4.5 h-4.5" />
              {lang === "it" ? "Nuovo Obiettivo" : "New Custom Goal"}
            </button>
            <button
              onClick={handleGenerateGoals}
              disabled={isLoading}
              className="flex-1 sm:flex-initial flex items-center justify-center gap-2.5 px-6 py-3.5 bg-emerald-600 hover:bg-emerald-500 disabled:bg-slate-800 disabled:text-slate-500 dark:text-slate-500 text-white font-semibold rounded-2xl shadow-lg transition-all cursor-pointer select-none border-0"
              id="btn-generate-ai-goals"
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  {lang === "it" ? "Generazione AI..." : "AI Planning..."}
                </>
              ) : (
                <>
                  <Sparkles className="w-5 h-5" />
                  {lang === "it" ? "Genera Obiettivi con IA" : "Generate Goals with AI"}
                </>
              )}
            </button>
          </div>
        </div>

        {/* Quick status metrics */}
        {goals.length > 0 && (
          <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-8 pt-6 border-t border-slate-800/80">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-emerald-500/10 rounded-xl text-emerald-400">
                <Target className="w-6 h-6" />
              </div>
              <div>
                <p className="text-xs text-slate-400 uppercase tracking-wider">{lang === "it" ? "Obiettivi Generati" : "Goals Set"}</p>
                <h4 className="text-xl font-extrabold font-display">{goals.length} {lang === "it" ? "Definiti" : "Defined"}</h4>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="p-3 bg-blue-500/10 rounded-xl text-blue-400">
                <Play className="w-6 h-6 animate-pulse" />
              </div>
              <div>
                <p className="text-xs text-slate-400 uppercase tracking-wider">{lang === "it" ? "In Corso d'Esecuzione" : "Currently Active"}</p>
                <h4 className="text-xl font-extrabold font-display">{activeCount} {lang === "it" ? "Attivati" : "Running"}</h4>
              </div>
            </div>

            <div className="flex items-center gap-3 sm:col-span-2 lg:col-span-1">
              <div className="p-3 bg-teal-500/10 rounded-xl text-teal-400">
                <Award className="w-6 h-6" />
              </div>
              <div>
                <p className="text-xs text-slate-400 uppercase tracking-wider">{lang === "it" ? "Metodo Analitico" : "Analytical Method"}</p>
                <h4 className="text-xl font-extrabold text-teal-400 font-display">Behavioral ML</h4>
              </div>
            </div>
          </div>
        )}
      </div>

      {error && (
        <div className="bg-rose-50 border border-rose-200 text-rose-700 px-4 py-3 rounded-xl text-sm" id="goals-error">
          {error}
        </div>
      )}

      {/* Slide-down Form for manually creating a goal */}
      {showAddForm && (
        <form
          onSubmit={handleCreateManualGoal}
          className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl p-5 shadow-sm space-y-4 animate-scale-up"
        >
          <h4 className="font-bold text-slate-800 dark:text-slate-200 font-display text-base">
            {lang === "it" ? "Crea Obiettivo di Risparmio Personalizzato" : "Create Custom Savings Goal"}
          </h4>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-500 dark:text-slate-500 uppercase tracking-wider">
                {lang === "it" ? "Titolo Obiettivo" : "Goal Title"}
              </label>
              <input
                type="text"
                placeholder="es. Riduci cene fuori"
                required
                value={manualTitle}
                onChange={(e) => setManualTitle(e.target.value)}
                className="w-full px-3.5 py-2 border border-slate-200 dark:border-slate-700 rounded-xl text-sm focus:ring-2 focus:ring-emerald-500/20 outline-none"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-500 dark:text-slate-500 uppercase tracking-wider">
                {lang === "it" ? "Categoria di riferimento" : "Reference Category"}
              </label>
              <select
                value={manualCategory}
                onChange={(e) => setManualCategory(e.target.value)}
                className="w-full px-3.5 py-2 border border-slate-200 dark:border-slate-700 rounded-xl text-sm focus:ring-2 focus:ring-emerald-500/20 outline-none bg-white dark:bg-slate-900"
              >
                <option value="Generale">{lang === "it" ? "Generale (Liquidità Mensile)" : "General (Monthly Liquidity)"}</option>
                {categories.expense.map(c => <option key={c} value={c}>{getCategoryName(c, lang)}</option>)}
                
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-500 dark:text-slate-500 uppercase tracking-wider">
                {lang === "it" ? "Soglia Mensile Target (€)" : "Target Monthly Limit (€)"}
              </label>
              <input
                type="number"
                placeholder="es. 100"
                required
                value={manualTarget}
                onChange={(e) => setManualTarget(e.target.value)}
                className="w-full px-3.5 py-2 border border-slate-200 dark:border-slate-700 rounded-xl text-sm focus:ring-2 focus:ring-emerald-500/20 outline-none"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-500 dark:text-slate-500 uppercase tracking-wider">
              {lang === "it" ? "Descrizione Pratica dell'Azione" : "Practical Action Description"}
            </label>
            <input
              type="text"
              placeholder="es. Cerca di cucinare a casa almeno 3 volte a settimana per risparmiare 50€."
              value={manualDesc}
              onChange={(e) => setManualDesc(e.target.value)}
              className="w-full px-3.5 py-2 border border-slate-200 dark:border-slate-700 rounded-xl text-sm focus:ring-2 focus:ring-emerald-500/20 outline-none"
            />
          </div>

          <div className="pt-2 pb-4">
              <label className="flex items-start gap-3 cursor-pointer bg-slate-50 dark:bg-slate-800/50 p-3 rounded-xl border border-slate-100 dark:border-slate-800">
                <input 
                  type="checkbox" 
                  checked={isManualFund}
                  onChange={(e) => setIsManualFund(e.target.checked)}
                  className="mt-1 w-4 h-4 text-emerald-600 rounded border-slate-300 focus:ring-emerald-500"
                />
                <div>
                  <span className="block text-sm font-bold text-slate-800 dark:text-slate-200">
                    {lang === "it" ? "Questo è un Fondo Spese Future (Accantonamento)" : "This is a Future Expenses Fund"}
                  </span>
                  <span className="block text-xs text-slate-500 mt-0.5">
                    {lang === "it" ? "Il progresso aumenterà quando aggiungi transazioni a questa categoria. L'obiettivo è RAGGIUNGERE la cifra, non limitarla." : "Progress increases when you add transactions to this category. The goal is to REACH the amount, not limit it."}
                  </span>
                </div>
              </label>
          </div>
          <div className="flex justify-end gap-2.5">
            <button
              type="button"
              onClick={() => setShowAddForm(false)}
              className="px-4 py-2 text-slate-500 dark:text-slate-500 hover:text-slate-800 dark:text-slate-200 text-sm font-semibold cursor-pointer"
            >
              {lang === "it" ? "Annulla" : "Cancel"}
            </button>
            <button
              type="submit"
              className="px-5 py-2 bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-semibold rounded-xl shadow-md shadow-emerald-600/10 cursor-pointer border-0"
            >
              {lang === "it" ? "Crea Obiettivo" : "Create Goal"}
            </button>
          </div>
        </form>
      )}

      {isLoading ? (
        <div className="flex flex-col items-center justify-center py-16 bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm space-y-4">
          <Loader2 className="w-12 h-12 text-emerald-600 animate-spin" />
          <h4 className="font-bold text-slate-800 dark:text-slate-200 text-base">{lang === "it" ? "Calcolo Obiettivi AI..." : "Computing AI Objectives..."}</h4>
          <p className="text-xs text-slate-400 max-w-sm text-center">
            {lang === "it"
              ? "L'algoritmo sta scansionando le transazioni per estrarre abitudini, identificare fughe di capitali e formare traguardi sostenibili."
              : "Scanning transaction logs to detect anomalies and model optimal saving capacities."}
          </p>
        </div>
      ) : computedGoals.length === 0 ? (
        <div className="text-center p-12 bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm" id="goals-empty-state">
          <Target className="w-12 h-12 text-slate-300 dark:text-slate-600 mx-auto mb-3" />
          <h4 className="font-semibold text-slate-800 dark:text-slate-200 text-base">{lang === "it" ? "Ancora nessun obiettivo impostato" : "No savings goals set yet"}</h4>
          <p className="text-sm text-slate-400 mt-1 max-w-sm mx-auto">
            {lang === "it"
              ? "Clicca sul pulsante 'Genera Obiettivi con IA' per farti suggerire traguardi realistici dal nostro consulente virtuale."
              : "Click the 'Generate Goals with AI' button to allow Gemini to propose tailored financial milestones."}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" id="goals-cards-grid">
          {computedGoals.map((goal) => {
            const isGeneral = goal.category === "Generale" || goal.category === "General";
            const spend = goal.actualSpend || 0;
            const target = goal.targetAmount;
            const percentage = goal.percentage || 0;

            return (
              <div
                key={goal.id}
                className={`bg-white dark:bg-slate-900 border rounded-2xl p-5 shadow-sm hover:shadow-md transition-all flex flex-col justify-between ${
                  goal.isActivated ? "border-emerald-200 bg-emerald-50/10" : "border-slate-100 dark:border-slate-800"
                }`}
              >
                <div>
                  <div className="flex justify-between items-start gap-2">
                    <span className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full uppercase tracking-wider ${
                      isGeneral ? "bg-indigo-50 text-indigo-700" : "bg-emerald-50 text-emerald-700"
                    }`}>
                      {isGeneral ? (lang === "it" ? "Generale" : "General") : getCategoryName(goal.category, lang)}
                    </span>
                    <button
                      onClick={() => handleDeleteGoal(goal.id)}
                      className="p-1 text-slate-400 hover:text-rose-500 dark:hover:text-rose-400 rounded hover:bg-rose-50 dark:hover:bg-rose-900/30 transition-colors cursor-pointer"
                      title={lang === "it" ? "Rimuovi Obiettivo" : "Remove Goal"}
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  <h4 className="text-base font-bold text-slate-800 dark:text-slate-200 font-display mt-3 leading-tight">
                    {goal.title}
                  </h4>
                  <p className="text-xs text-slate-500 dark:text-slate-500 mt-1.5 leading-relaxed">
                    {goal.description}
                  </p>

                  {/* Scientific AI reasoning card snippet */}
                  <div className="bg-slate-50 dark:bg-slate-950/50 p-2.5 rounded-xl border border-slate-100 dark:border-slate-800 mt-3 text-[11px] text-slate-500 dark:text-slate-500 flex gap-2">
                    <Info className="w-3.5 h-3.5 text-blue-500 flex-shrink-0 mt-0.5" />
                    <p className="italic leading-relaxed">"{goal.reasoning}"</p>
                  </div>
                </div>

                {/* Interactive progression trackers (only if activated) */}
                <div className="mt-5 pt-4 border-t border-slate-100 dark:border-slate-800 space-y-3.5">
                  {goal.isActivated ? (
                    <div className="space-y-2">
                      <div className="flex justify-between items-end text-xs">
                        <span className="text-slate-400 font-medium">
                          {isGeneral
                            ? (lang === "it" ? "Risparmio Rilevato:" : "Savings Logged:")
                            : (lang === "it" ? "Spesa Corrente:" : "Current Spend:")}
                        </span>
                        <span className="font-mono font-bold text-slate-800 dark:text-slate-200">
                          €{spend.toFixed(0)} <span className="text-slate-400 font-normal">di</span> €{target.toFixed(0)}
                        </span>
                      </div>

                      {/* Progress Bar with elegant colors */}
                      <div className="w-full bg-slate-100 dark:bg-slate-800 h-2 rounded-full overflow-hidden">
                        <div
                          className={`h-full transition-all duration-500 ${
                            isGeneral
                              ? (percentage >= 100 ? "bg-emerald-500" : "bg-indigo-500")
                              : (goal.isFund ? (percentage >= 100 ? "bg-emerald-500" : "bg-blue-500") : (goal.isExceeded ? "bg-rose-500 animate-pulse" : percentage >= 85 ? "bg-amber-500" : "bg-emerald-500"))
                          }`}
                          style={{ width: `${percentage}%` }}
                        />
                      </div>

                      <div className="flex justify-between items-center text-[10px] font-bold">
                        <span className="text-slate-400 uppercase tracking-widest">
                          {goal.isFund ? (lang === "it" ? "Totale Accumulato" : "Total Accumulated") : `Mese di ${goal.monthName || "Mese Corrente"}`}
                        </span>
                        <span>
                          {isGeneral ? (
                            goal.isSavingsSuccess ? (
                              <span className="text-emerald-600 flex items-center gap-1">
                                <CheckCircle className="w-3.5 h-3.5" /> {lang === "it" ? "SUCCESSO!" : "SUCCESS!"}
                              </span>
                            ) : (
                              <span className="text-indigo-600">{percentage}% {lang === "it" ? "Raggiunto" : "Achieved"}</span>
                            )
                          ) : (
                            goal.isExceeded ? (
                              <span className="text-rose-600 flex items-center gap-1 uppercase tracking-widest animate-pulse">
                                <AlertCircle className="w-3.5 h-3.5" /> {lang === "it" ? "Superato!" : "Over Budget!"}
                              </span>
                            ) : (
                              <span className="text-emerald-600">{percentage}% {lang === "it" ? (goal.isFund ? "Accumulato" : "Speso") : (goal.isFund ? "Saved" : "Spent")}</span>
                            )
                          )}
                        </span>
                      </div>
                    </div>
                  ) : (
                    <div className="text-center bg-slate-50 dark:bg-slate-950/50 p-2.5 rounded-xl border border-slate-100 dark:border-slate-800">
                      <p className="text-[11px] text-slate-400 font-medium">
                        {lang === "it" ? "Attiva questo obiettivo per monitorare le tue transazioni in tempo reale." : "Activate this milestone to begin real-time transaction tracking."}
                      </p>
                    </div>
                  )}

                  <button
                    onClick={() => handleToggleActivate(goal.id)}
                    className={`w-full py-2 px-4 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2 cursor-pointer select-none border-0 ${
                      goal.isActivated
                        ? "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200"
                        : "bg-emerald-600 text-white hover:bg-emerald-500 shadow-md shadow-emerald-600/10"
                    }`}
                  >
                    {goal.isActivated ? (
                      <>
                        <Check className="w-3.5 h-3.5" />
                        {lang === "it" ? "Obiettivo Attivo" : "Objective Active"}
                      </>
                    ) : (
                      <>
                        <Play className="w-3.5 h-3.5" />
                        {lang === "it" ? "Attiva Monitoraggio" : "Activate Tracker"}
                      </>
                    )}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
