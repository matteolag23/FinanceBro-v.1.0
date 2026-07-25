const fs = require('fs');
let content = fs.readFileSync('src/App.tsx', 'utf-8');

content = content.replace(
  'const setSavingsGoals = (val: any[] | ((prev: any[]) => any[])) => {',
  'const setCategories = (val: {income: string[], expense: string[]} | ((prev: {income: string[], expense: string[]}) => {income: string[], expense: string[]})) => {\n    const newVal = typeof val === "function" ? val(categories) : val;\n    setCategoriesState(newVal);\n    if (user) {\n      const docRef = doc(db, "users", user.uid);\n      setDoc(docRef, { categories: newVal }, { merge: true });\n    }\n  };\n\n  const setSavingsGoals = (val: any[] | ((prev: any[]) => any[])) => {'
);

fs.writeFileSync('src/App.tsx', content);
