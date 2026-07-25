import fs from 'fs';
import path from 'path';

const componentsDir = 'src/components';
const files = fs.readdirSync(componentsDir).filter(f => f.endsWith('.tsx'));

for (const file of files) {
  let content = fs.readFileSync(path.join(componentsDir, file), 'utf-8');
  
  // Basic replacements
  content = content.replaceAll('bg-white', 'bg-white dark:bg-slate-900');
  content = content.replaceAll('bg-slate-50', 'bg-slate-50 dark:bg-slate-950/50');
  content = content.replaceAll('bg-slate-100', 'bg-slate-100 dark:bg-slate-800');
  
  content = content.replaceAll('border-slate-100', 'border-slate-100 dark:border-slate-800');
  content = content.replaceAll('border-slate-200', 'border-slate-200 dark:border-slate-700');
  content = content.replaceAll('border-slate-200/60', 'border-slate-200/60 dark:border-slate-700/60');
  
  content = content.replaceAll('text-slate-800', 'text-slate-800 dark:text-slate-200');
  content = content.replaceAll('text-slate-900', 'text-slate-900 dark:text-white');
  content = content.replaceAll('text-slate-700', 'text-slate-700 dark:text-slate-300');
  content = content.replaceAll('text-slate-600', 'text-slate-600 dark:text-slate-400');
  content = content.replaceAll('text-slate-500', 'text-slate-500 dark:text-slate-500');
  
  // Avoid double replacements if any
  content = content.replaceAll('dark:bg-slate-900 dark:bg-slate-900', 'dark:bg-slate-900');
  content = content.replaceAll('dark:text-white dark:text-white', 'dark:text-white');
  
  fs.writeFileSync(path.join(componentsDir, file), content);
}
