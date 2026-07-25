import CameraCapture from "./CameraCapture";
import { useState, useEffect, useRef, FormEvent } from "react";
import {
  Search,
  Plus,
  Trash2,
  Edit2,
  TrendingUp,
  TrendingDown,
  Sparkles,
  Loader2,
  Calendar,
  DollarSign,
  Tag,
  Filter,
  Camera,
} from "lucide-react";
import {
  Transaction,
  Language,
  TRANSLATIONS,
  CATEGORIES_IT,
  CATEGORIES_EN,
  getCategoryName,
} from "../types";

interface TransactionsViewProps {
  categories: {income: string[], expense: string[]};
  onUpdateCategories: (categories: {income: string[], expense: string[]}) => void;
  transactions: Transaction[];
  lang: Language;
  selectedMonth?: string | "all";
  selectedCategory?: string | "all";
  onClearMonth?: () => void;
  onClearCategory?: () => void;
  onSelectCategory?: (category: string) => void;
  onSelectMonth?: (month: string) => void;
  onAddTransaction: (tx: Omit<Transaction, "id">) => void;
  onUpdateTransaction: (id: string, tx: Partial<Transaction>) => void;
  onDeleteTransaction: (id: string) => void;
}

export default function TransactionsView({
  transactions,
  lang,
  selectedMonth = "all",
  selectedCategory = "all",
  onClearMonth,
  onClearCategory,
  onSelectCategory,
  onSelectMonth,
  onAddTransaction,
  onUpdateTransaction,
  onDeleteTransaction,
  categories,
  onUpdateCategories
}: TransactionsViewProps) {
  const t = TRANSLATIONS[lang];

  // Filters & Search State
  const [searchTerm, setSearchTerm] = useState("");
  const [typeFilter, setTypeFilter] = useState<"all" | "income" | "expense">("all");
  const [sortBy, setSortBy] = useState<"newest" | "oldest" | "highest" | "lowest">("newest");

  // Modal State
  const [isOpen, setIsOpen] = useState(false);
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [isManageCategoriesOpen, setIsManageCategoriesOpen] = useState(false);
  const [newIncomeCat, setNewIncomeCat] = useState("");
  const [newExpenseCat, setNewExpenseCat] = useState("");
  const [catToDelete, setCatToDelete] = useState<{type: "income"|"expense", cat: string} | null>(null);

  // Form State
  const [description, setDescription] = useState("");
  const [amount, setAmount] = useState("");
  const [type, setType] = useState<"income" | "expense">("expense");
  const [category, setCategory] = useState("");
  const [date, setDate] = useState(new Date().toISOString().split("T")[0]);
  const [receiptImage, setReceiptImage] = useState<string | null>(null);
  const [autoCategorize, setAutoCategorize] = useState(true);
  const [isCategorizing, setIsCategorizing] = useState(false);

  // Auto categorization debounce/trigger on description blur or typing stop
  const lastCheckedDesc = useRef("");

  const handleDescriptionBlur = async () => {
    if (!autoCategorize || !description.trim() || isCategorizing) return;
    if (description.trim() === lastCheckedDesc.current) return;

    lastCheckedDesc.current = description.trim();
    setIsCategorizing(true);
    try {
      const response = await fetch("/api/categorize", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-gemini-api-key": localStorage.getItem("gemini_api_key") || ""
        },
        body: JSON.stringify({ description, type }),
      });
      if (response.ok) {
        const data = await response.json();
        if (data.category) {
          setCategory(data.category);
        }
      }
    } catch (err: any) {
      if (err.message && err.message.includes("expected pattern")) return;
      console.error("AI categorization failed:", err);
    } finally {
      setIsCategorizing(false);
    }
  };

  // Categories list based on language and current selected type


  // Filtered transactions
  const filteredTransactions = transactions
    .filter((tx) => {
      const matchesSearch =
        tx.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        tx.category.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesType = typeFilter === "all" || tx.type === typeFilter;
      const matchesCategory = selectedCategory === "all" || tx.category === selectedCategory;
      const matchesMonth = selectedMonth === "all" || tx.date.startsWith(selectedMonth);
      return matchesSearch && matchesType && matchesCategory && matchesMonth;
    })
    .sort((a, b) => {
      if (sortBy === "newest") return new Date(b.date).getTime() - new Date(a.date).getTime();
      if (sortBy === "oldest") return new Date(a.date).getTime() - new Date(b.date).getTime();
      if (sortBy === "highest") return Math.abs(b.amount) - Math.abs(a.amount);
      if (sortBy === "lowest") return Math.abs(a.amount) - Math.abs(b.amount);
      return 0;
    });

  // Reset form helper
  const resetForm = () => {
    setDescription("");
    setAmount("");
    setType("expense");
    setCategory("");
    setDate(new Date().toISOString().split("T")[0]);
    setReceiptImage(null);
    setAutoCategorize(true);
    setIsEditing(false);
    setEditingId(null);
    lastCheckedDesc.current = "";
  };

  const handleOpenAdd = () => {
    resetForm();
    // Default category to first item
    setCategory(categories.expense[1]); // Cibo
    setIsOpen(true);
  };

  const handleOpenEdit = (tx: Transaction) => {
    setDescription(tx.description);
    setAmount(Math.abs(tx.amount).toString());
    setType(tx.type);
    setCategory(tx.category);
    setDate(tx.date);
    setReceiptImage(tx.receiptImage || null);
    setAutoCategorize(false); // disable auto-categorization when editing
    setIsEditing(true);
    setEditingId(tx.id);
    setIsOpen(true);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!description || !amount || !category || !date) return;

    const parsedAmount = parseFloat(amount.toString().replace(',', '.'));
    if (isNaN(parsedAmount)) return;

    // Signed amount: negative for expense, positive for income
    const finalAmount = type === "expense" ? -parsedAmount : parsedAmount;

    const txData = {
      description,
      amount: finalAmount,
      type,
      category,
      date,
      receiptImage,
    };

    if (isEditing && editingId) {
      onUpdateTransaction(editingId, txData);
    } else {
      onAddTransaction(txData);
    }

    setIsOpen(false);
    resetForm();
  };

  // Get all unique categories currently used in transactions for filter dropdown
  const uniqueIncomeCategories = Array.from(new Set(transactions.filter(tx => tx.type === "income").map(tx => tx.category)));
  const uniqueExpenseCategories = Array.from(new Set(transactions.filter(tx => tx.type === "expense").map(tx => tx.category)));
  const allUniqueMonths = Array.from(new Set(transactions.map((tx) => tx.date.substring(0, 7)))).sort((a, b) => b.localeCompare(a));

  // Filtered transactions summary
  const totalFilteredIncome = filteredTransactions.reduce((sum, tx) => sum + (tx.type === "income" ? Math.abs(tx.amount) : 0), 0);
  const totalFilteredExpense = filteredTransactions.reduce((sum, tx) => sum + (tx.type === "expense" ? Math.abs(tx.amount) : 0), 0);
  const totalFilteredNet = totalFilteredIncome - totalFilteredExpense;
  const filteredCount = filteredTransactions.length;

  return (
    <div className="space-y-6" id="transactions-container">
      {/* Summary Card */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl p-5 border border-slate-100 dark:border-slate-800 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-4 sm:gap-6">
          <div>
            <p className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1">
              {t.income}
            </p>
            <h3 className="text-xl font-bold font-mono text-emerald-600">
              +€{totalFilteredIncome.toLocaleString(lang === "it" ? "it-IT" : lang === "de" ? "de-DE" : lang === "fr" ? "fr-FR" : lang === "es" ? "es-ES" : "en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </h3>
          </div>
          <div className="hidden sm:block w-px h-8 bg-slate-200 dark:bg-slate-700"></div>
          <div>
            <p className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1">
              {t.expense}
            </p>
            <h3 className="text-xl font-bold font-mono text-rose-600">
              -€{totalFilteredExpense.toLocaleString(lang === "it" ? "it-IT" : lang === "de" ? "de-DE" : lang === "fr" ? "fr-FR" : lang === "es" ? "es-ES" : "en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </h3>
          </div>
          {selectedMonth !== "all" && (
            <>
              <div className="hidden sm:block w-px h-8 bg-slate-200 dark:bg-slate-700"></div>
              <div>
                <p className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1">
                  {t.netFiltered}
                </p>
                <h3 className={`text-xl font-bold font-mono ${totalFilteredNet >= 0 ? "text-emerald-600" : "text-rose-600"}`}>
                  {totalFilteredNet >= 0 ? "+" : "-"}€{Math.abs(totalFilteredNet).toLocaleString(lang === "it" ? "it-IT" : lang === "de" ? "de-DE" : lang === "fr" ? "fr-FR" : lang === "es" ? "es-ES" : "en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </h3>
              </div>
            </>
          )}
        </div>
        <div className="text-left sm:text-right mt-2 sm:mt-0 flex flex-col items-end gap-2">
          {selectedMonth !== "all" && (
            <button
              onClick={onClearMonth}
              className="text-xs font-semibold text-blue-600 dark:text-blue-400 hover:underline"
            >
              {t.viewAllMonths}
            </button>
          )}
          {selectedCategory !== "all" && (
            <button
              onClick={() => {
                if (onClearCategory) onClearCategory();
              }}
              className="text-xs font-semibold text-blue-600 dark:text-blue-400 hover:underline"
            >
              {t.viewAllCategories}
            </button>
          )}
          <span className="inline-flex items-center justify-center bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 px-3 py-1.5 rounded-xl text-sm font-semibold border border-blue-100/50 dark:border-blue-800/50">
            {filteredCount} {filteredCount === 1 ? (t.transaction) : (t.transactionsPlural)}
          </span>
        </div>
      </div>

      {/* Search and Filters Bar */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl p-4 border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col gap-4 mb-6">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div className="relative w-full sm:max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder={t.searchPlaceholder}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 text-slate-900 dark:text-slate-100 text-sm focus:ring-2 focus:ring-blue-500 outline-none transition-all"
            />
          </div>
          <button
            onClick={() => setIsManageCategoriesOpen(true)}
            className="w-full sm:w-auto flex items-center justify-center gap-2 px-5 py-2.5 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-sm font-medium rounded-xl hover:bg-slate-200 dark:hover:bg-slate-700 transition-all"
          >
            <Tag className="w-4 h-4" />
            <span>{lang === "it" ? "Categorie" : "Categories"}</span>
          </button>
          <button
            onClick={handleOpenAdd}
            className="w-full sm:w-auto flex items-center justify-center gap-2 px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-xl shadow-md shadow-blue-100 hover:shadow-lg transition-all"
          >
            <Plus className="w-4 h-4" />
            <span>{t.addTransaction}</span>
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-slate-100 dark:border-slate-800/60">
          <div className="flex items-center gap-2 w-full sm:w-auto overflow-x-auto pb-1 sm:pb-0 hide-scrollbar">
            <div className="flex bg-slate-100 dark:bg-slate-800 p-1 rounded-xl border border-slate-200 dark:border-slate-700 shrink-0">
              <button
                onClick={() => setTypeFilter("all")}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                  typeFilter === "all" ? "bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 shadow-sm" : "text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200"
                }`}
              >
                {t.all}
              </button>
              <button
                onClick={() => setTypeFilter("income")}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                  typeFilter === "income" ? "bg-emerald-500 text-white shadow-sm" : "text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200"
                }`}
              >
                {t.income}
              </button>
              <button
                onClick={() => setTypeFilter("expense")}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                  typeFilter === "expense" ? "bg-rose-500 text-white shadow-sm" : "text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200"
                }`}
              >
                {t.expense}
              </button>
            </div>
            
            <div className="flex items-center gap-2 shrink-0">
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
                {(typeFilter === "all" || typeFilter === "income") && uniqueIncomeCategories.length > 0 && (
                  <optgroup label={t.income}>
                    {uniqueIncomeCategories.map((c) => (
                      <option key={c} value={c}>{getCategoryName(c, lang)}</option>
                    ))}
                  </optgroup>
                )}
                {(typeFilter === "all" || typeFilter === "expense") && uniqueExpenseCategories.length > 0 && (
                  <optgroup label={t.expense}>
                    {uniqueExpenseCategories.map((c) => (
                      <option key={c} value={c}>{getCategoryName(c, lang)}</option>
                    ))}
                  </optgroup>
                )}
              </select>
              
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-3 py-2 rounded-xl text-xs font-medium bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="newest">{t.sortNewest}</option>
                <option value="oldest">{t.sortOldest}</option>
                <option value="highest">{t.sortHighest}</option>
                <option value="lowest">{t.sortLowest}</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Transactions list table */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm overflow-hidden" id="transactions-table-wrapper">
        {filteredTransactions.length === 0 ? (
          <div className="flex flex-col items-center justify-center p-12 text-slate-400">
            <p className="text-sm font-medium mb-1">{t.noTransactions}</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="hidden md:table w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 dark:bg-slate-950/50 border-b border-slate-100 dark:border-slate-800 text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                  <th className="py-4 px-6">{t.date}</th>
                  <th className="py-4 px-6">{t.description}</th>
                  <th className="py-4 px-6">{t.category}</th>
                  <th className="py-4 px-6">{t.type}</th>
                  <th className="py-4 px-6 text-right">{t.amount}</th>
                  <th className="py-4 px-6 text-center">Azioni</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm text-slate-700 dark:text-slate-300">
                {filteredTransactions.map((tx) => {
                  const isIncome = tx.type === "income";
                  return (
                    <tr key={tx.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                      <td className="py-4 px-6 font-mono text-xs text-slate-400">
                        {tx.date}
                      </td>
                      <td className="py-4 px-6 font-medium text-slate-800 dark:text-slate-200">
                        {tx.description}
                        {tx.receiptImage && (
                          <div className="inline-flex ml-2 items-center text-blue-500 hover:text-blue-600 transition-colors" title={t.receiptAttached}>
                            <Camera className="w-4 h-4" />
                          </div>
                        )}
                      </td>
                      <td className="py-4 px-6">
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400">
                          <Tag className="w-3 h-3 text-slate-400" />
                          {getCategoryName(tx.category, lang)}
                        </span>
                      </td>
                      <td className="py-4 px-6">
                        <span
                          className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold ${
                            isIncome ? "bg-emerald-50 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400" : "bg-rose-50 dark:bg-rose-900/30 text-rose-600 dark:text-rose-400"
                          }`}
                        >
                          {isIncome ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                          {isIncome ? t.income : t.expense}
                        </span>
                      </td>
                      <td className={`py-4 px-6 text-right font-mono font-bold ${isIncome ? "text-emerald-600" : "text-rose-600"}`}>
                        {isIncome ? "+" : "-"}€{Math.abs(tx.amount).toLocaleString(lang === "it" ? "it-IT" : lang === "de" ? "de-DE" : lang === "fr" ? "fr-FR" : lang === "es" ? "es-ES" : "en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                      </td>
                      <td className="py-4 px-6">
                        <div className="flex items-center justify-center gap-2">
                          <button
                            onClick={() => handleOpenEdit(tx)}
                            className="p-1.5 text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/30 rounded-lg transition-colors"
                          >
                            <Edit2 className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => setDeleteConfirmId(tx.id)}
                            className="p-1.5 text-slate-400 hover:text-rose-600 dark:hover:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-900/30 rounded-lg transition-colors"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
            {/* Mobile Cards View */}
            <div className="md:hidden flex flex-col divide-y divide-slate-100 dark:divide-slate-800">
              {filteredTransactions.map((tx) => {
                const isIncome = tx.type === "income";
                return (
                  <div key={tx.id} className="p-4 flex flex-col gap-3">
                    <div className="flex justify-between items-start">
                      <div className="flex flex-col gap-1">
                        <span className="font-semibold text-slate-800 dark:text-slate-200 flex items-center gap-2">
                          {tx.description}
                          {tx.receiptImage && (
                            <Camera className="w-4 h-4 text-blue-500" />
                          )}
                        </span>
                        <span className="font-mono text-xs text-slate-500">{tx.date}</span>
                      </div>
                      <span className={`font-mono font-bold text-lg ${isIncome ? "text-emerald-600" : "text-rose-600"}`}>
                        {isIncome ? "+" : "-"}€{Math.abs(tx.amount).toLocaleString(lang === "it" ? "it-IT" : lang === "de" ? "de-DE" : lang === "fr" ? "fr-FR" : lang === "es" ? "es-ES" : "en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                      </span>
                    </div>
                    <div className="flex items-center justify-between mt-1">
                      <div className="flex items-center gap-2">
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400">
                          <Tag className="w-3 h-3 text-slate-400" />
                          {getCategoryName(tx.category, lang)}
                        </span>
                        <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold ${
                          isIncome ? "bg-emerald-50 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400" : "bg-rose-50 dark:bg-rose-900/30 text-rose-600 dark:text-rose-400"
                        }`}>
                          {isIncome ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                          {isIncome ? t.income : t.expense}
                        </span>
                      </div>
                      <div className="flex items-center gap-1">
                        <button
                          onClick={() => handleOpenEdit(tx)}
                          className="p-2 text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 bg-slate-50 hover:bg-blue-50 dark:bg-slate-800 dark:hover:bg-blue-900/30 rounded-lg transition-colors"
                        >
                          <Edit2 className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => setDeleteConfirmId(tx.id)}
                          className="p-2 text-slate-400 hover:text-rose-600 dark:hover:text-rose-400 bg-slate-50 hover:bg-rose-50 dark:bg-slate-800 dark:hover:bg-rose-900/30 rounded-lg transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

          </div>
        )}
      </div>

      {/* Elegant Modal Form */}
      {isOpen && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-fade-in">
          <div className="bg-white dark:bg-slate-900 rounded-2xl w-full max-w-lg shadow-xl border border-slate-100 dark:border-slate-800 overflow-hidden animate-scale-up">
            <div className="bg-slate-900 text-white px-6 py-4 flex items-center justify-between">
              <h3 className="font-bold text-lg font-display">
                {isEditing 
                  ? (t.editTransaction)
                  : (t.newTransaction)}
              </h3>
              <button
                onClick={() => setIsOpen(false)}
                className="text-slate-400 hover:text-white transition-colors text-xl font-semibold outline-none"
              >
                &times;
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              {/* Type selector */}
              <div>
                <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2">
                  {t.type}
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setType("expense");
                      // If category is not in expense, we could reset it, but since we allow all, we can just leave it or reset it if we want. Let's not reset it to allow funds across.
                    }}
                    className={`py-2.5 rounded-xl text-sm font-semibold flex items-center justify-center gap-2 border transition-all ${
                      type === "expense"
                        ? "bg-rose-50 border-rose-200 text-rose-700 ring-2 ring-rose-100"
                        : "bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800/50"
                    }`}
                  >
                    <TrendingDown className="w-4 h-4" />
                    {t.expense}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setType("income");
                      // Allow any category.
                    }}
                    className={`py-2.5 rounded-xl text-sm font-semibold flex items-center justify-center gap-2 border transition-all ${
                      type === "income"
                        ? "bg-emerald-50 border-emerald-200 text-emerald-700 ring-2 ring-emerald-100"
                        : "bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800/50"
                    }`}
                  >
                    <TrendingUp className="w-4 h-4" />
                    {t.income}
                  </button>
                </div>
              </div>

              {/* Description & Auto Categorize Toggle */}
              <div>
                <div className="flex justify-between items-center mb-1">
                  <label className="block text-xs font-semibold text-slate-500 dark:text-slate-500 uppercase tracking-wider">
                    {t.description}
                  </label>
                  {!isEditing && (
                    <button
                      type="button"
                      onClick={() => setAutoCategorize(!autoCategorize)}
                      className="flex items-center gap-1.5 px-2 py-1 rounded-lg text-xs font-medium transition-colors bg-blue-50 text-blue-700"
                    >
                      <Sparkles className="w-3.5 h-3.5" />
                      {t.autoCategorize}
                    </button>
                  )}
                </div>
                <div className="relative">
                  <input
                    type="text"
                    required
                    placeholder={t.descPlaceholder}
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    onBlur={handleDescriptionBlur}
                    className="w-full pl-3 pr-10 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 outline-none text-sm"
                  />
                  {isCategorizing && (
                    <div className="absolute right-3 top-1/2 -translate-y-1/2 text-blue-600">
                      <Loader2 className="w-4 h-4 animate-spin" />
                    </div>
                  )}
                </div>
              </div>

              {/* Amount and Date */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-500 dark:text-slate-500 uppercase tracking-wider mb-1.5">
                    {t.amount} (€)
                  </label>
                  <div className="relative">
                    <DollarSign className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input
                      type="number"
                      step="0.01"
                      required
                      placeholder="0.00"
                      value={amount}
                      onChange={(e) => setAmount(e.target.value)}
                      className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 outline-none text-sm font-mono font-bold"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-500 dark:text-slate-500 uppercase tracking-wider mb-1.5">
                    {t.date}
                  </label>
                  <div className="relative">
                    <Calendar className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input
                      type="date"
                      required
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 outline-none text-sm font-mono"
                    />
                  </div>
                </div>
              </div>

              {/* Category */}
              <div>
                <label className="block text-xs font-semibold text-slate-500 dark:text-slate-500 uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
                  <Tag className="w-3.5 h-3.5" />
                  {t.category}
                </label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 outline-none text-sm bg-white dark:bg-slate-900"
                >
                  <optgroup label={lang === "it" ? "Uscite (o verso un Fondo)" : "Expenses (or to a Fund)"}>
                    {categories.expense.map((cat) => (
                      <option key={cat} value={cat}>
                        {getCategoryName(cat, lang)}
                      </option>
                    ))}
                  </optgroup>
                  <optgroup label={lang === "it" ? "Entrate (o da un Fondo)" : "Income (or from a Fund)"}>
                    {categories.income.map((cat) => (
                      <option key={cat} value={cat}>
                        {getCategoryName(cat, lang)}
                      </option>
                    ))}
                  </optgroup>
                </select>
                {autoCategorize && !isEditing && (
                  <p className="text-[10px] text-slate-400 mt-1 flex items-center gap-1">
                    <Sparkles className="w-3 h-3 text-blue-500" />
                    {t.autoCategoryHint}
                  </p>
                )}
              </div>

              
              <div className="pt-2 border-t border-slate-100 dark:border-slate-800">
                <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2">
                  {t.receiptPhotoOption}
                </label>
                {receiptImage ? (
                  <div className="relative inline-block">
                    <img src={receiptImage} alt="Receipt" className="w-24 h-24 object-cover rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm" />
                    <button
                      type="button"
                      onClick={() => setReceiptImage(null)}
                      className="absolute -top-2 -right-2 bg-rose-500 text-white rounded-full p-1 shadow-md hover:bg-rose-600 transition-colors"
                    >
                      &times;
                    </button>
                  </div>
                ) : (
                  <CameraCapture onCapture={(img) => setReceiptImage(img)} lang={lang} />
                )}
              </div>

              {/* Footer Buttons */}
              <div className="flex gap-2 justify-end pt-4 border-t border-slate-100 dark:border-slate-800">
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  className="px-4 py-2 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800/50 text-slate-600 dark:text-slate-400 text-sm font-medium rounded-xl transition-colors"
                >
                  {t.cancel}
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-xl shadow-md shadow-blue-100 hover:shadow-lg transition-all flex items-center gap-1.5"
                >
                  {t.submit}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    
      {/* Delete Confirmation Modal */}
      {deleteConfirmId && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 rounded-2xl w-full max-w-sm p-6 shadow-xl border border-slate-200 dark:border-slate-800 animate-in fade-in zoom-in-95 duration-200">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">
              {t.deleteTransaction}
            </h3>
            <p className="text-slate-600 dark:text-slate-400 mb-6 text-sm">
              {t.deleteTxConfirmLong}
            </p>
            <div className="flex justify-end gap-3">
              <button
                onClick={() => setDeleteConfirmId(null)}
                className="px-4 py-2 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800/50 text-slate-600 dark:text-slate-400 text-sm font-medium rounded-xl transition-colors"
              >
                {t.cancel}
              </button>
              <button
                onClick={() => {
                  onDeleteTransaction(deleteConfirmId);
                  setDeleteConfirmId(null);
                }}
                className="px-4 py-2 bg-rose-600 hover:bg-rose-700 text-white text-sm font-medium rounded-xl shadow-md shadow-rose-100 dark:shadow-none transition-colors"
              >
                {t.delete}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Category Manager Modal */}
      {isManageCategoriesOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div 
            className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
            onClick={() => setIsManageCategoriesOpen(false)}
          />
          <div className="relative w-full max-w-lg bg-white dark:bg-slate-900 rounded-3xl shadow-2xl overflow-hidden border border-slate-200 dark:border-slate-800 flex flex-col max-h-[90vh]">
            <div className="p-6 border-b border-slate-100 dark:border-slate-800">
              <h3 className="text-xl font-bold font-display text-slate-800 dark:text-slate-200">
                {lang === "it" ? "Gestisci Categorie" : "Manage Categories"}
              </h3>
            </div>
            <div className="p-6 overflow-y-auto space-y-6">
              <div>
                <h4 className="font-semibold text-emerald-600 mb-3 uppercase tracking-wider text-xs">{lang === "it" ? "Entrate" : "Income"}</h4>
                <div className="flex flex-wrap gap-2">
                  {categories.income.map(cat => (
                    <div key={cat} className="flex items-center gap-1 bg-emerald-50 dark:bg-emerald-900/20 text-emerald-700 dark:text-emerald-300 px-3 py-1.5 rounded-lg text-sm border border-emerald-100 dark:border-emerald-800">
                      {getCategoryName(cat, lang)}
                      <button onClick={() => setCatToDelete({type: "income", cat})} className="hover:text-emerald-900 ml-1"><Trash2 className="w-3.5 h-3.5" /></button>
                    </div>
                  ))}
                  <form onSubmit={(e) => {
                    e.preventDefault();
                    if (newIncomeCat.trim() && !categories.income.includes(newIncomeCat.trim())) {
                      onUpdateCategories({...categories, income: [...categories.income, newIncomeCat.trim()]});
                      setNewIncomeCat("");
                    }
                  }} className="flex items-center gap-1">
                    <input 
                      type="text" 
                      value={newIncomeCat} 
                      onChange={e => setNewIncomeCat(e.target.value)} 
                      placeholder={lang === "it" ? "Nuova entrata..." : "New income..."}
                      className="px-3 py-1.5 rounded-lg text-sm border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 outline-none focus:ring-1 focus:ring-emerald-500 w-32"
                    />
                    <button type="submit" className="p-1.5 rounded-lg bg-emerald-100 text-emerald-700 hover:bg-emerald-200 dark:bg-emerald-900/30 dark:text-emerald-400 dark:hover:bg-emerald-900/50">
                      <Plus className="w-4 h-4" />
                    </button>
                  </form>
                </div>
              </div>
              <div>
                <h4 className="font-semibold text-rose-600 mb-3 uppercase tracking-wider text-xs">{lang === "it" ? "Uscite" : "Expenses"}</h4>
                <div className="flex flex-wrap gap-2">
                  {categories.expense.map(cat => (
                    <div key={cat} className="flex items-center gap-1 bg-rose-50 dark:bg-rose-900/20 text-rose-700 dark:text-rose-300 px-3 py-1.5 rounded-lg text-sm border border-rose-100 dark:border-rose-800">
                      {getCategoryName(cat, lang)}
                      {cat !== "Rettifica" && cat !== "Fondo accantonamento spese future" && (
                        <button onClick={() => setCatToDelete({type: "expense", cat})} className="hover:text-rose-900 ml-1"><Trash2 className="w-3.5 h-3.5" /></button>
                      )}
                    </div>
                  ))}
                  <form onSubmit={(e) => {
                    e.preventDefault();
                    if (newExpenseCat.trim() && !categories.expense.includes(newExpenseCat.trim())) {
                      onUpdateCategories({...categories, expense: [...categories.expense, newExpenseCat.trim()]});
                      setNewExpenseCat("");
                    }
                  }} className="flex items-center gap-1">
                    <input 
                      type="text" 
                      value={newExpenseCat} 
                      onChange={e => setNewExpenseCat(e.target.value)} 
                      placeholder={lang === "it" ? "Nuova uscita..." : "New expense..."}
                      className="px-3 py-1.5 rounded-lg text-sm border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 outline-none focus:ring-1 focus:ring-rose-500 w-32"
                    />
                    <button type="submit" className="p-1.5 rounded-lg bg-rose-100 text-rose-700 hover:bg-rose-200 dark:bg-rose-900/30 dark:text-rose-400 dark:hover:bg-rose-900/50">
                      <Plus className="w-4 h-4" />
                    </button>
                  </form>
                </div>
              </div>
            </div>
            <div className="p-6 border-t border-slate-100 dark:border-slate-800 flex justify-end">
              <button
                onClick={() => setIsManageCategoriesOpen(false)}
                className="px-6 py-2.5 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 font-medium rounded-xl transition-all"
              >
                {lang === "it" ? "Chiudi" : "Close"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Custom Category Delete Confirm Modal */}
      {catToDelete && (
        <div className="fixed inset-0 z-[110] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm" onClick={() => setCatToDelete(null)} />
          <div className="relative bg-white dark:bg-slate-900 p-6 rounded-2xl shadow-xl border border-slate-200 dark:border-slate-800 w-full max-w-sm animate-scale-up">
            <h4 className="text-lg font-bold text-slate-800 dark:text-slate-200 mb-2">
              {lang === "it" ? "Elimina Categoria" : "Delete Category"}
            </h4>
            <p className="text-sm text-slate-500 dark:text-slate-400 mb-6">
              {lang === "it" 
                ? `Sei sicuro di voler eliminare la categoria "${getCategoryName(catToDelete.cat, lang)}"? Le transazioni esistenti con questa categoria non verranno eliminate.` 
                : `Are you sure you want to delete the "${getCategoryName(catToDelete.cat, lang)}" category? Existing transactions with this category will not be deleted.`}
            </p>
            <div className="flex gap-3 justify-end">
              <button onClick={() => setCatToDelete(null)} className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 dark:bg-slate-800 dark:hover:bg-slate-700 dark:text-slate-300 font-medium rounded-xl text-sm transition-all">
                {lang === "it" ? "Annulla" : "Cancel"}
              </button>
              <button 
                onClick={() => {
                  if (catToDelete.type === "income") {
                    onUpdateCategories({...categories, income: categories.income.filter(c => c !== catToDelete.cat)});
                  } else {
                    onUpdateCategories({...categories, expense: categories.expense.filter(c => c !== catToDelete.cat)});
                  }
                  setCatToDelete(null);
                }}
                className="px-4 py-2 bg-rose-600 hover:bg-rose-700 text-white font-medium rounded-xl text-sm shadow-sm transition-all"
              >
                {lang === "it" ? "Elimina" : "Delete"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

