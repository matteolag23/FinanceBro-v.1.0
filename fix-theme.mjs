import fs from 'fs';
let app = fs.readFileSync('src/App.tsx', 'utf-8');

app = app.replace(
  /\/\/ Theme Effect[\s\S]*?\}, \[theme\]\);/,
  `// Theme Effect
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
  }, [theme]);`
);
fs.writeFileSync('src/App.tsx', app);
