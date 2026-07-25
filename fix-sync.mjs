import fs from 'fs';

let app = fs.readFileSync('src/App.tsx', 'utf-8');

// 1. Remove localStorage initializers
app = app.replace(
  /const \[lang, setLang\] = useState<Language>\(\(\) => \{[\s\S]*?\}\);/,
  'const [lang, setLangState] = useState<Language>("it");'
);

app = app.replace(
  /const \[transactions, setTransactions\] = useState<Transaction\[\]>\(\(\) => \{[\s\S]*?\}\);/,
  'const [transactions, setTransactionsState] = useState<Transaction[]>([]);'
);

app = app.replace(
  /const \[recommendations, setRecommendations\] = useState<SavingsRecommendation\[\]>\(\(\) => \{[\s\S]*?\}\);/,
  'const [recommendations, setRecommendationsState] = useState<SavingsRecommendation[]>([]);'
);

app = app.replace(
  /const \[budgets, setBudgets\] = useState<Budget\[\]>\(\(\) => \{[\s\S]*?\}\);/,
  'const [budgets, setBudgetsState] = useState<Budget[]>([]);'
);

app = app.replace(
  /const \[savingsGoals, setSavingsGoals\] = useState<any\[\]>\(\(\) => \{[\s\S]*?\}\);/,
  'const [savingsGoals, setSavingsGoalsState] = useState<any[]>([]);'
);

app = app.replace(
  /const \[theme, setTheme\] = useState<"light" \| "dark" \| "system">\(\(\) => \{[\s\S]*?\}\);/,
  'const [theme, setThemeState] = useState<"light" | "dark" | "system">("system");'
);

// 2. Add firestore imports
app = app.replace(
  'import { auth } from "./firebase";',
  'import { auth, db } from "./firebase";\nimport { doc, setDoc, onSnapshot, getDoc } from "firebase/firestore";'
);

// 3. Remove localStorage effects
app = app.replace(
  /\/\/ Sync state with LocalStorage[\s\S]*?const t = TRANSLATIONS\[lang\];/,
  'const t = TRANSLATIONS[lang];'
);

// We need to also clean up the Theme Effect which uses localStorage
app = app.replace(
  'localStorage.setItem("bilancio_theme", theme);',
  ''
);

// 4. Inject the new synchronization logic inside the App component, right after authLoading
const syncLogic = `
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
          if (d.theme) setThemeState(d.theme);
        }
      } else {
        if (isInitialLoad) {
           setDoc(docRef, {
             lang: "it",
             transactions: INITIAL_TRANSACTIONS,
             recommendations: INITIAL_RECOMMENDATIONS,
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
`;

app = app.replace(
  'const [selectedYear, setSelectedYear] = useState<number | "all">("all");',
  syncLogic + '\n  const [selectedYear, setSelectedYear] = useState<number | "all">("all");'
);

// Fix handleResetAllData
app = app.replace(
  /localStorage\.removeItem\("bilancio_transactions"\);[\s\S]*?localStorage\.removeItem\("bilancio_predictions_cache"\);/,
  ''
);

// Loading state
app = app.replace(
  'if (!isLoggedIn) {\n    return <LoginView lang={lang} />;\n  }',
  'if (!isLoggedIn) {\n    return <LoginView lang={lang} />;\n  }\n\n  if (!dataLoaded) {\n    return <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-slate-950 text-slate-500">Loading your data...</div>;\n  }'
);

fs.writeFileSync('src/App.tsx', app);
