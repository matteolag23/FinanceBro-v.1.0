import { useState, ChangeEvent } from "react";
import {
  FileSpreadsheet,
  Upload,
  Loader2,
  Sparkles,
  CheckCircle,
  AlertCircle,
  ChevronRight,
  RefreshCw,
  X,
  FileText,
  HelpCircle,
} from "lucide-react";
import {
  Language,
  TRANSLATIONS,
  Transaction,
  getCategoryName,
} from "../types";
import { RAW_SPREADSHEET_SAMPLE } from "../initialData";

interface ImportSpreadsheetViewProps {
  lang: Language;
  onImportCompleted: (importedTx: Transaction[]) => void;
}

export default function ImportSpreadsheetView({
  lang,
  onImportCompleted,
}: ImportSpreadsheetViewProps) {
  const t = TRANSLATIONS[lang];

  const [rawText, setRawText] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [previewTransactions, setPreviewTransactions] = useState<Transaction[]>([]);
  const [successCount, setSuccessCount] = useState<number | null>(null);

  const handleUseSample = () => {
    setRawText(RAW_SPREADSHEET_SAMPLE);
    setPreviewTransactions([]);
    setSuccessCount(null);
    setError(null);
  };

  const handleFileUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const text = event.target?.result as string;
      setRawText(text);
      setPreviewTransactions([]);
      setSuccessCount(null);
      setError(null);
    };
    reader.readAsText(file);
  };

  const handleParse = async () => {
    if (!rawText.trim()) {
      setError(lang === "it" ? "Incolla del testo prima di procedere." : "Please paste some data before parsing.");
      return;
    }

    setIsLoading(true);
    setError(null);
    setPreviewTransactions([]);
    setSuccessCount(null);

    try {
      const response = await fetch("/api/import-spreadsheet", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-gemini-api-key": localStorage.getItem("gemini_api_key") || ""
        },
        body: JSON.stringify({ rawText }),
      });

      let data;
      try {
        data = await response.json();
      } catch (e) {}

      if (!response.ok) {
        if (response.status === 429) {
          throw new Error(lang === "it" ? "Quota AI esaurita (Limite raggiunto). Attendi un minuto e riprova." : "AI Quota exceeded. Please wait a minute and try again.");
        }
        throw new Error(data?.error?.message || data?.error || (lang === "it" ? "Analisi AI fallita." : "AI Parse failed."));
      }

      
      if (data.transactions) {
        const mappedTx = data.transactions.map((item: any, idx: number) => ({
          ...item,
          id: `imported-${Date.now()}-${idx}`,
        }));
        setPreviewTransactions(mappedTx);
      } else {
        throw new Error(lang === "it" ? "Nessuna transazione individuata." : "No transactions detected.");
      }
    } catch (err: any) {
      if (err.message && err.message.includes("expected pattern")) return;
      if (!err.message?.includes("Quota") && !err.message?.includes("429")) console.error(err);
      setError(err.message || "Failed to parse data with Gemini AI.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleConfirmImport = () => {
    if (previewTransactions.length === 0) return;
    onImportCompleted(previewTransactions);
    setSuccessCount(previewTransactions.length);
    setPreviewTransactions([]);
    setRawText("");
  };

  const handleClearPreview = () => {
    setPreviewTransactions([]);
  };

  return (
    <div className="space-y-6" id="import-spreadsheet-container">
      {/* Banner */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-100 dark:border-slate-800 shadow-sm space-y-4" id="import-banner">
        <div className="flex items-start gap-4">
          <div className="p-3.5 bg-blue-50 text-blue-600 rounded-2xl flex-shrink-0">
            <FileSpreadsheet className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-xl font-bold font-display text-slate-800 dark:text-slate-200">{t.importTitle}</h3>
            <p className="text-sm text-slate-500 dark:text-slate-500 mt-1 leading-relaxed">{t.importSubtitle}</p>
          </div>
        </div>

        <div className="bg-blue-50/50 dark:bg-blue-900/20 p-4 rounded-xl border border-blue-100/30 dark:border-blue-800/50 flex gap-3 text-xs text-slate-600 dark:text-slate-400" id="helper-box">
          <HelpCircle className="w-4 h-4 text-blue-500 mt-0.5 flex-shrink-0" />
          <div>
            <p className="font-semibold text-slate-700 dark:text-slate-300">{t.excelImageHelper}</p>
            <p className="mt-1 opacity-80">
              {lang === "it" 
                ? "Basta copiare l'intera tabella dal tuo foglio di calcolo, incollarla nell'area di testo qui sotto e premere 'Analizza con AI'. Il nostro algoritmo Gemini estrarrà in automatico i valori dei mesi ed effettuerà la categorizzazione di ciascuna spesa ed entrata."
                : "Just copy your spreadsheet table, paste it in the box below and click 'Analyze with AI'. Our model will correctly map monthly transactions, category rows, and amounts."}
            </p>
          </div>
        </div>
      </div>

      {/* Success Notification */}
      {successCount !== null && (
        <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-2xl p-4 flex items-center gap-3 shadow-xs animate-fade-in" id="success-notification">
          <CheckCircle className="w-5 h-5 text-emerald-600 flex-shrink-0" />
          <div>
            <p className="font-semibold text-sm">
              {t.successImport.replace("{count}", successCount.toString())}
            </p>
            <p className="text-xs text-emerald-600/90 mt-0.5">
              {lang === "it" 
                ? "Le transazioni del 2026 sono state caricate nel database dell'applicazione e aggregate nei tuoi grafici."
                : "2026 transactions have been loaded into your database and are available in your charts."}
            </p>
          </div>
        </div>
      )}

      {/* Inputs area */}
      {previewTransactions.length === 0 && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6" id="import-workspace">
          {/* Main Form Box */}
          <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl p-5 shadow-sm lg:col-span-2 space-y-4">
            <div className="flex justify-between items-center">
              <label className="text-sm font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider block">
                {lang === "it" ? "Incolla Tabella Excel o CSV" : "Paste Excel Table or CSV"}
              </label>

              <button
                type="button"
                onClick={handleUseSample}
                className="text-xs text-blue-600 dark:text-blue-400 font-semibold hover:text-blue-700 dark:hover:text-blue-300 flex items-center gap-1 cursor-pointer bg-blue-50 dark:bg-blue-900/30 px-3 py-1.5 rounded-lg border border-blue-100/40 dark:border-blue-800/50"
              >
                <Sparkles className="w-3.5 h-3.5" />
                {lang === "it" ? "Usa Esempio Immagine" : "Use Image Sample"}
              </button>
            </div>

            <textarea
              value={rawText}
              onChange={(e) => setRawText(e.target.value)}
              placeholder={t.pasteExcelPlaceholder}
              className="w-full h-80 p-4 border border-slate-200 dark:border-slate-700 rounded-xl outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 text-sm font-mono leading-relaxed resize-none bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 shadow-inner"
            />

            <div className="flex flex-col sm:flex-row justify-between items-stretch sm:items-center gap-3 pt-2">
              {/* File Upload Trigger */}
              <label className="border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800/50 text-slate-600 dark:text-slate-400 px-4 py-2.5 rounded-xl text-sm font-medium transition-colors flex items-center justify-center gap-2 cursor-pointer">
                <Upload className="w-4 h-4" />
                {lang === "it" ? "Carica File CSV / TXT" : "Upload CSV / TXT"}
                <input
                  type="file"
                  accept=".csv,.txt"
                  onChange={handleFileUpload}
                  className="hidden"
                />
              </label>

              <button
                onClick={handleParse}
                disabled={isLoading}
                className="bg-blue-600 hover:bg-blue-700 disabled:bg-slate-200 dark:disabled:bg-slate-800 dark:disabled:text-slate-500 text-white font-semibold px-6 py-2.5 rounded-xl shadow-md shadow-blue-100 flex items-center justify-center gap-2 transition-all cursor-pointer"
                id="btn-parse-spreadsheet"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    {t.parsing}
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4" />
                    {t.parseSpreadsheet}
                  </>
                )}
              </button>
            </div>

            {error && (
              <div className="bg-rose-50 border border-rose-100 text-rose-700 text-xs p-3 rounded-xl flex items-center gap-2 mt-2">
                <AlertCircle className="w-4 h-4 text-rose-500 flex-shrink-0" />
                <span>{error}</span>
              </div>
            )}
          </div>

          {/* Quick guide list */}
          <div className="bg-slate-50 dark:bg-slate-950/50 border border-slate-200 dark:border-slate-700/50 rounded-2xl p-5 space-y-4" id="import-guide">
            <h4 className="font-bold text-slate-800 dark:text-slate-200 text-sm font-display flex items-center gap-1.5 uppercase tracking-wider">
              <FileText className="w-4 h-4 text-slate-500 dark:text-slate-500" />
              Guida di Importazione AI
            </h4>
            <div className="space-y-3.5 text-xs text-slate-600 dark:text-slate-400">
              <div className="flex gap-2">
                <span className="flex items-center justify-center w-5 h-5 rounded-full bg-blue-100 text-blue-700 font-bold flex-shrink-0 text-[10px]">1</span>
                <p><strong>Copia la tabella:</strong> Seleziona e copia l'intervallo di celle del tuo Excel, incluse le righe dei mesi e delle categorie.</p>
              </div>
              <div className="flex gap-2">
                <span className="flex items-center justify-center w-5 h-5 rounded-full bg-blue-100 text-blue-700 font-bold flex-shrink-0 text-[10px]">2</span>
                <p><strong>Incolla:</strong> Incolla i dati copiati nella casella di sinistra. Oppure carica direttamente il tuo file CSV.</p>
              </div>
              <div className="flex gap-2">
                <span className="flex items-center justify-center w-5 h-5 rounded-full bg-blue-100 text-blue-700 font-bold flex-shrink-0 text-[10px]">3</span>
                <p><strong>Analizza:</strong> Premi 'Analizza con AI' per consentire a Gemini di interpretare le righe delle categorie e le colonne dei mesi del 2026.</p>
              </div>
              <div className="flex gap-2">
                <span className="flex items-center justify-center w-5 h-5 rounded-full bg-blue-100 text-blue-700 font-bold flex-shrink-0 text-[10px]">4</span>
                <p><strong>Conferma:</strong> Controlla l'anteprima delle transazioni estratte e caricale nel bilancio.</p>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-200 dark:border-slate-700 text-[10px] text-slate-400">
              <p>Nota: I dati dell'esempio in alto corrispondono fedelmente al foglio mostrato nella foto del tuo Excel.</p>
            </div>
          </div>
        </div>
      )}

      {/* Parser Preview Table */}
      {previewTransactions.length > 0 && (
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm overflow-hidden animate-fade-in" id="import-preview-box">
          <div className="p-5 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center bg-slate-50 dark:bg-slate-950/50">
            <div>
              <h4 className="font-bold text-slate-800 dark:text-slate-200 text-base font-display flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-blue-600 animate-pulse" />
                {lang === "it" ? "Anteprima Transazioni Estratte dall'AI" : "Preview AI Extracted Transactions"}
              </h4>
              <p className="text-xs text-slate-500 dark:text-slate-500 mt-1">
                {lang === "it" 
                  ? "Abbiamo rilevato le seguenti transazioni storiche. Controlla la correttezza prima di importarle definitivamente."
                  : "We detected the following historical transactions. Check before adding them to your balance."}
              </p>
            </div>

            <button
              onClick={handleClearPreview}
              className="p-1.5 hover:bg-slate-100 dark:bg-slate-800 text-slate-400 hover:text-slate-600 dark:text-slate-400 rounded-lg transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="max-h-[350px] overflow-y-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 dark:bg-slate-950/50 border-b border-slate-100 dark:border-slate-800 text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                  <th className="py-3 px-6">{t.date}</th>
                  <th className="py-3 px-6">{t.description}</th>
                  <th className="py-3 px-6">{t.category}</th>
                  <th className="py-3 px-6 text-right">{t.amount}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm text-slate-700 dark:text-slate-300 font-sans">
                {previewTransactions.map((tx, idx) => {
                  const isIncome = tx.type === "income";
                  return (
                    <tr key={idx} className="hover:bg-slate-50 dark:hover:bg-slate-800/50">
                      <td className="py-3 px-6 font-mono text-xs text-slate-400">{tx.date}</td>
                      <td className="py-3 px-6 font-medium text-slate-800 dark:text-slate-200">{tx.description}</td>
                      <td className="py-3 px-6">
                        <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400">
                          {getCategoryName(tx.category, lang)}
                        </span>
                      </td>
                      <td className={`py-3 px-6 text-right font-mono font-bold ${isIncome ? "text-emerald-600" : "text-rose-600"}`}>
                        {isIncome ? "+" : "-"}€{Math.abs(tx.amount).toLocaleString(lang === "it" ? "it-IT" : "en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <div className="p-4 border-t border-slate-100 dark:border-slate-800 flex flex-col sm:flex-row justify-between items-center gap-4 bg-slate-50 dark:bg-slate-950/50">
            <span className="text-xs font-semibold text-slate-500 dark:text-slate-500">
              {lang === "it" 
                ? `Totale rilevato: ${previewTransactions.length} transazioni`
                : `Total detected: ${previewTransactions.length} transactions`}
            </span>

            <div className="flex gap-2 w-full sm:w-auto">
              <button
                onClick={handleClearPreview}
                className="w-full sm:w-auto px-4 py-2 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800/50 text-slate-600 dark:text-slate-400 text-xs font-medium rounded-xl transition-colors cursor-pointer text-center"
              >
                {t.cancel}
              </button>
              <button
                onClick={handleConfirmImport}
                className="w-full sm:w-auto px-5 py-2 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold rounded-xl shadow-md shadow-emerald-100 flex items-center justify-center gap-1.5 transition-all cursor-pointer"
                id="btn-confirm-import"
              >
                <CheckCircle className="w-4 h-4" />
                {lang === "it" ? "Conferma e Importa nel Bilancio" : "Confirm and Import into Balance"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
