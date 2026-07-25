import fs from 'fs';

let app = fs.readFileSync('src/App.tsx', 'utf-8');

app = app.replace(
  'import { Settings } from "lucide-react";',
  'import { Settings } from "lucide-react";\nimport { onAuthStateChanged, User } from "firebase/auth";\nimport { auth } from "./firebase";'
);

app = app.replace(
  'const [isLoggedIn, setIsLoggedIn] = useState(false);',
  `const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [authLoading, setAuthLoading] = useState(true);
  
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setIsLoggedIn(!!currentUser);
      setAuthLoading(false);
    });
    return () => unsubscribe();
  }, []);`
);

app = app.replace(
  'if (!isLoggedIn) {\n    return <LoginView onLogin={() => setIsLoggedIn(true)} lang={lang} />;\n  }',
  `if (authLoading) {
    return <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-slate-950 text-slate-500">Loading...</div>;
  }
  
  if (!isLoggedIn) {
    return <LoginView lang={lang} />;
  }`
);

// We should also replace the profile name to use the authenticated user's email/name if available.
app = app.replace(
  '<span className="text-xs font-bold text-slate-700 dark:text-slate-300 leading-none">Matteo</span>\n                <span className="text-[10px] text-slate-400 font-semibold mt-0.5">matteolag23@gmail.com</span>',
  '<span className="text-xs font-bold text-slate-700 dark:text-slate-300 leading-none">{user?.displayName || "User"}</span>\n                <span className="text-[10px] text-slate-400 font-semibold mt-0.5">{user?.email}</span>'
);

// Profile Initials for desktop
app = app.replace(
  '<div className="w-8 h-8 rounded-full bg-blue-50 dark:bg-blue-900 border border-blue-200 dark:border-blue-800 flex items-center justify-center text-xs font-bold text-blue-700 dark:text-blue-300 uppercase font-display">\n                M\n              </div>',
  '<div className="w-8 h-8 rounded-full bg-blue-50 dark:bg-blue-900 border border-blue-200 dark:border-blue-800 flex items-center justify-center text-xs font-bold text-blue-700 dark:text-blue-300 uppercase font-display">\n                {user?.email?.charAt(0).toUpperCase() || "U"}\n              </div>'
);

// Profile Initials for mobile
app = app.replace(
  '<div className="w-8 h-8 rounded-full bg-blue-50 dark:bg-blue-900 border border-blue-200 dark:border-blue-800 flex items-center justify-center text-xs font-bold text-blue-700 dark:text-blue-300 uppercase cursor-pointer hover:opacity-80" onClick={() => setActiveTab("settings")}>\n              M\n            </div>',
  '<div className="w-8 h-8 rounded-full bg-blue-50 dark:bg-blue-900 border border-blue-200 dark:border-blue-800 flex items-center justify-center text-xs font-bold text-blue-700 dark:text-blue-300 uppercase cursor-pointer hover:opacity-80" onClick={() => setActiveTab("settings")}>\n              {user?.email?.charAt(0).toUpperCase() || "U"}\n            </div>'
);

fs.writeFileSync('src/App.tsx', app);
