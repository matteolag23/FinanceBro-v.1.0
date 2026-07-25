import React, { useState, useEffect, useMemo } from "react";
import { Settings, RotateCcw, RotateCw } from "lucide-react";

import { db } from "./firebase";
import { doc, setDoc, onSnapshot, getDoc } from "firebase/firestore";
import {
  TrendingUp,
  LayoutDashboard,
  Receipt,
  Sparkles,
  FileSpreadsheet,
  Globe,
  Wallet,
  Menu,
  X,
  Brain,
  Target,
  Trash2,
  Bell,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import {
  Transaction,
  SavingsRecommendation,
  Language,
  TRANSLATIONS,
  Budget,
} from "./types";
import { INITIAL_TRANSACTIONS, INITIAL_RECOMMENDATIONS } from "./initialData";
import LoginView, { CustomUser } from "./components/LoginView";
import { Logo } from "./components/Logo";
import SettingsView from "./components/SettingsView";
import DashboardView from "./components/DashboardView";
import TransactionsView from "./components/TransactionsView";
import RecommendationsView from "./components/RecommendationsView";
import ImportSpreadsheetView from "./components/ImportSpreadsheetView";
import PredictionsView from "./components/PredictionsView";
import SavingsGoalsView from "./components/SavingsGoalsView";

export default function App() {
  // Core Local Storage Persisted State
  const [lang, setLangState] = useState<Language>("it");

  const [transactions, setTransactionsState] = useState<Transaction[]>([]);

  const [recommendations, setRecommendationsState] = useState<SavingsRecommendation[]>([]);

  const [budgets, setBudgetsState] = useState<Budget[]>([]);

  const [savingsGoals, setSavingsGoalsState] = useState<any[]>([]);
  const [categories, setCategoriesState] = useState<{income: string[], expense: string[]}>({
    income: ["Paghetta", "Extra", "Vinted / Lavoro"],
    expense: [
      "Fondo accantonamento spese future", "Cibo / uscite con amici", "Trasporti / Parcheggio",
      "Varie", "Strumenti Musicali", "Regali / Trasferimenti", "Cartoleria",
      "Tecnologia", "Benzina / Macchina", "Macchinette", "Viaggi",
      "Spese mediche e farmaci", "Vestiti / Scarpe", "Ripetizioni",
      "Spesa / alimenti", "Tennis / racchetta", "Spese future"
    ]
  });

  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState<CustomUser | null>(() => {
    const saved = localStorage.getItem("bilancio_custom_user");
    return saved ? JSON.parse(saved) : null;
  });
  
  
  useEffect(() => {
    if (user) {
      localStorage.setItem("bilancio_custom_user", JSON.stringify(user));
      setIsLoggedIn(true);
    } else {
      localStorage.removeItem("bilancio_custom_user");
      setIsLoggedIn(false);
    }
  }, [user]);
  const [theme, setThemeState] = useState<"light" | "dark" | "system">("system");
  
  const [dataLoaded, setDataLoaded] = useState(false);

  useEffect(() => {
    if (!user) {
      setDataLoaded(false);
      return;
    }
    const docRef = doc(db, "users", user.uid);
    let isInitialLoad = true;
    
    const unsubscribe = onSnapshot(docRef, (docSnap) => {
      if (docSnap.exists()) {
        const d = docSnap.data();
        if (isInitialLoad || !docSnap.metadata.hasPendingWrites) {
          if (d.lang) setLangState(d.lang);
          if (d.transactions) setTransactionsState(d.transactions);
          if (d.recommendations) setRecommendationsState(d.recommendations);
          if (d.budgets) setBudgetsState(d.budgets);
          if (d.savingsGoals) setSavingsGoalsState(d.savingsGoals);
          if (d.categories) setCategoriesState(d.categories);
          if (d.theme) setThemeState(d.theme);
        }
      } else {
        if (isInitialLoad) {
           setDoc(docRef, {
             lang: "it",
             transactions: [],
             recommendations: [],
             budgets: [
               { category: "Cibo / uscite con amici", limit: 200 },
               { category: "Benzina / Macchina", limit: 150 },
               { category: "Varie", limit: 50 },
               { category: "Rettifica", limit: 100 }
             ],
             savingsGoals: [],
             theme: "system"
          });
        }
      }
      isInitialLoad = false;
      setDataLoaded(true);
    });

    return () => unsubscribe();
  }, [user]);

  const updateData = (newData: any) => {
    if (!user) return;
    const docRef = doc(db, "users", user.uid);
    setDoc(docRef, newData, { merge: true });
  };

  const setLang = (newLang: Language) => {
    setLangState(newLang);
    updateData({ lang: newLang });
  };

  const setTransactions = (val: Transaction[] | ((prev: Transaction[]) => Transaction[])) => {
    setTransactionsState((prev) => {
      const next = typeof val === 'function' ? val(prev) : val;
      updateData({ transactions: next });
      return next;
    });
  };

  const setRecommendations = (val: SavingsRecommendation[] | ((prev: SavingsRecommendation[]) => SavingsRecommendation[])) => {
    setRecommendationsState((prev) => {
      const next = typeof val === 'function' ? val(prev) : val;
      updateData({ recommendations: next });
      return next;
    });
  };

  const setBudgets = (val: Budget[] | ((prev: Budget[]) => Budget[])) => {
    setBudgetsState((prev) => {
      const next = typeof val === 'function' ? val(prev) : val;
      updateData({ budgets: next });
      return next;
    });
  };

  const setCategories = (val: {income: string[], expense: string[]} | ((prev: {income: string[], expense: string[]}) => {income: string[], expense: string[]})) => {
    const newVal = typeof val === "function" ? val(categories) : val;
    setCategoriesState(newVal);
    if (user) {
      const docRef = doc(db, "users", user.uid);
      setDoc(docRef, { categories: newVal }, { merge: true });
    }
  };

  const setSavingsGoals = (val: any[] | ((prev: any[]) => any[])) => {
    setSavingsGoalsState((prev) => {
      const next = typeof val === 'function' ? val(prev) : val;
      updateData({ savingsGoals: next });
      return next;
    });
  };

  const setTheme = (newTheme: "light" | "dark" | "system") => {
    setThemeState(newTheme);
    updateData({ theme: newTheme });
  };

  const [selectedYear, setSelectedYear] = useState<number | "all">("all");
  const [selectedMonth, setSelectedMonth] = useState<string | "all">("all");
  const [selectedCategory, setSelectedCategory] = useState<string | "all">("all");
  const [activeTab, setActiveTab] = useState<"dashboard" | "transactions" | "recommendations" | "import" | "predictions" | "goals" | "settings">("dashboard");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);

  // Theme Effect
  useEffect(() => {
    const root = window.document.documentElement;
    const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
    
    const applyTheme = () => {
      root.classList.remove("light", "dark");
      if (theme === "system") {
        root.classList.add(mediaQuery.matches ? "dark" : "light");
      } else {
        root.classList.add(theme);
      }
    };
    
    applyTheme();
    
    const listener = () => {
      if (theme === "system") applyTheme();
    };
    
    mediaQuery.addEventListener("change", listener);
    return () => mediaQuery.removeEventListener("change", listener);
  }, [theme]);

  const t = TRANSLATIONS[lang];

  const availableYears = useMemo(() => {
    if (transactions.length === 0) return [new Date().getFullYear()];
    const years = transactions.map((t) => {
      const yr = new Date(t.date).getFullYear();
      return isNaN(yr) ? new Date().getFullYear() : yr;
    });
    const uniqueYears = Array.from(new Set(years)).sort((a, b) => (b as number) - (a as number));
    return uniqueYears.length > 0 ? uniqueYears : [new Date().getFullYear()];
  }, [transactions]);

  useEffect(() => {
    if (transactions.length > 0 && selectedYear !== "all") {
      const maxYear = Math.max(...availableYears);
      if (!isNaN(maxYear) && !availableYears.includes(selectedYear as number)) {
        setSelectedYear(maxYear);
      }
    }
  }, [transactions, selectedYear, availableYears]);

  const filteredTransactions = useMemo(() => {
    if (selectedYear === "all") return transactions;
    return transactions.filter((tx) => {
      const yr = new Date(tx.date).getFullYear();
      return yr === selectedYear;
    });
  }, [transactions, selectedYear]);

  // Action handlers
  const handleAddTransaction = (newTx: Omit<Transaction, "id">) => {
    const createdTx: Transaction = {
      ...newTx,
      id: `tx-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
    };
    setTransactions((prev) => [createdTx, ...prev]);
  };

  const handleUpdateTransaction = (id: string, updatedFields: Partial<Transaction>) => {
    setTransactions((prev) =>
      prev.map((tx) => (tx.id === id ? { ...tx, ...updatedFields } : tx))
    );
  };

  const handleDeleteTransaction = (id: string) => {
    setTransactions((prev) => prev.filter((tx) => tx.id !== id));
  };

  const handleImportCompleted = (importedTx: Transaction[]) => {
    // Append imported transactions and make sure there are no absolute duplicate ids
    setTransactions((prev) => [...importedTx, ...prev]);
    // Switch to dashboard so they can immediately see the new beautiful visualization!
    setActiveTab("dashboard");
  };

  const handleUpdateRecommendations = (newRecs: SavingsRecommendation[]) => {
    setRecommendations(newRecs);
  };

  const handleUpdateBudget = (category: string, newLimit: number) => {
    setBudgets((prev) => {
      const exists = prev.some((b) => b.category === category);
      if (exists) {
        return prev.map((b) => (b.category === category ? { ...b, limit: newLimit } : b));
      } else {
        return [...prev, { category, limit: newLimit }];
      }
    });
  };

  const handleUpdateGoals = (newGoals: any[]) => {
    setSavingsGoals(newGoals);
  };

  const handleResetAllData = () => {
      setTransactions([]);
      setSavingsGoals([]);
      setRecommendations([]);
  };

  
  
  if (!isLoggedIn) {
    return <LoginView lang={lang} onLogin={(u) => setUser(u)} />;
  }

  if (!dataLoaded) {
    return <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-slate-950 text-slate-500 dark:text-slate-400">Loading your data...</div>;
  }

  return (
    <>
      {/* Landscape blocker for mobile */}
    <div className="hidden landscape:flex md:!hidden fixed inset-0 z-[1000] bg-slate-950 flex-col items-center justify-center p-6 text-white text-center">
      <RotateCcw className="w-16 h-16 mb-6 text-blue-500 animate-pulse" />
      <h2 className="text-2xl font-bold mb-3">Ruota il dispositivo</h2>
      <p className="text-slate-400 text-base max-w-xs">Per un'esperienza ottimale su cellulare, utilizza l'app in modalità verticale.</p>
    </div>

    {/* Portrait blocker for tablets */}
    <div className="hidden portrait:md:flex portrait:xl:hidden fixed inset-0 z-[1000] bg-slate-950 flex-col items-center justify-center p-6 text-white text-center">
      <RotateCw className="w-16 h-16 mb-6 text-blue-500 animate-pulse" />
      <h2 className="text-2xl font-bold mb-3">Ruota il tablet</h2>
      <p className="text-slate-400 text-base max-w-xs">Per un'esperienza ottimale, utilizza l'app in modalità orizzontale.</p>
    </div>
    
    <div className="h-[100dvh] bg-[#F8FAFC] dark:bg-slate-950 flex font-sans antialiased text-slate-800 dark:text-slate-200 overflow-hidden" id="app-root">
      {/* Desktop Sidebar (hidden on mobile) */}
      <aside className={`hidden md:flex ${isSidebarCollapsed ? "w-20" : "w-64"} transition-all duration-300 ease-in-out bg-[#0F172A] dark:bg-slate-950 text-white flex-col shrink-0 border-r border-slate-800 relative z-30`} id="desktop-sidebar">
        
        {/* Toggle Collapse Button */}
        <button 
          onClick={() => setIsSidebarCollapsed(!isSidebarCollapsed)} 
          className="absolute -right-3.5 top-8 bg-slate-800 text-slate-300 hover:text-white p-1 rounded-full border border-slate-700 shadow-md z-40 transition-colors"
          title={isSidebarCollapsed ? "Espandi Menu" : "Riduci Menu"}
        >
          {isSidebarCollapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
        </button>

        {/* Brand/Logo */}
        <div className={`p-6 flex items-center ${isSidebarCollapsed ? "justify-center px-4" : "gap-3"} border-b border-slate-800/50 min-h-[85px]`}>
          <div className="dark">
             <Logo className={`${isSidebarCollapsed ? "w-8 h-8" : "w-9 h-9"} transition-all duration-300`} withText={!isSidebarCollapsed} lang={lang} />
          </div>
        </div>
        
        {/* Navigation */}
        <nav className="flex-1 px-3 py-6 space-y-2 overflow-y-auto overflow-x-hidden" id="desktop-nav">
          <button
            onClick={() => setActiveTab("dashboard")}
            className={`w-full flex items-center ${isSidebarCollapsed ? "justify-center px-0" : "gap-3 px-4"} py-3 rounded-xl text-sm font-semibold transition-all ${
              activeTab === "dashboard"
                ? "bg-blue-600 text-white shadow-lg shadow-blue-600/10"
                : "text-slate-400 hover:text-white hover:bg-slate-800/60"
            }`}
            title={isSidebarCollapsed ? t.dashboard : undefined}
          >
            <LayoutDashboard className={`w-5 h-5 shrink-0 ${activeTab === "dashboard" ? "opacity-100" : "opacity-80"}`} />
            {!isSidebarCollapsed && <span className="truncate">{t.dashboard}</span>}
          </button>

          <button
            onClick={() => {
              setSelectedMonth("all"); setSelectedCategory("all");
              setActiveTab("transactions");
            }}
            className={`w-full flex items-center ${isSidebarCollapsed ? "justify-center px-0" : "gap-3 px-4"} py-3 rounded-xl text-sm font-semibold transition-all ${
              activeTab === "transactions"
                ? "bg-blue-600 text-white shadow-lg shadow-blue-600/10"
                : "text-slate-400 hover:text-white hover:bg-slate-800/60"
            }`}
            title={isSidebarCollapsed ? t.transactions : undefined}
          >
            <Receipt className={`w-5 h-5 shrink-0 ${activeTab === "transactions" ? "opacity-100" : "opacity-80"}`} />
            {!isSidebarCollapsed && <span className="truncate">{t.transactions}</span>}
          </button>

          <button
            onClick={() => setActiveTab("recommendations")}
            className={`w-full flex items-center ${isSidebarCollapsed ? "justify-center px-0" : "gap-3 px-4"} py-3 rounded-xl text-sm font-semibold transition-all ${
              activeTab === "recommendations"
                ? "bg-blue-600 text-white shadow-lg shadow-blue-600/10"
                : "text-slate-400 hover:text-white hover:bg-slate-800/60"
            }`}
            title={isSidebarCollapsed ? t.recommendations : undefined}
          >
            <Sparkles className={`w-5 h-5 shrink-0 ${activeTab === "recommendations" ? "opacity-100" : "opacity-80"}`} />
            {!isSidebarCollapsed && <span className="truncate">{t.recommendations}</span>}
          </button>

          <button
            onClick={() => setActiveTab("predictions")}
            className={`w-full flex items-center ${isSidebarCollapsed ? "justify-center px-0" : "gap-3 px-4"} py-3 rounded-xl text-sm font-semibold transition-all ${
              activeTab === "predictions"
                ? "bg-blue-600 text-white shadow-lg shadow-blue-600/10"
                : "text-slate-400 hover:text-white hover:bg-slate-800/60"
            }`}
            title={isSidebarCollapsed ? t.mlPredictions : undefined}
          >
            <Brain className={`w-5 h-5 shrink-0 ${activeTab === "predictions" ? "opacity-100" : "opacity-80"}`} />
            {!isSidebarCollapsed && <span className="truncate">{t.mlPredictions}</span>}
          </button>

          <button
            onClick={() => setActiveTab("goals")}
            className={`w-full flex items-center ${isSidebarCollapsed ? "justify-center px-0" : "gap-3 px-4"} py-3 rounded-xl text-sm font-semibold transition-all ${
              activeTab === "goals"
                ? "bg-blue-600 text-white shadow-lg shadow-blue-600/10"
                : "text-slate-400 hover:text-white hover:bg-slate-800/60"
            }`}
            title={isSidebarCollapsed ? t.savingsGoals : undefined}
          >
            <Target className={`w-5 h-5 shrink-0 ${activeTab === "goals" ? "opacity-100" : "opacity-80"}`} />
            {!isSidebarCollapsed && <span className="truncate">{t.savingsGoals}</span>}
          </button>

          <button
            onClick={() => setActiveTab("import")}
            className={`w-full flex items-center ${isSidebarCollapsed ? "justify-center px-0" : "gap-3 px-4"} py-3 rounded-xl text-sm font-semibold transition-all ${
              activeTab === "import"
                ? "bg-blue-600 text-white shadow-lg shadow-blue-600/10"
                : "text-slate-400 hover:text-white hover:bg-slate-800/60"
            }`}
            title={isSidebarCollapsed ? t.importSpreadsheet : undefined}
          >
            <FileSpreadsheet className={`w-5 h-5 shrink-0 ${activeTab === "import" ? "opacity-100" : "opacity-80"}`} />
            {!isSidebarCollapsed && <span className="truncate">{t.importSpreadsheet}</span>}
          </button>
        </nav>
      </aside>

      {/* Main Canvas Area */}
      <div className="flex-1 flex flex-col h-full overflow-hidden relative">
        {/* Mobile Navbar / Header */}
        <header className="md:hidden h-16 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between px-4 sticky top-0 z-40" id="mobile-header">
          <div className="flex items-center gap-2 cursor-pointer hover:opacity-80 transition-opacity" onClick={() => setActiveTab("dashboard")}>
            <Logo className="w-8 h-8" withText lang={lang} />
          </div>

          <div className="flex items-center gap-3">
            <select
              value={selectedYear}
              onChange={(e) => setSelectedYear(e.target.value === "all" ? "all" : parseInt(e.target.value, 10))}
              className="bg-transparent text-slate-600 dark:text-slate-300 text-sm font-semibold outline-none cursor-pointer appearance-none text-right pr-4"
              style={{ background: 'url("data:image/svg+xml;charset=US-ASCII,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22292.4%22%20height%3D%22292.4%22%3E%3Cpath%20fill%3D%22%2394a3b8%22%20d%3D%22M287%2069.4a17.6%2017.6%200%200%200-13-5.4H18.4c-5%200-9.3%201.8-12.9%205.4A17.6%2017.6%200%200%200%200%2082.2c0%205%201.8%209.3%205.4%2012.9l128%20127.9c3.6%203.6%207.8%205.4%2012.8%205.4s9.2-1.8%2012.8-5.4L287%2095c3.5-3.5%205.4-7.8%205.4-12.8%200-5-1.9-9.2-5.5-12.8z%22%2F%3E%3C%2Fsvg%3E") no-repeat right 0.15rem top 55%', backgroundSize: '0.65rem auto' }}
            >
              <option value="all">{t.allYears}</option>
              {availableYears.map((yr) => (
                <option key={yr} value={yr}>
                  {yr}
                </option>
              ))}
            </select>
            
            <div className="w-8 h-8 rounded-full bg-blue-50 dark:bg-blue-900 border border-blue-200 dark:border-blue-800 flex items-center justify-center text-xs font-bold text-blue-700 dark:text-blue-300 uppercase cursor-pointer hover:opacity-80 shrink-0" onClick={() => setIsSettingsOpen(true)}>
              {user?.email?.charAt(0).toUpperCase() || "U"}
            </div>
          </div>
        </header>

        {/* Desktop Header */}
        <header className="hidden md:flex h-16 bg-white dark:bg-slate-900 border-b border-slate-200/80 dark:border-slate-800 items-center justify-between px-8 shrink-0" id="desktop-header">
          <div className="flex items-center gap-4">
            <h2 className="text-lg font-semibold text-slate-800 dark:text-slate-200 font-display">
              {`${t.welcomeBack}, ${user?.displayName || user?.email?.split("@")[0] || "User"}`}
            </h2>
            
          <div className="flex flex-wrap gap-1.5 bg-slate-100 dark:bg-slate-800 p-1 rounded-xl border border-slate-200/60 dark:border-slate-700 mx-4">
            <button
              onClick={() => setSelectedYear("all")}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                selectedYear === "all"
                  ? "bg-white dark:bg-slate-900 text-blue-600 dark:text-blue-400 shadow-sm"
                  : "text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700"
              }`}
            >
              {t.allYears}
            </button>
            {availableYears.map((yr) => (
              <button
                key={yr}
                onClick={() => setSelectedYear(yr)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                  selectedYear === yr
                    ? "bg-white dark:bg-slate-900 text-blue-600 dark:text-blue-400 shadow-sm"
                    : "text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700"
                }`}
              >
                {yr}
              </button>
            ))}
          </div>

          </div>
          <div className="flex items-center gap-5">
            
            
            <div className="flex items-center gap-2.5 cursor-pointer hover:opacity-80 transition-opacity" onClick={() => setIsSettingsOpen(true)}>
              <div className="w-8 h-8 rounded-full bg-blue-50 dark:bg-blue-900 border border-blue-200 dark:border-blue-800 flex items-center justify-center text-xs font-bold text-blue-700 dark:text-blue-300 uppercase font-display">{user?.displayName?.charAt(0).toUpperCase() || user?.email?.charAt(0).toUpperCase() || "U"}</div>
              <div className="flex flex-col text-left">
                <span className="text-xs font-bold text-slate-700 dark:text-slate-200 leading-none">{user?.displayName || user?.email?.split("@")[0] || "User"}</span>
                <span className="text-[10px] text-slate-400 font-semibold mt-0.5">{user?.email}</span>
              </div>
            </div>
          </div>
        </header>


        {/* Mobile Bottom Navigation */}
        <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 flex items-center justify-around z-40 pb-safe" style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}>
          <button 
            onClick={() => setActiveTab('dashboard')} 
            className={`flex flex-col items-center justify-center pt-3 pb-2 w-full ${activeTab === 'dashboard' ? 'text-blue-600 dark:text-blue-400' : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'}`}
          >
            <LayoutDashboard className={`w-5 h-5 mb-1 ${activeTab === 'dashboard' ? 'opacity-100' : 'opacity-70'}`} />
            <span className="text-[10px] font-bold">{t.dash}</span>
          </button>
          <button 
            onClick={() => {
              setSelectedMonth("all"); setSelectedCategory("all");
              setActiveTab('transactions');
            }} 
            className={`flex flex-col items-center justify-center pt-3 pb-2 w-full ${activeTab === 'transactions' ? 'text-blue-600 dark:text-blue-400' : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'}`}
          >
            <Receipt className={`w-5 h-5 mb-1 ${activeTab === 'transactions' ? 'opacity-100' : 'opacity-70'}`} />
            <span className="text-[10px] font-bold">{t.log}</span>
          </button>
          <button 
            onClick={() => setActiveTab('predictions')} 
            className={`flex flex-col items-center justify-center pt-3 pb-2 w-full ${activeTab === 'predictions' ? 'text-blue-600 dark:text-blue-400' : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'}`}
          >
            <Brain className={`w-5 h-5 mb-1 ${activeTab === 'predictions' ? 'opacity-100' : 'opacity-70'}`} />
            <span className="text-[10px] font-bold">AI</span>
          </button>
          <button 
            onClick={() => setActiveTab('goals')} 
            className={`flex flex-col items-center justify-center pt-3 pb-2 w-full ${activeTab === 'goals' ? 'text-blue-600 dark:text-blue-400' : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'}`}
          >
            <Target className={`w-5 h-5 mb-1 ${activeTab === 'goals' ? 'opacity-100' : 'opacity-70'}`} />
            <span className="text-[10px] font-bold">{t.goal}</span>
          </button>
          <button 
            onClick={() => setMobileMenuOpen(true)} 
            className={`flex flex-col items-center justify-center pt-3 pb-2 w-full ${['settings', 'recommendations'].includes(activeTab) ? 'text-blue-600 dark:text-blue-400' : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'}`}
          >
            <Menu className={`w-5 h-5 mb-1 ${['settings', 'recommendations'].includes(activeTab) ? 'opacity-100' : 'opacity-70'}`} />
            <span className="text-[10px] font-bold">More</span>
          </button>
        </nav>

        {/* Mobile Navigation Drawer Overlay */}
        {mobileMenuOpen && (
          <div className="md:hidden fixed inset-0 z-50 flex">
            {/* Backdrop */}
            <div 
              className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs transition-opacity" 
              onClick={() => setMobileMenuOpen(false)}
            />

            {/* Slide-out Sidebar Content */}
            <aside className="relative flex flex-col w-64 max-w-xs bg-[#0F172A] text-white h-full shadow-xl animate-scale-up">
              <div className="p-6 flex items-center justify-between border-b border-slate-800/50">
                <div className="dark"><Logo className="w-8 h-8" withText lang={lang} /></div>
                <button 
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800/80 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <nav className="flex-1 px-4 py-6 space-y-1.5" id="mobile-nav-links">
                <button
                  onClick={() => {
                    setActiveTab("dashboard");
                    setMobileMenuOpen(false);
                  }}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all ${
                    activeTab === "dashboard" ? "bg-blue-600 text-white" : "text-slate-400 hover:text-white hover:bg-slate-800/60"
                  }`}
                >
                  <LayoutDashboard className="w-4.5 h-4.5 opacity-80" />
                  {t.dashboard}
                </button>

                <button
                  onClick={() => {
                    setSelectedMonth("all"); setSelectedCategory("all");
                    setActiveTab("transactions");
                    setMobileMenuOpen(false);
                  }}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all ${
                    activeTab === "transactions" ? "bg-blue-600 text-white" : "text-slate-400 hover:text-white hover:bg-slate-800/60"
                  }`}
                >
                  <Receipt className="w-4.5 h-4.5 opacity-80" />
                  {t.transactions}
                </button>

                <button
                  onClick={() => {
                    setActiveTab("recommendations");
                    setMobileMenuOpen(false);
                  }}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all ${
                    activeTab === "recommendations" ? "bg-blue-600 text-white" : "text-slate-400 hover:text-white hover:bg-slate-800/60"
                  }`}
                >
                  <Sparkles className="w-4.5 h-4.5 opacity-80" />
                  {t.recommendations}
                </button>

                <button
                  onClick={() => {
                    setActiveTab("predictions");
                    setMobileMenuOpen(false);
                  }}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all ${
                    activeTab === "predictions" ? "bg-blue-600 text-white" : "text-slate-400 hover:text-white hover:bg-slate-800/60"
                  }`}
                >
                  <Brain className="w-4.5 h-4.5 opacity-80" />
                  {t.mlPredictions}
                </button>

                <button
                  onClick={() => {
                    setActiveTab("goals");
                    setMobileMenuOpen(false);
                  }}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all ${
                    activeTab === "goals" ? "bg-blue-600 text-white" : "text-slate-400 hover:text-white hover:bg-slate-800/60"
                  }`}
                >
                  <Target className="w-4.5 h-4.5 opacity-80" />
                  {t.savingsGoals}
                </button>

                <button
                  onClick={() => {
                    setActiveTab("import");
                    setMobileMenuOpen(false);
                  }}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all ${
                    activeTab === "import" ? "bg-blue-600 text-white" : "text-slate-400 hover:text-white hover:bg-slate-800/60"
                  }`}
                >
                  <FileSpreadsheet className="w-4.5 h-4.5 opacity-80" />
                  {t.importSpreadsheet}
                </button>

                

              </nav>

              
            </aside>
          </div>
        )}

        {/* Scrollable Workspace Container */}
        <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8 pb-20 md:pb-8" id="app-main">
          <div className="max-w-[1400px] mx-auto space-y-6">
            {activeTab === "dashboard" && (
              <DashboardView 
                transactions={filteredTransactions} 
                lang={lang} 
                onNavigateToMonth={(monthStr) => {
                  console.log("Navigating to month:", monthStr);
                  setSelectedMonth(monthStr);
                  setActiveTab("transactions");
                }}
                onNavigateToCategory={(category) => {
                  console.log("Navigating to category:", category);
                  setSelectedCategory(category);
                  setActiveTab("transactions");
                }}
              />
            )}

            {activeTab === "transactions" && (
              <TransactionsView
                categories={categories}
                onUpdateCategories={setCategories}
                transactions={filteredTransactions}
                lang={lang}
                selectedMonth={selectedMonth}
                selectedCategory={selectedCategory}
                onClearMonth={() => setSelectedMonth("all")}
                onSelectMonth={setSelectedMonth}
                onClearCategory={() => setSelectedCategory("all")}
                onSelectCategory={setSelectedCategory}
                onAddTransaction={handleAddTransaction}
                onUpdateTransaction={handleUpdateTransaction}
                onDeleteTransaction={handleDeleteTransaction}
              />
            )}

            {activeTab === "recommendations" && (
              <RecommendationsView
                recommendations={recommendations}
                transactions={filteredTransactions}
                lang={lang}
                onUpdateRecommendations={handleUpdateRecommendations}
              />
            )}

            {activeTab === "import" && (
              <ImportSpreadsheetView
                lang={lang}
                onImportCompleted={handleImportCompleted}
              />
            )}

            {activeTab === "predictions" && (
              <PredictionsView
                transactions={filteredTransactions}
                budgets={budgets}
                lang={lang}
                onUpdateBudget={handleUpdateBudget}
              />
            )}

            {activeTab === "goals" && (
              <SavingsGoalsView
                categories={categories}
                transactions={filteredTransactions}
                goals={savingsGoals}
                lang={lang}
                onUpdateGoals={handleUpdateGoals}
              />
            )}
          </div>
          
          {/* Footer copyright */}
          <footer className="mt-8 py-5 text-center text-xs text-slate-400 dark:text-slate-500" id="app-footer">
            <p>© 2026 FinanceBro</p>
          </footer>
        </main>


      </div>

      {isSettingsOpen && (
        <SettingsView 
          lang={lang}
          setLang={setLang}
          theme={theme}
          setTheme={setTheme}
          onResetData={handleResetAllData}
          onUpdateUserName={(name) => {
            if (user) {
              const updated = { ...user, displayName: name };
              setUser(updated);
            }
          }}
          onLogout={() => {
            setUser(null);
            setIsSettingsOpen(false);
          }}
          user={user}
          onClose={() => setIsSettingsOpen(false)}
        />
      )}
    </div>
    </>
  );
}
