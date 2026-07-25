import fs from 'fs';
let code = fs.readFileSync('src/App.tsx', 'utf-8');

// 1. Add imports
code = code.replace(
  'import DashboardView from "./components/DashboardView";',
  'import LoginView from "./components/LoginView";\nimport SettingsView from "./components/SettingsView";\nimport DashboardView from "./components/DashboardView";'
);
code = code.replace(
  'import {',
  'import { Settings, '
);

// 2. Add new states
code = code.replace(
  'const [activeTab, setActiveTab] = useState<"dashboard"',
  `const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [theme, setTheme] = useState<"light" | "dark" | "system">(() => {
    const saved = localStorage.getItem("bilancio_theme");
    return (saved === "light" || saved === "dark" || saved === "system") ? saved as any : "system";
  });
  const [selectedYear, setSelectedYear] = useState<number | "all">("all");
  const [activeTab, setActiveTab] = useState<"dashboard" | "transactions" | "recommendations" | "import" | "predictions" | "goals" | "settings"`
);

// 3. Add effects for theme
code = code.replace(
  '// Sync state with LocalStorage',
  `// Theme Effect
  useEffect(() => {
    localStorage.setItem("bilancio_theme", theme);
    const root = window.document.documentElement;
    root.classList.remove("light", "dark");
    if (theme === "system") {
      const systemTheme = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
      root.classList.add(systemTheme);
    } else {
      root.classList.add(theme);
    }
  }, [theme]);

  // Sync state with LocalStorage`
);

// 4. Add Year logic
code = code.replace(
  'const t = TRANSLATIONS[lang];',
  `const t = TRANSLATIONS[lang];

  const availableYears = React.useMemo(() => {
    if (transactions.length === 0) return [new Date().getFullYear()];
    const years = transactions.map((t) => {
      const yr = new Date(t.date).getFullYear();
      return isNaN(yr) ? new Date().getFullYear() : yr;
    });
    const uniqueYears = Array.from(new Set(years)).sort((a, b) => b - a);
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

  const filteredTransactions = React.useMemo(() => {
    if (selectedYear === "all") return transactions;
    return transactions.filter((tx) => {
      const yr = new Date(tx.date).getFullYear();
      return yr === selectedYear;
    });
  }, [transactions, selectedYear]);`
);
code = code.replace(/import { useState, useEffect } from "react";/, 'import React, { useState, useEffect } from "react";');


// 5. Replace FinanzaAI with Finance Bro
code = code.replaceAll('FinanzaAI', 'Finance Bro');
code = code.replaceAll('text-slate-800', 'text-slate-800 dark:text-slate-200');
code = code.replaceAll('bg-[#F8FAFC]', 'bg-[#F8FAFC] dark:bg-slate-950');

// 6. Sidebar classes
code = code.replace('className="hidden md:flex w-64 bg-[#0F172A] text-white flex-col shrink-0 border-r border-slate-800" id="desktop-sidebar"', 'className="hidden md:flex w-64 bg-[#0F172A] dark:bg-slate-950 text-white flex-col shrink-0 border-r border-slate-800" id="desktop-sidebar"');


// 7. Add early return for Login
code = code.replace(
  'return (\n    <div className="min-h-screen',
  `if (!isLoggedIn) {
    return <LoginView onLogin={() => setIsLoggedIn(true)} lang={lang} />;
  }

  return (\n    <div className="min-h-screen`
);

// 8. Replace `transactions={` with `transactions={filteredTransactions}` everywhere EXCEPT import logic
// But it's easier to just do it precisely for components:
code = code.replace(/<DashboardView transactions=\{transactions\}/, '<DashboardView transactions={filteredTransactions}');
code = code.replace(/<TransactionsView\n\s*transactions=\{transactions\}/, '<TransactionsView\n                transactions={filteredTransactions}');
code = code.replace(/<RecommendationsView\n\s*recommendations=\{recommendations\}\n\s*transactions=\{transactions\}/, '<RecommendationsView\n                recommendations={recommendations}\n                transactions={filteredTransactions}');
code = code.replace(/<PredictionsView\n\s*transactions=\{transactions\}/, '<PredictionsView\n                transactions={filteredTransactions}');
code = code.replace(/<SavingsGoalsView\n\s*transactions=\{transactions\}/, '<SavingsGoalsView\n                transactions={filteredTransactions}');


fs.writeFileSync('src/App.tsx', code);
