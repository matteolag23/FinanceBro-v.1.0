import { useState, useMemo, useEffect } from "react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
  Brush,
} from "recharts";
import {
  TrendingUp,
  TrendingDown,
  Percent,
  Wallet,
  Activity,
  Award,
  AlertTriangle,
  Flame,
  Calendar,
  Target,
} from "lucide-react";
import { Transaction, Language, TRANSLATIONS, getCategoryName, Budget } from "../types";

interface DashboardViewProps {
  transactions: Transaction[];
  lang: Language;
  budgets?: Budget[];
  onNavigateToMonth?: (monthStr: string) => void;
  onNavigateToCategory?: (category: string) => void;
}

export default function DashboardView({ transactions, lang, budgets = [], onNavigateToMonth, onNavigateToCategory }: DashboardViewProps) {
  const t = TRANSLATIONS[lang];
  

  const isMultiYear = useMemo(() => {
    const years = new Set(transactions.map((t) => new Date(t.date).getFullYear()));
    return years.size > 1;
  }, [transactions]);

  // Dynamically calculate available years in dataset
  // Calculate totals for selected year
  const { totalIncome, totalExpenses, netSavings, savingsRate } = useMemo(() => {
    let income = 0;
    let expenses = 0;
    transactions.forEach((tx) => {
      if (tx.type === "income") {
        income += Math.abs(tx.amount);
      } else {
        expenses += Math.abs(tx.amount);
      }
    });
    const net = income - expenses;
    const rate = income > 0 ? (net / income) * 100 : 0;
    return {
      totalIncome: income,
      totalExpenses: expenses,
      netSavings: net,
      savingsRate: rate,
    };
  }, [transactions]);

  const budgetProgress = useMemo(() => {
    const now = new Date();
    const currentMonth = now.getMonth();
    const currentYear = now.getFullYear();

    return budgets.map((budget) => {
      const spent = transactions
        .filter((tx) => {
          const txDate = new Date(tx.date);
          return (
            tx.type === "expense" &&
            tx.category === budget.category &&
            txDate.getMonth() === currentMonth &&
            txDate.getFullYear() === currentYear
          );
        })
        .reduce((sum, tx) => sum + Math.abs(tx.amount), 0);
      
      const percentage = budget.limit > 0 ? (spent / budget.limit) * 100 : 0;
      return { ...budget, spent, percentage };
    });
  }, [budgets, transactions]);

  // Financial Health Calculation for selected year
  const healthStatus = useMemo(() => {
    if (transactions.length === 0) {
      return {
        level: "warning" as const,
        title: t.financialHealthWarning,
        color: "text-amber-500 bg-amber-50 dark:bg-amber-950/20",
        icon: AlertTriangle,
        score: 50,
      };
    }
    if (savingsRate >= 30) {
      return {
        level: "excellent" as const,
        title: t.financialHealthExcellent,
        color: "text-emerald-500 bg-emerald-50 dark:bg-emerald-950/20",
        icon: Award,
        score: 95,
      };
    } else if (savingsRate >= 10) {
      return {
        level: "good" as const,
        title: t.financialHealthGood,
        color: "text-blue-500 bg-blue-50 dark:bg-blue-950/20",
        icon: Activity,
        score: 75,
      };
    } else if (savingsRate >= 0) {
      return {
        level: "warning" as const,
        title: t.financialHealthWarning,
        color: "text-amber-500 bg-amber-50 dark:bg-amber-950/20",
        icon: AlertTriangle,
        score: 45,
      };
    } else {
      return {
        level: "critical" as const,
        title: t.financialHealthCritical,
        color: "text-rose-500 bg-rose-50 dark:bg-rose-950/20",
        icon: Flame,
        score: 15,
      };
    }
  }, [savingsRate, transactions, t]);

  // Aggregate monthly data for Chart (months are ordered gen to dic)
  const monthlyData = useMemo(() => {
    const monthsIT = [
      "gen", "feb", "mar", "apr", "mag", "giu",
      "lug", "ago", "set", "ott", "nov", "dic"
    ];
    const monthsES = ["Ene", "Feb", "Mar", "Abr", "May", "Jun", "Jul", "Ago", "Sep", "Oct", "Nov", "Dic"];
    const monthsFR = ["Jan", "Fév", "Mar", "Avr", "Mai", "Juin", "Juil", "Août", "Sep", "Oct", "Nov", "Déc"];
    const monthsDE = ["Jan", "Feb", "Mär", "Apr", "Mai", "Jun", "Jul", "Aug", "Sep", "Okt", "Nov", "Dez"];
    const monthsEN = [
      "Jan", "Feb", "Mar", "Apr", "May", "Jun",
      "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"
    ];

    const years = new Set(transactions.map((t) => new Date(t.date).getFullYear()));
    const isMultiYear = years.size > 1;

    const monthlyMap: Record<
      string,
      { income: number; expense: number; monthName: string; orderStr: string }
    > = {};

    // Initialize all months for the year if it's a single year
    if (!isMultiYear) {
      const year = years.size === 1 ? Array.from(years)[0] : new Date().getFullYear();
      for (let i = 0; i < 12; i++) {
        const key = `${year}-${String(i + 1).padStart(2, "0")}`;
        monthlyMap[key] = {
          income: 0,
          expense: 0,
          monthName: lang === "it" ? monthsIT[i] : lang === "es" ? monthsES[i] : lang === "fr" ? monthsFR[i] : lang === "de" ? monthsDE[i] : monthsEN[i],
          orderStr: key,
        };
      }
    }

    // Populate data
    transactions.forEach((tx) => {
      const dateObj = new Date(tx.date);
      const year = dateObj.getFullYear();
      const monthIndex = dateObj.getMonth();
      const key = `${year}-${String(monthIndex + 1).padStart(2, "0")}`;

      if (!monthlyMap[key]) {
        monthlyMap[key] = {
          income: 0,
          expense: 0,
          monthName: `${lang === "it" ? monthsIT[monthIndex] : lang === "es" ? monthsES[monthIndex] : lang === "fr" ? monthsFR[monthIndex] : lang === "de" ? monthsDE[monthIndex] : monthsEN[monthIndex]} ${year}`,
          orderStr: key,
        };
      }

      if (tx.type === "income") {
        monthlyMap[key].income += Math.abs(tx.amount);
      } else {
        monthlyMap[key].expense += Math.abs(tx.amount);
      }
    });

    // Convert map to ordered list and calculate cumulative savings starting with an initial balance (from user's image, e.g. €276.52)
    let cumulativeBalance = 276.52; // initial balance shown in Excel
    return Object.values(monthlyMap)
      .sort((a, b) => a.orderStr.localeCompare(b.orderStr))
      .map((data) => {
        const monthlyDiff = data.income - data.expense;
        cumulativeBalance += monthlyDiff;
        return {
          month: data.monthName,
          orderStr: data.orderStr,
          [t.income]: Number(data.income.toFixed(2)),
          [t.expense]: Number(data.expense.toFixed(2)),
          [t.balance]: Number(cumulativeBalance.toFixed(2)),
          net: Number(monthlyDiff.toFixed(2)),
        };
      });
  }, [transactions, lang]);

  

  // Aggregate category data for Pie Chart
  const categoryData = useMemo(() => {
    const map: Record<string, number> = {};
    transactions.forEach((tx) => {
      if (tx.type === "expense") {
        const key = tx.category;
        map[key] = (map[key] || 0) + Math.abs(tx.amount);
      }
    });

    const colors = [
      "#4f46e5",
      "#3b82f6",
      "#10b981",
      "#f59e0b",
      "#ef4444",
      "#8b5cf6",
      "#ec4899",
      "#14b8a6",
      "#6366f1",
      "#a855f7",
      "#06b6d4",
      "#059669",
      "#d97706",
      "#dc2626",
      "#9333ea",
      "#c084fc",
      "#818cf8",
      "#fb7185",
    ];

    return Object.entries(map)
      .map(([name, value], index) => ({
        name: getCategoryName(name, lang),
        categoryId: name,
        value: Number(value.toFixed(2)),
        color: colors[index % colors.length],
      }))
      .sort((a, b) => b.value - a.value);
  }, [transactions, lang]);

  const HealthIcon = healthStatus.icon;

  return (
    <div className="space-y-6" id="dashboard-container">
      {/* Year Selector */}
      

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4" id="metrics-grid">
        {/* Income Card */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl p-5 border border-slate-100 dark:border-slate-800 shadow-sm hover:shadow-md transition-shadow duration-300" id="income-card">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-xs font-medium text-slate-500 dark:text-slate-500 uppercase tracking-wider">
                {t.totalIncome}
              </p>
              <h3 className="text-2xl font-bold text-slate-800 dark:text-slate-200 font-display mt-1">
                €{totalIncome.toLocaleString(lang === "it" ? "it-IT" : lang === "de" ? "de-DE" : lang === "fr" ? "fr-FR" : lang === "es" ? "es-ES" : "en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </h3>
            </div>
            <div className="p-2.5 bg-emerald-50 rounded-xl text-emerald-600">
              <TrendingUp className="w-5 h-5" />
            </div>
          </div>

        </div>

        {/* Expenses Card */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl p-5 border border-slate-100 dark:border-slate-800 shadow-sm hover:shadow-md transition-shadow duration-300" id="expenses-card">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-xs font-medium text-slate-500 dark:text-slate-500 uppercase tracking-wider">
                {t.totalExpenses}
              </p>
              <h3 className="text-2xl font-bold text-slate-800 dark:text-slate-200 font-display mt-1">
                €{totalExpenses.toLocaleString(lang === "it" ? "it-IT" : lang === "de" ? "de-DE" : lang === "fr" ? "fr-FR" : lang === "es" ? "es-ES" : "en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </h3>
            </div>
            <div className="p-2.5 bg-rose-50 rounded-xl text-rose-600">
              <TrendingDown className="w-5 h-5" />
            </div>
          </div>

        </div>

        {/* Net Savings Card */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl p-5 border border-slate-100 dark:border-slate-800 shadow-sm hover:shadow-md transition-shadow duration-300" id="net-savings-card">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-xs font-medium text-slate-500 dark:text-slate-500 uppercase tracking-wider">
                {t.netSavings}
              </p>
              <h3 className={`text-2xl font-bold font-display mt-1 ${netSavings >= 0 ? "text-emerald-600" : "text-rose-600"}`}>
                €{netSavings.toLocaleString(lang === "it" ? "it-IT" : lang === "de" ? "de-DE" : lang === "fr" ? "fr-FR" : lang === "es" ? "es-ES" : "en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </h3>
            </div>
            <div className={`p-2.5 rounded-xl ${netSavings >= 0 ? "bg-emerald-50 text-emerald-600" : "bg-rose-50 text-rose-600"}`}>
              <Wallet className="w-5 h-5" />
            </div>
          </div>

        </div>

        {/* Savings Rate Card */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl p-5 border border-slate-100 dark:border-slate-800 shadow-sm hover:shadow-md transition-shadow duration-300" id="savings-rate-card">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-xs font-medium text-slate-500 dark:text-slate-500 uppercase tracking-wider">
                {t.savingsRate}
              </p>
              <h3 className="text-2xl font-bold text-slate-800 dark:text-slate-200 font-display mt-1">
                {savingsRate.toFixed(1)}%
              </h3>
            </div>
            <div className="p-2.5 bg-blue-50 rounded-xl text-blue-600">
              <Percent className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-4 w-full">
            <div className="w-full bg-slate-100 dark:bg-slate-800 h-1.5 rounded-full overflow-hidden">
              <div
                className={`h-full ${savingsRate >= 30 ? "bg-emerald-500" : savingsRate >= 10 ? "bg-blue-600" : savingsRate >= 0 ? "bg-amber-500" : "bg-rose-500"}`}
                style={{ width: `${Math.min(Math.max(savingsRate, 0), 100)}%` }}
              ></div>
            </div>
          </div>
        </div>
      </div>

      {/* Financial Health Scorecard */}
      <div className="bg-slate-900 text-white rounded-2xl p-6 shadow-sm border border-slate-800 flex flex-col md:flex-row items-center justify-between gap-6" id="health-scorecard">
        <div className="flex items-center gap-4">
          <div className={`p-4 rounded-xl ${healthStatus.color}`}>
            <HealthIcon className="w-8 h-8" />
          </div>
          <div>
            <p className="text-sm font-medium text-slate-400">{t.financialHealth}</p>
            <h4 className="text-xl font-bold mt-0.5 font-display">{healthStatus.title}</h4>
            <p className="text-xs text-slate-400 mt-1 max-w-lg">
              {t.financialHealthSub}
            </p>
          </div>
        </div>
        <div className="flex flex-col items-center justify-center bg-slate-800/50 px-6 py-4 rounded-xl border border-slate-800 min-w-[140px]">
          <span className="text-xs text-slate-400 uppercase tracking-wider">HEALTH SCORE</span>
          <span className="text-4xl font-extrabold font-display mt-1 text-blue-500">{healthStatus.score}/100</span>
        </div>
      </div>

      {/* Budget Progress (Current Month) */}
      {budgetProgress.length > 0 && (
        <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 shadow-sm border border-slate-100 dark:border-slate-800" id="budget-progress-section">
          <h4 className="text-base font-semibold text-slate-800 dark:text-slate-200 font-display mb-4 flex items-center gap-2">
            <Target className="w-5 h-5 text-purple-500" />
            {t.budgetLimits}
          </h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {budgetProgress.map((budget, idx) => {
              const isOver = budget.percentage >= 100;
              const isWarning = budget.percentage >= 80 && !isOver;
              let barColor = "bg-blue-500";
              if (isOver) barColor = "bg-red-500";
              else if (isWarning) barColor = "bg-amber-500";

              return (
                <div key={idx} className="flex flex-col gap-2 p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-700/50">
                  <div className="flex justify-between items-end">
                    <span className="text-sm font-medium text-slate-700 dark:text-slate-300">
                      {getCategoryName(budget.category, lang)}
                    </span>
                    <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                      €{budget.spent.toFixed(0)} / €{budget.limit.toFixed(0)}
                    </span>
                  </div>
                  <div className="h-2 w-full bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
                    <div
                      className={`h-full ${barColor} transition-all duration-500`}
                      style={{ width: `${Math.min(budget.percentage, 100)}%` }}
                    ></div>
                  </div>
                  {isOver && (
                    <p className="text-[10px] text-red-500 font-medium">
                      {t.budgetExceeded}
                    </p>
                  )}
                  {isWarning && (
                    <p className="text-[10px] text-amber-500 font-medium">
                      {t.budgetApproaching}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6" id="charts-grid">
        {/* Monthly Trend - Income vs Expenses */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl p-5 border border-slate-100 dark:border-slate-800 shadow-sm lg:col-span-2 flex flex-col h-[380px]" id="trend-chart-card">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
            <h4 className="text-base font-semibold text-slate-800 dark:text-slate-200 font-display flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-blue-600" />
              {t.monthlyOverview}
            </h4>
            
          </div>
          <div className="flex-1 min-h-0">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart syncId="monthlyCharts" 
                data={monthlyData} 
                margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
                onClick={(state: any) => {
                  if (state && onNavigateToMonth) {
                    if (state.activePayload && state.activePayload.length > 0) {
                      onNavigateToMonth(state.activePayload[0].payload.orderStr);
                    } else if (state.orderStr) {
                      onNavigateToMonth(state.orderStr);
                    }
                  }
                }}
                className={onNavigateToMonth ? "cursor-pointer" : ""}
              >
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="month" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#94a3b8" fontSize={11} tickLine={false} axisLine={false} />
                <Tooltip
                  contentStyle={{ backgroundColor: "#1e293b", borderRadius: "12px", border: "none", color: "#fff" }}
                  itemStyle={{ fontSize: "12px" }}
                  labelStyle={{ fontWeight: "bold", marginBottom: "4px" }}
                />
                <Legend iconType="circle" wrapperStyle={{ fontSize: "12px" }} />
                <Bar 
                  dataKey={t.income} 
                  fill="#10b981" 
                  radius={[4, 4, 0, 0]} 
                  barSize={14}
                  onClick={(data: any) => {
                    if (onNavigateToMonth && data && data.orderStr) {
                      onNavigateToMonth(data.orderStr);
                    } else if (onNavigateToMonth && data && data.payload && data.payload.orderStr) {
                      onNavigateToMonth(data.payload.orderStr);
                    }
                  }} 
                />
                <Bar 
                  dataKey={t.expense} 
                  fill="#ef4444" 
                  radius={[4, 4, 0, 0]} 
                  barSize={14} 
                  onClick={(data: any) => {
                    if (onNavigateToMonth && data && data.orderStr) {
                      onNavigateToMonth(data.orderStr);
                    } else if (onNavigateToMonth && data && data.payload && data.payload.orderStr) {
                      onNavigateToMonth(data.payload.orderStr);
                    }
                  }}
                />
                
                {isMultiYear && (
                  <Brush 
                    dataKey="month" 
                    height={16} 
                    stroke="#cbd5e1" 
                    fill="transparent"
                    startIndex={Math.max(0, monthlyData.length - 12)}
                    tickFormatter={() => ''} 
                  />
                )}
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Category Breakdown (Pie) */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl p-5 border border-slate-100 dark:border-slate-800 shadow-sm flex flex-col h-[380px]" id="category-chart-card">
          <h4 className="text-base font-semibold text-slate-800 dark:text-slate-200 font-display mb-2 flex items-center gap-2">
            <Percent className="w-4 h-4 text-blue-600" />
            {t.categoriesBreakdown}
          </h4>
          {categoryData.length === 0 ? (
            <div className="flex-1 flex flex-col items-center justify-center text-slate-400 text-sm">
              <p>{t.noTransactions}</p>
            </div>
          ) : (
            <>
              <div className="relative flex-1 min-h-0 flex items-center justify-center">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart 
                    onClick={(state: any) => {
                      if (state && onNavigateToCategory) {
                        if (state.activePayload && state.activePayload.length > 0) {
                          onNavigateToCategory(state.activePayload[0].payload.categoryId);
                        } else if (state.categoryId) {
                          onNavigateToCategory(state.categoryId);
                        }
                      }
                    }}
                    className={onNavigateToCategory ? "cursor-pointer" : ""}
                  >
                    <Pie
                      data={categoryData}
                      cx="50%"
                      cy="50%"
                      innerRadius={65}
                      outerRadius={85}
                      paddingAngle={4}
                      dataKey="value"
                      onClick={(data: any) => {
                        if (onNavigateToCategory && data && data.payload && data.payload.categoryId) {
                          onNavigateToCategory(data.payload.categoryId);
                        } else if (onNavigateToCategory && data && data.categoryId) {
                          onNavigateToCategory(data.categoryId);
                        }
                      }}
                    >
                      {categoryData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip
                      formatter={(value: any) => `€${Number(value).toFixed(2)}`}
                      contentStyle={{ backgroundColor: "#1e293b", borderRadius: "12px", border: "none", color: "#fff" }}
                    />
                  </PieChart>
                </ResponsiveContainer>
                {/* Center text on Donut */}
                <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                  <span className="text-xs font-semibold text-slate-400 uppercase tracking-widest">Totale Speso</span>
                  <span className="text-xl font-bold text-slate-800 dark:text-slate-200 font-display mt-0.5">
                    €{totalExpenses.toLocaleString(lang === "it" ? "it-IT" : lang === "de" ? "de-DE" : lang === "fr" ? "fr-FR" : lang === "es" ? "es-ES" : "en-US", { maximumFractionDigits: 0 })}
                  </span>
                </div>
              </div>
              {/* Category legends list (top 3) */}
              <div className="space-y-1.5 mt-2 max-h-[100px] overflow-y-auto pr-1" id="category-legend">
                {categoryData.slice(0, 4).map((entry, idx) => (
                  <div 
                    key={idx} 
                    className={`flex justify-between items-center text-xs text-slate-600 dark:text-slate-400 ${onNavigateToCategory ? "cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-800/50 p-1 -mx-1 rounded" : ""}`}
                    onClick={() => {
                      if (onNavigateToCategory && entry.categoryId) {
                        onNavigateToCategory(entry.categoryId);
                      }
                    }}
                  >
                    <div className="flex items-center gap-2 truncate">
                      <span className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ backgroundColor: entry.color }} />
                      <span className="truncate">{entry.name}</span>
                    </div>
                    <span className="font-mono font-medium text-slate-700 dark:text-slate-300">
                      €{entry.value.toFixed(0)} ({((entry.value / (totalExpenses || 1)) * 100).toFixed(0)}%)
                    </span>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      </div>

      {/* Long-Term Cumulative Net Savings Trend */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl p-5 border border-slate-100 dark:border-slate-800 shadow-sm flex flex-col h-[320px]" id="cumulative-chart-card">
        <h4 className="text-base font-semibold text-slate-800 dark:text-slate-200 font-display mb-4 flex items-center gap-2">
          <TrendingUp className="w-4 h-4 text-blue-600" />
          {t.liquidityTrend}
        </h4>
        <div className="flex-1 min-h-0">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart syncId="monthlyCharts" 
              data={monthlyData} 
              margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
              onClick={(state: any) => {
                if (state && onNavigateToMonth) {
                  if (state.activePayload && state.activePayload.length > 0) {
                    onNavigateToMonth(state.activePayload[0].payload.orderStr);
                  } else if (state.orderStr) {
                    onNavigateToMonth(state.orderStr);
                  }
                }
              }}
              className={onNavigateToMonth ? "cursor-pointer" : ""}
            >
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
              <XAxis dataKey="month" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
              <YAxis stroke="#94a3b8" fontSize={11} tickLine={false} axisLine={false} />
              <Tooltip
                contentStyle={{ backgroundColor: "#1e293b", borderRadius: "12px", border: "none", color: "#fff" }}
                itemStyle={{ fontSize: "12px" }}
                labelStyle={{ fontWeight: "bold", marginBottom: "4px" }}
              />
              <Legend iconType="circle" wrapperStyle={{ fontSize: "12px" }} />
              <Line
                type="monotone"
                dataKey={t.balance}
                stroke="#2563eb"
                strokeWidth={3}
                dot={{ r: 4, strokeWidth: 1 }}
                activeDot={{ r: 6, onClick: (data: any) => {
                  if (onNavigateToMonth && data && data.payload && data.payload.orderStr) {
                    onNavigateToMonth(data.payload.orderStr);
                  }
                }}}
              />
              {isMultiYear && (
                <Brush 
                  dataKey="month" 
                  height={16} 
                  stroke="#cbd5e1" 
                  fill="transparent"
                  startIndex={Math.max(0, monthlyData.length - 12)}
                  tickFormatter={() => ''} 
                />
              )}
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
