const fs = require('fs');

let content = fs.readFileSync('src/components/TransactionsView.tsx', 'utf-8');

// Add sort state
content = content.replace(
  'const [typeFilter, setTypeFilter] = useState<"all" | "income" | "expense">("all");',
  'const [typeFilter, setTypeFilter] = useState<"all" | "income" | "expense">("all");\n  const [sortBy, setSortBy] = useState<"newest" | "oldest" | "highest" | "lowest">("newest");'
);

// Update filtering & sorting logic
const oldSortLogic = `.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());`;
const newSortLogic = `.sort((a, b) => {
      if (sortBy === "newest") return new Date(b.date).getTime() - new Date(a.date).getTime();
      if (sortBy === "oldest") return new Date(a.date).getTime() - new Date(b.date).getTime();
      if (sortBy === "highest") return Math.abs(b.amount) - Math.abs(a.amount);
      if (sortBy === "lowest") return Math.abs(a.amount) - Math.abs(b.amount);
      return 0;
    });`;

content = content.replace(oldSortLogic, newSortLogic);

// Replace filter category UI with new layout
const oldFilters = `{/* Filter Category */}
          <select
            value={selectedCategory}
            onChange={(e) => {
              if (onSelectCategory) {
                onSelectCategory(e.target.value);
              }
            }}
            className="px-3 py-2 rounded-xl text-xs font-medium bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="all">{t.allCategories}</option>
            {allUniqueCategories.map((c) => (
              <option key={c} value={c}>{getCategoryName(c, lang)}</option>
            ))}
          </select>`;

const newFilters = `{/* Category Filter */}
          <select
            value={selectedCategory}
            onChange={(e) => {
              if (onSelectCategory) {
                onSelectCategory(e.target.value);
              }
            }}
            className="px-3 py-2 rounded-xl text-xs font-medium bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="all">{t.allCategories}</option>
            {allUniqueCategories.map((c) => (
              <option key={c} value={c}>{getCategoryName(c, lang)}</option>
            ))}
          </select>
          
          {/* Sort Filter */}
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as any)}
            className="px-3 py-2 rounded-xl text-xs font-medium bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="newest">{t.sortNewest}</option>
            <option value="oldest">{t.sortOldest}</option>
            <option value="highest">{t.sortHighest}</option>
            <option value="lowest">{t.sortLowest}</option>
          </select>`;

content = content.replace(oldFilters, newFilters);

fs.writeFileSync('src/components/TransactionsView.tsx', content);
