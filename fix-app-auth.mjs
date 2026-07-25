import fs from 'fs';
let app = fs.readFileSync('src/App.tsx', 'utf-8');

app = app.replace(
  'import { auth, db } from "./firebase";',
  'import { db } from "./firebase";'
);
app = app.replace(
  'import { onAuthStateChanged, User } from "firebase/auth";',
  ''
);

app = app.replace(
  'import LoginView from "./components/LoginView";',
  'import LoginView, { CustomUser } from "./components/LoginView";'
);

app = app.replace(
  'const [user, setUser] = useState<User | null>(null);',
  'const [user, setUser] = useState<CustomUser | null>(() => {\n    const saved = localStorage.getItem("bilancio_custom_user");\n    return saved ? JSON.parse(saved) : null;\n  });'
);

app = app.replace(
  'const [authLoading, setAuthLoading] = useState(true);',
  ''
);

app = app.replace(
  /useEffect\(\(\) => \{\s*const unsubscribe = onAuthStateChanged[\s\S]*?\}, \[\]\);/,
  `useEffect(() => {
    if (user) {
      localStorage.setItem("bilancio_custom_user", JSON.stringify(user));
      setIsLoggedIn(true);
    } else {
      localStorage.removeItem("bilancio_custom_user");
      setIsLoggedIn(false);
    }
  }, [user]);`
);

app = app.replace(
  /if \(authLoading\) \{[\s\S]*?\}/,
  ''
);

app = app.replace(
  /<LoginView lang=\{lang\} \/>/,
  '<LoginView lang={lang} onLogin={(u) => setUser(u)} />'
);

app = app.replace(
  /onLogout=\{.*?auth\.signOut\(\).*?\}/g,
  'onLogout={() => setUser(null)}'
);

fs.writeFileSync('src/App.tsx', app);
