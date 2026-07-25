export type TransactionType = 'income' | 'expense';

export interface Transaction {
  id: string;
  date: string; // YYYY-MM-DD
  description: string;
  amount: number; // positive for income, negative for expense in overall, but can store absolute amount with type
  category: string;
  type: TransactionType;
  receiptImage?: string;
}

export interface Budget {
  category: string;
  limit: number;
}

export interface SavingsRecommendation {
  id: string;
  category: string;
  title: string;
  description: string;
  potentialSavings: number;
  priority: 'high' | 'medium' | 'low';
  impactExplanation: string;
}

export type Language = 'it' | 'en' | 'fr' | 'es' | 'de';

export interface TranslationDictionary {
  dashboard: string;
  transactions: string;
  recommendations: string;
  importSpreadsheet: string;
  addTransaction: string;
  description: string;
  amount: string;
  category: string;
  date: string;
  type: string;
  income: string;
  expense: string;
  autoCategorize: string;
  autoCategorizing: string;
  recommendationTitle: string;
  savingTips: string;
  importTitle: string;
  importSubtitle: string;
  excelImageHelper: string;
  pasteExcelPlaceholder: string;
  parseSpreadsheet: string;
  parsing: string;
  successImport: string;
  totalIncome: string;
  totalExpenses: string;
  netSavings: string;
  savingsRate: string;
  budgetStatus: string;
  noTransactions: string;
  submit: string;
  cancel: string;
  edit: string;
  delete: string;
  languageName: string;
  recentTransactions: string;
  monthlyOverview: string;
  categoriesBreakdown: string;
  financialHealth: string;
  financialHealthExcellent: string;
  financialHealthGood: string;
  financialHealthWarning: string;
  financialHealthCritical: string;
  financialHealthSub: string;
  netFiltered: string;
  viewAllMonths: string;
  viewAllCategories: string;
  transaction: string;
  transactionsPlural: string;
  searchPlaceholder: string;
  all: string;
  receiptAttached: string;
  editTransaction: string;
  newTransaction: string;
  descPlaceholder: string;
  receiptPhotoOption: string;
  deleteTransaction: string;
  deleteTxConfirm: string;
  autoCategoryHint: string;
  deleteTxConfirmLong: string;
  sortBy: string;
  sortNewest: string;
  sortOldest: string;
  sortHighest: string;
  sortLowest: string;
  monthFilter: string;
  mlPredictions: string;
  savingsGoals: string;
  allYears: string;
  welcomeBack: string;
  dash: string;
  log: string;
  goal: string;
  createdWithAI: string;
  balance: string;
  budgetLimits: string;
  budgetExceeded: string;
  budgetApproaching: string;
  liquidityTrend: string;
  aiQuotaExceeded: string;
  aiGenerationFailed: string;
  aiInsightsSub: string;
  analyzeRegenerate: string;
  estMonthlySavings: string;
  savingsRateImpact: string;
  noRecommendations: string;
  noRecommendationsDesc: string;
  potentialSavings: string;
  allCategories: string;
  signInDesc: string;
  nameLabel: string;
  yourNamePlaceholder: string;
  signInRegister: string;
  syncCodeDesc: string;
  appearance: string;
  light: string;
  dark: string;
  system: string;
  signOut: string;
  data: string;
  dangerZone: string;
  deleteDataDesc: string;
  resetData: string;
  areYouSure: string;
  cancelBtn: string;
  yesDelete: string;
}

export const CATEGORIES_IT = {
  income: [
    'Paghetta',
    'Extra',
    'Vinted / Lavoro'
  ],
  expense: [
    'Fondo accantonamento spese future',
    'Cibo / uscite con amici',
    'Trasporti / Parcheggio',
    'Varie',
    'Strumenti Musicali',
    'Regali / Trasferimenti',
    'Cartoleria',
    'Tecnologia',
    'Benzina / Macchina',
    'Macchinette',
    'Viaggi',
    'Spese mediche e farmaci',
    'Vestiti / Scarpe',
    'Ripetizioni',
    'Spesa / alimenti',
    'Tennis / racchetta',
    'Spese future',
    'Rettifica'
  ]
};

export const CATEGORIES_EN = {
  income: [
    'Allowance',
    'Extra / Bonus',
    'Work / Sales'
  ],
  expense: [
    'Future Savings Reserve',
    'Food & Outings with Friends',
    'Transport & Parking',
    'Miscellaneous',
    'Musical Instruments',
    'Gifts & Transfers',
    'Stationery',
    'Technology',
    'Gas & Car',
    'Vending Machines',
    'Travel',
    'Medical & Pharmacy',
    'Clothing & Shoes',
    'Tutoring',
    'Groceries',
    'Tennis & Sports',
    'Future Expenses',
    'Adjustments'
  ]
};

// Simple helper map to translate categories when language switches
export const CATEGORY_TRANSLATIONS: Record<string, Record<Language, string>> = {
  // Income
  'Paghetta': { it: 'Paghetta', en: 'Allowance', fr: 'Argent de poche', es: 'Paga', de: 'Taschengeld' },
  'Extra': { it: 'Extra', en: 'Extra / Bonus', fr: 'Extra / Bonus', es: 'Extra / Bono', de: 'Extra / Bonus' },
  'Vinted / Lavoro': { it: 'Vinted / Lavoro', en: 'Work / Sales', fr: 'Travail / Ventes', es: 'Trabajo / Ventas', de: 'Arbeit / Verkauf' },
  
  // Expenses
  'Fondo accantonamento spese future': { it: 'Fondo accantonamento spese future', en: 'Future Savings Reserve', fr: 'Réserve future', es: 'Reserva futura', de: 'Zukunftsreserve' },
  'Cibo / uscite con amici': { it: 'Cibo / uscite con amici', en: 'Food & Outings with Friends', fr: 'Nourriture & Sorties', es: 'Comida & Salidas', de: 'Essen & Ausgehen' },
  'Trasporti / Parcheggio': { it: 'Trasporti / Parcheggio', en: 'Transport & Parking', fr: 'Transport & Parking', es: 'Transporte & Parking', de: 'Transport & Parken' },
  'Varie': { it: 'Varie', en: 'Miscellaneous', fr: 'Divers', es: 'Varios', de: 'Sonstiges' },
  'Strumenti Musicali': { it: 'Strumenti Musicali', en: 'Musical Instruments', fr: 'Instruments de musique', es: 'Instrumentos musicales', de: 'Musikinstrumente' },
  'Regali / Trasferimenti': { it: 'Regali / Trasferimenti', en: 'Gifts & Transfers', fr: 'Cadeaux & Transferts', es: 'Regalos & Transferencias', de: 'Geschenke & Überweisungen' },
  'Cartoleria': { it: 'Cartoleria', en: 'Stationery', fr: 'Papeterie', es: 'Papelería', de: 'Schreibwaren' },
  'Tecnologia': { it: 'Tecnologia', en: 'Technology', fr: 'Technologie', es: 'Tecnología', de: 'Technologie' },
  'Benzina / Macchina': { it: 'Benzina / Macchina', en: 'Gas & Car', fr: 'Essence & Voiture', es: 'Gasolina & Coche', de: 'Benzin & Auto' },
  'Macchinette': { it: 'Macchinette', en: 'Vending Machines', fr: 'Distributeurs automatiques', es: 'Máquinas expendedoras', de: 'Automaten' },
  'Viaggi': { it: 'Viaggi', en: 'Travel', fr: 'Voyages', es: 'Viajes', de: 'Reisen' },
  'Spese mediche e farmaci': { it: 'Spese mediche e farmaci', en: 'Medical & Pharmacy', fr: 'Médical & Pharmacie', es: 'Médico & Farmacia', de: 'Medizin & Apotheke' },
  'Vestiti / Scarpe': { it: 'Vestiti / Scarpe', en: 'Clothing & Shoes', fr: 'Vêtements & Chaussures', es: 'Ropa & Zapatos', de: 'Kleidung & Schuhe' },
  'Ripetizioni': { it: 'Ripetizioni', en: 'Tutoring', fr: 'Soutien scolaire', es: 'Clases particulares', de: 'Nachhilfe' },
  'Spesa / alimenti': { it: 'Spesa / alimenti', en: 'Groceries', fr: 'Courses', es: 'Compras', de: 'Lebensmittel' },
  'Tennis / racchetta': { it: 'Tennis / racchetta', en: 'Tennis & Sports', fr: 'Tennis & Sports', es: 'Tenis & Deportes', de: 'Tennis & Sport' },
  'Spese future': { it: 'Spese future', en: 'Future Expenses', fr: 'Dépenses futures', es: 'Gastos futuros', de: 'Zukünftige Ausgaben' },
  'Rettifica': { it: 'Rettifica', en: 'Adjustments', fr: 'Ajustements', es: 'Ajustes', de: 'Anpassungen' }
};

export const getCategoryName = (category: string, lang: Language): string => {
  const trans = CATEGORY_TRANSLATIONS[category];
  if (trans) {
    return trans[lang] || category;
  }
  return category;
};

export const TRANSLATIONS: Record<Language, TranslationDictionary> = {
  it: {
    dashboard: 'Dashboard',
    transactions: 'Transazioni',
    recommendations: 'Consigli AI',
    importSpreadsheet: 'Importa Excel',
    addTransaction: 'Aggiungi Transazione',
    description: 'Descrizione',
    amount: 'Importo',
    category: 'Categoria',
    date: 'Data',
    type: 'Tipo',
    income: 'Entrata',
    expense: 'Uscita',
    autoCategorize: 'Categorizza Automaticamente (AI)',
    autoCategorizing: 'Elaborazione AI...',
    recommendationTitle: 'Consigli di Risparmio Personalizzati',
    savingTips: 'Consigli Generati dall\'AI basati sulle tue abitudini di spesa reali.',
    importTitle: 'Importa il tuo Foglio Excel con l\'AI',
    importSubtitle: 'Incolla i dati della tabella o carica un file CSV per estrarre e importare automaticamente le transazioni del 2026 tramite l\'AI.',
    excelImageHelper: 'L\'algoritmo riconosce la struttura del foglio Excel mostrato in figura, dividendo le entrate (INCASSI) e le uscite (SPESE) mese per mese.',
    pasteExcelPlaceholder: 'Incolla qui i dati copiati da Excel o CSV (es. righe contenenti i mesi e i valori delle categorie)...',
    parseSpreadsheet: 'Analizza con AI',
    parsing: 'Lettura del foglio con AI...',
    successImport: 'Fogli di calcolo importati con successo! Aggiunte {count} transazioni.',
    totalIncome: 'Entrate Totali',
    totalExpenses: 'Uscite Totali',
    netSavings: 'Risparmio Netto',
    savingsRate: 'Tasso di Risparmio',
    budgetStatus: 'Stato del Budget',
    noTransactions: 'Nessuna transazione trovata. Inizia ad aggiungerne una o importa da Excel!',
    submit: 'Invia',
    cancel: 'Annulla',
    edit: 'Modifica',
    delete: 'Elimina',
    languageName: 'Italiano',
    recentTransactions: 'Transazioni Recenti',
    monthlyOverview: 'Andamento Mensile',
    categoriesBreakdown: 'Analisi Spese per Categoria',
    financialHealth: 'Salute Finanziaria',
    financialHealthExcellent: 'Eccellente! Stai risparmiando alla grande.',
    financialHealthGood: 'Buona. Le tue spese sono sotto controllo.',
    financialHealthWarning: 'Attenzione. Le spese sono vicine alle entrate.',
    financialHealthCritical: 'Critica! Stai spendendo più di quanto guadagni.',
    financialHealthSub: 'Questo indicatore viene aggiornato in tempo reale analizzando il rapporto tra entrate e uscite dei mesi correnti.',
    mlPredictions: 'Previsioni ML',
    savingsGoals: 'Obiettivi Risparmio',
    allYears: 'Tutti gli anni',
    welcomeBack: 'Bentornato',
    dash: 'Dashboard',
    log: 'Transazioni',
    goal: 'Obiettivi',
    createdWithAI: 'Creato con Intelligenza Artificiale.',
    balance: 'Bilancio',
    budgetLimits: 'Limiti di Spesa (Questo Mese)',
    budgetExceeded: 'Hai superato il limite impostato!',
    budgetApproaching: 'Ti stai avvicinando al limite.',
    liquidityTrend: 'Trend della Liquidità Cumulativa (Giacenza)',
    aiQuotaExceeded: 'Quota AI esaurita (Limite raggiunto). Attendi un minuto e riprova.',
    aiGenerationFailed: 'Impossibile generare i consigli AI.',
    aiInsightsSub: 'In base al tuo bilancio, i nostri algoritmi identificano dove puoi ottimizzare.',
    analyzeRegenerate: 'Analizza & Rigenera Consigli',
    estMonthlySavings: 'Risparmio Mensile Stimato',
    savingsRateImpact: 'Impatto sul Tasso di Risparmio',
    noRecommendations: 'Nessun consiglio disponibile',
    noRecommendationsDesc: 'Aggiungi più transazioni per permettere all\'AI di analizzare le tue abitudini di spesa.',
    potentialSavings: 'Risparmio Potenziale:',
    allCategories: 'Tutte le categorie',
    signInDesc: 'Accedi per gestire le tue finanze',
    nameLabel: 'Nome',
    yourNamePlaceholder: 'Il tuo nome',
    signInRegister: 'Accedi / Registrati',
    syncCodeDesc: 'Inserendo un email e una password verrà creato un codice di sincronizzazione univoco per ritrovare i tuoi dati su altri dispositivi.',
    appearance: 'Aspetto',
    light: 'Chiaro',
    dark: 'Scuro',
    system: 'Sistema',
    signOut: 'Esci',
    data: 'Dati',
    dangerZone: 'Zona Pericolosa',
    deleteDataDesc: 'Elimina tutti i dati e ricomincia da zero. Questa azione è irreversibile.',
    resetData: 'Azzera Dati',
    areYouSure: 'Sei sicuro?',
    cancelBtn: 'Annulla',
    yesDelete: 'Sì, Elimina',
    netFiltered: 'Netto Filtrato',
    viewAllMonths: 'Vedi tutti i mesi',
    viewAllCategories: 'Vedi tutte le categorie',
    transaction: 'Transazione',
    transactionsPlural: 'Transazioni',
    searchPlaceholder: 'Cerca transazione o categoria...',
    all: 'Tutte',
    receiptAttached: 'Foto Ricevuta Allegata',
    editTransaction: 'Modifica Transazione',
    newTransaction: 'Nuova Transazione',
    descPlaceholder: 'Es: Pranzo con colleghi, Ricarica Vinted...',
    receiptPhotoOption: 'Foto Ricevuta (Opzionale)',
    deleteTransaction: 'Elimina Transazione',
    deleteTxConfirm: 'Sei sicuro di voler eliminare questa transazione?',
    autoCategoryHint: 'La categoria viene impostata autonomamente dall\'AI non appena togli il focus dalla Descrizione.',
    deleteTxConfirmLong: 'Sei sicuro di voler eliminare questa transazione? L\'azione è irreversibile.',
    sortBy: 'Ordina per',
    sortNewest: 'Più recenti',
    sortOldest: 'Meno recenti',
    sortHighest: 'Importo maggiore',
    sortLowest: 'Importo minore',
    monthFilter: 'Mese'
  },
  en: {
    dashboard: 'Dashboard',
    transactions: 'Transactions',
    recommendations: 'AI Insights',
    importSpreadsheet: 'Import Excel',
    addTransaction: 'Add Transaction',
    description: 'Description',
    amount: 'Amount',
    category: 'Category',
    date: 'Date',
    type: 'Type',
    income: 'Income',
    expense: 'Expense',
    autoCategorize: 'Auto-Categorize with AI',
    autoCategorizing: 'AI Processing...',
    recommendationTitle: 'Personalized Saving Recommendations',
    savingTips: 'AI-generated recommendations tailored to your actual spending behavior.',
    importTitle: 'Import your Excel Sheet with AI',
    importSubtitle: 'Paste table data or upload a CSV to automatically extract and import your 2026 transactions using AI.',
    excelImageHelper: 'The algorithm recognizes the structure of the Excel sheet shown in the image, separating monthly inflows (INCASSI) and outflows (SPESE).',
    pasteExcelPlaceholder: 'Paste your copied Excel or CSV data here (e.g., rows containing months and category values)...',
    parseSpreadsheet: 'Analyze with AI',
    parsing: 'Parsing sheet with AI...',
    successImport: 'Spreadsheet imported successfully! Added {count} transactions.',
    totalIncome: 'Total Income',
    totalExpenses: 'Total Expenses',
    netSavings: 'Net Savings',
    savingsRate: 'Savings Rate',
    budgetStatus: 'Budget Status',
    noTransactions: 'No transactions found. Add a transaction or import from Excel!',
    submit: 'Submit',
    cancel: 'Cancel',
    edit: 'Edit',
    delete: 'Delete',
    languageName: 'English',
    recentTransactions: 'Recent Transactions',
    monthlyOverview: 'Monthly Trend',
    categoriesBreakdown: 'Expense Category Breakdown',
    financialHealth: 'Financial Health',
    financialHealthExcellent: 'Excellent! You are saving a significant portion of your income.',
    financialHealthGood: 'Good. Your spending is well balanced.',
    financialHealthWarning: 'Warning. Your spending is close to your total income.',
    financialHealthCritical: 'Critical! You are spending more than you earn.',
    financialHealthSub: 'This indicator is updated in real-time by analyzing the ratio of income to expenses of the current months.',
    netFiltered: 'Filtered Net',
    viewAllMonths: 'View all months',
    viewAllCategories: 'View all categories',
    transaction: 'Transaction',
    transactionsPlural: 'Transactions',
    searchPlaceholder: 'Search transactions or categories...',
    all: 'All',
    receiptAttached: 'Receipt Photo Attached',
    editTransaction: 'Edit Transaction',
    newTransaction: 'New Transaction',
    descPlaceholder: 'e.g. Lunch with coworkers, Allowance...',
    receiptPhotoOption: 'Receipt Photo (Optional)',
    deleteTransaction: 'Delete Transaction',
    deleteTxConfirm: 'Are you sure you want to delete this transaction?',
    autoCategoryHint: 'The category is automatically chosen by AI as soon as you focus out of the Description.',
    deleteTxConfirmLong: 'Are you sure you want to delete this transaction? This action is irreversible.',
    sortBy: 'Sort by',
    sortNewest: 'Newest',
    sortOldest: 'Oldest',
    sortHighest: 'Highest amount',
    sortLowest: 'Lowest amount',
    monthFilter: 'Month',
    mlPredictions: 'ML Predictions',
    savingsGoals: 'Savings Goals',
    allYears: 'All Years',
    welcomeBack: 'Welcome back',
    dash: 'Dash',
    log: 'Log',
    goal: 'Goal',
    createdWithAI: 'Powered by Artificial Intelligence.',
    balance: 'Balance',
    budgetLimits: 'Budget Limits (This Month)',
    budgetExceeded: 'You have exceeded the set limit!',
    budgetApproaching: 'You are approaching the limit.',
    liquidityTrend: 'Cumulative Wealth Trend (Liquidity)',
    aiQuotaExceeded: 'AI Quota exceeded. Please wait a minute and try again.',
    aiGenerationFailed: 'Failed to generate AI recommendations.',
    aiInsightsSub: 'Based on your ledger, our models reveal leaks and optimization strategies.',
    analyzeRegenerate: 'Analyze & Regenerate Insights',
    estMonthlySavings: 'Estimated Monthly Savings',
    savingsRateImpact: 'Savings Rate Potential Increase',
    noRecommendations: 'No recommendations available',
    noRecommendationsDesc: 'Add more transactions to allow the AI to analyze your spending habits.',
    potentialSavings: 'Potential Monthly Savings:',
    allCategories: 'All Categories',
    signInDesc: 'Sign in to manage your finances',
    nameLabel: 'Name',
    yourNamePlaceholder: 'Your name',
    signInRegister: 'Sign In / Register',
    syncCodeDesc: 'Entering an email and password will create a unique sync code to access your data on other devices.',
    appearance: 'Appearance',
    light: 'Light',
    dark: 'Dark',
    system: 'System',
    signOut: 'Sign Out',
    data: 'Data',
    dangerZone: 'Danger Zone',
    deleteDataDesc: 'Delete all data and start over. This action is irreversible.',
    resetData: 'Reset Data',
    areYouSure: 'Are you sure?',
    cancelBtn: 'Cancel',
    yesDelete: 'Yes, Delete'
  },
  fr: {
    dashboard: 'Tableau de bord',
    transactions: 'Transactions',
    recommendations: 'Conseils IA',
    importSpreadsheet: 'Importer Excel',
    addTransaction: 'Ajouter une transaction',
    description: 'Description',
    amount: 'Montant',
    category: 'Catégorie',
    date: 'Date',
    type: 'Type',
    income: 'Revenu',
    expense: 'Dépense',
    autoCategorize: 'Catégoriser avec l\'IA',
    autoCategorizing: 'Traitement IA...',
    recommendationTitle: 'Conseils d\'épargne personnalisés',
    savingTips: 'Conseils générés par l\'IA en fonction de vos dépenses réelles.',
    importTitle: 'Importer votre feuille Excel avec l\'IA',
    importSubtitle: 'Collez les données ou importez un CSV pour extraire vos transactions avec l\'IA.',
    excelImageHelper: 'L\'algorithme reconnaît la structure de la feuille Excel montrée dans l\'image.',
    pasteExcelPlaceholder: 'Collez vos données Excel ou CSV ici...',
    parseSpreadsheet: 'Analyser avec l\'IA',
    parsing: 'Analyse en cours...',
    successImport: 'Importation réussie! {count} transactions ajoutées.',
    totalIncome: 'Revenus totaux',
    totalExpenses: 'Dépenses totales',
    netSavings: 'Épargne nette',
    savingsRate: 'Taux d\'épargne',
    budgetStatus: 'Statut du budget',
    noTransactions: 'Aucune transaction trouvée. Ajoutez-en une!',
    submit: 'Soumettre',
    cancel: 'Annuler',
    edit: 'Modifier',
    delete: 'Supprimer',
    languageName: 'Français',
    recentTransactions: 'Transactions récentes',
    monthlyOverview: 'Tendance mensuelle',
    categoriesBreakdown: 'Dépenses par catégorie',
    financialHealth: 'Santé financière',
    financialHealthExcellent: 'Excellent! Vous épargnez beaucoup.',
    financialHealthGood: 'Bien. Vos dépenses sont sous contrôle.',
    financialHealthWarning: 'Attention. Vos dépenses sont proches de vos revenus.',
    financialHealthCritical: 'Critique! Vous dépensez plus que vous ne gagnez.',
    financialHealthSub: 'Cet indicateur est mis à jour en temps réel en analysant le ratio revenus / dépenses des mois en cours.',
    netFiltered: 'Net filtré',
    viewAllMonths: 'Voir tous les mois',
    viewAllCategories: 'Voir toutes les catégories',
    transaction: 'Transaction',
    transactionsPlural: 'Transactions',
    searchPlaceholder: 'Rechercher des transactions...',
    all: 'Tout',
    receiptAttached: 'Photo de reçu jointe',
    editTransaction: 'Modifier la transaction',
    newTransaction: 'Nouvelle transaction',
    descPlaceholder: 'Ex: Déjeuner, Salaire...',
    receiptPhotoOption: 'Photo de reçu (Optionnel)',
    deleteTransaction: 'Supprimer la transaction',
    deleteTxConfirm: 'Êtes-vous sûr de vouloir supprimer cette transaction?',
    autoCategoryHint: 'La catégorie est choisie automatiquement par l\'IA dès que vous quittez la description.',
    deleteTxConfirmLong: 'Êtes-vous sûr de vouloir supprimer cette transaction? Cette action est irréversible.',
    sortBy: 'Trier par',
    sortNewest: 'Plus récent',
    sortOldest: 'Plus ancien',
    sortHighest: 'Montant le plus élevé',
    sortLowest: 'Montant le plus bas',
    monthFilter: 'Mois',
    mlPredictions: 'Prédictions ML',
    savingsGoals: 'Objectifs d\'épargne',
    allYears: 'Toutes les années',
    welcomeBack: 'Bon retour',
    dash: 'TdB',
    log: 'Dépenses',
    goal: 'Objectif',
    createdWithAI: 'Créé avec l\'Intelligence Artificielle.',
    balance: 'Solde',
    budgetLimits: 'Limites de budget (Ce mois)',
    budgetExceeded: 'Vous avez dépassé la limite définie!',
    budgetApproaching: 'Vous approchez de la limite.',
    liquidityTrend: 'Tendance de la richesse cumulée (Liquidité)',
    aiQuotaExceeded: 'Quota IA dépassé. Veuillez patienter une minute et réessayer.',
    aiGenerationFailed: 'Échec de la génération des recommandations IA.',
    aiInsightsSub: 'En fonction de votre registre, nos modèles révèlent des fuites et des stratégies d\'optimisation.',
    analyzeRegenerate: 'Analyser & Régénérer les Insights',
    estMonthlySavings: 'Économies mensuelles estimées',
    savingsRateImpact: 'Augmentation potentielle du taux d\'épargne',
    noRecommendations: 'Aucune recommandation disponible',
    noRecommendationsDesc: 'Ajoutez plus de transactions pour permettre à l\'IA d\'analyser vos habitudes de dépenses.',
    potentialSavings: 'Économies mensuelles potentielles:',
    allCategories: 'Toutes les catégories',
    signInDesc: 'Connectez-vous pour gérer vos finances',
    nameLabel: 'Nom',
    yourNamePlaceholder: 'Votre nom',
    signInRegister: 'Se connecter / S\'inscrire',
    syncCodeDesc: 'Saisir un e-mail et un mot de passe créera un code de synchronisation unique pour accéder à vos données sur d\'autres appareils.',
    appearance: 'Apparence',
    light: 'Clair',
    dark: 'Sombre',
    system: 'Système',
    signOut: 'Se déconnecter',
    data: 'Données',
    dangerZone: 'Zone de danger',
    deleteDataDesc: 'Supprimer toutes les données et recommencer. Cette action est irréversible.',
    resetData: 'Réinitialiser les données',
    areYouSure: 'Êtes-vous sûr?',
    cancelBtn: 'Annuler',
    yesDelete: 'Oui, supprimer'
  },
  es: {
    dashboard: 'Panel de control',
    transactions: 'Transacciones',
    recommendations: 'Consejos IA',
    importSpreadsheet: 'Importar Excel',
    addTransaction: 'Añadir Transacción',
    description: 'Descripción',
    amount: 'Importe',
    category: 'Categoría',
    date: 'Fecha',
    type: 'Tipo',
    income: 'Ingreso',
    expense: 'Gasto',
    autoCategorize: 'Categorizar con IA',
    autoCategorizing: 'Procesando IA...',
    recommendationTitle: 'Consejos de ahorro personalizados',
    savingTips: 'Consejos generados por IA basados en tus hábitos de gasto.',
    importTitle: 'Importar tu hoja Excel con IA',
    importSubtitle: 'Pega los datos o sube un CSV para extraer tus transacciones con IA.',
    excelImageHelper: 'El algoritmo reconoce la estructura de la hoja de Excel mostrada en la imagen.',
    pasteExcelPlaceholder: 'Pega tus datos de Excel o CSV aquí...',
    parseSpreadsheet: 'Analizar con IA',
    parsing: 'Analizando con IA...',
    successImport: '¡Importación exitosa! {count} transacciones añadidas.',
    totalIncome: 'Ingresos totales',
    totalExpenses: 'Gastos totales',
    netSavings: 'Ahorro neto',
    savingsRate: 'Tasa de ahorro',
    budgetStatus: 'Estado del presupuesto',
    noTransactions: 'No se encontraron transacciones. ¡Añade una!',
    submit: 'Enviar',
    cancel: 'Cancelar',
    edit: 'Editar',
    delete: 'Eliminar',
    languageName: 'Español',
    recentTransactions: 'Transacciones recientes',
    monthlyOverview: 'Tendencia mensual',
    categoriesBreakdown: 'Desglose de gastos por categoría',
    financialHealth: 'Salud financiera',
    financialHealthExcellent: '¡Excelente! Estás ahorrando bastante.',
    financialHealthGood: 'Bien. Tus gastos están bajo control.',
    financialHealthWarning: 'Atención. Tus gastos están cerca de tus ingresos.',
    financialHealthCritical: '¡Crítico! Estás gastando más de lo que ganas.',
    financialHealthSub: 'Este indicador se actualiza en tiempo real analizando la relación entre ingresos y gastos de los meses actuales.',
    netFiltered: 'Neto Filtrado',
    viewAllMonths: 'Ver todos los meses',
    viewAllCategories: 'Ver todas las categorías',
    transaction: 'Transacción',
    transactionsPlural: 'Transacciones',
    searchPlaceholder: 'Buscar transacciones...',
    all: 'Todo',
    receiptAttached: 'Foto de recibo adjunta',
    editTransaction: 'Editar transacción',
    newTransaction: 'Nueva transacción',
    descPlaceholder: 'Ej: Almuerzo, Salario...',
    receiptPhotoOption: 'Foto de recibo (Opcional)',
    deleteTransaction: 'Eliminar transacción',
    deleteTxConfirm: '¿Estás seguro de que quieres eliminar esta transacción?',
    autoCategoryHint: 'La categoría es elegida automáticamente por la IA tan pronto como desenfocas la descripción.',
    deleteTxConfirmLong: '¿Estás seguro de que quieres eliminar esta transacción? Esta acción es irreversible.',
    sortBy: 'Ordenar por',
    sortNewest: 'Más recientes',
    sortOldest: 'Más antiguos',
    sortHighest: 'Mayor importe',
    sortLowest: 'Menor importe',
    monthFilter: 'Mes',
    mlPredictions: 'Predicciones ML',
    savingsGoals: 'Metas de ahorro',
    allYears: 'Todos los años',
    welcomeBack: 'Bienvenido',
    dash: 'Panel',
    log: 'Gastos',
    goal: 'Meta',
    createdWithAI: 'Creado con Inteligencia Artificial.',
    balance: 'Saldo',
    budgetLimits: 'Límites de presupuesto (Este mes)',
    budgetExceeded: '¡Has superado el límite establecido!',
    budgetApproaching: 'Te estás acercando al límite.',
    liquidityTrend: 'Tendencia de riqueza acumulada (Liquidez)',
    aiQuotaExceeded: 'Cuota de IA excedida. Por favor espera un minuto e inténtalo de nuevo.',
    aiGenerationFailed: 'Error al generar recomendaciones de IA.',
    aiInsightsSub: 'Basado en tu libro mayor, nuestros modelos revelan fugas y estrategias de optimización.',
    analyzeRegenerate: 'Analizar & Regenerar Insights',
    estMonthlySavings: 'Ahorro mensual estimado',
    savingsRateImpact: 'Aumento potencial de la tasa de ahorro',
    noRecommendations: 'No hay recomendaciones disponibles',
    noRecommendationsDesc: 'Añade más transacciones para permitir que la IA analice tus hábitos de gasto.',
    potentialSavings: 'Ahorro mensual potencial:',
    allCategories: 'Todas las categorías',
    signInDesc: 'Inicia sesión para gestionar tus finanzas',
    nameLabel: 'Nombre',
    yourNamePlaceholder: 'Tu nombre',
    signInRegister: 'Iniciar sesión / Registrarse',
    syncCodeDesc: 'Ingresar un correo electrónico y contraseña creará un código de sincronización único para acceder a tus datos en otros dispositivos.',
    appearance: 'Apariencia',
    light: 'Claro',
    dark: 'Oscuro',
    system: 'Sistema',
    signOut: 'Cerrar sesión',
    data: 'Datos',
    dangerZone: 'Zona de peligro',
    deleteDataDesc: 'Eliminar todos los datos y empezar de nuevo. Esta acción es irreversible.',
    resetData: 'Restablecer datos',
    areYouSure: '¿Estás seguro?',
    cancelBtn: 'Cancelar',
    yesDelete: 'Sí, eliminar'
  },
  de: {
    dashboard: 'Dashboard',
    transactions: 'Transaktionen',
    recommendations: 'KI-Tipps',
    importSpreadsheet: 'Excel Importieren',
    addTransaction: 'Transaktion Hinzufügen',
    description: 'Beschreibung',
    amount: 'Betrag',
    category: 'Kategorie',
    date: 'Datum',
    type: 'Typ',
    income: 'Einnahmen',
    expense: 'Ausgaben',
    autoCategorize: 'Mit KI Kategorisieren',
    autoCategorizing: 'KI-Verarbeitung...',
    recommendationTitle: 'Personalisierte Spartipps',
    savingTips: 'KI-generierte Tipps basierend auf Ihren echten Ausgaben.',
    importTitle: 'Excel-Tabelle mit KI importieren',
    importSubtitle: 'Fügen Sie Daten ein, um Transaktionen mit KI zu extrahieren.',
    excelImageHelper: 'Der Algorithmus erkennt die Struktur des im Bild gezeigten Excel-Blattes.',
    pasteExcelPlaceholder: 'Fügen Sie Ihre Excel- oder CSV-Daten hier ein...',
    parseSpreadsheet: 'Mit KI Analysieren',
    parsing: 'Wird analysiert...',
    successImport: 'Erfolgreich importiert! {count} Transaktionen hinzugefügt.',
    totalIncome: 'Gesamteinnahmen',
    totalExpenses: 'Gesamtausgaben',
    netSavings: 'Nettoersparnis',
    savingsRate: 'Sparquote',
    budgetStatus: 'Budgetstatus',
    noTransactions: 'Keine Transaktionen gefunden. Fügen Sie eine hinzu!',
    submit: 'Speichern',
    cancel: 'Abbrechen',
    edit: 'Bearbeiten',
    delete: 'Löschen',
    languageName: 'Deutsch',
    recentTransactions: 'Aktuelle Transaktionen',
    monthlyOverview: 'Monatstrend',
    categoriesBreakdown: 'Ausgaben nach Kategorien',
    financialHealth: 'Finanzielle Gesundheit',
    financialHealthExcellent: 'Ausgezeichnet! Sie sparen einen großen Teil.',
    financialHealthGood: 'Gut. Ihre Ausgaben sind unter Kontrolle.',
    financialHealthWarning: 'Warnung. Ihre Ausgaben sind fast so hoch wie Ihre Einnahmen.',
    financialHealthCritical: 'Kritisch! Sie geben mehr aus, als Sie verdienen.',
    financialHealthSub: 'Dieser Indikator wird in Echtzeit aktualisiert, indem das Verhältnis von Einnahmen zu Ausgaben der aktuellen Monate analysiert wird.',
    netFiltered: 'Gefiltertes Netto',
    viewAllMonths: 'Alle Monate anzeigen',
    viewAllCategories: 'Alle Kategorien anzeigen',
    transaction: 'Transaktion',
    transactionsPlural: 'Transaktionen',
    searchPlaceholder: 'Transaktionen suchen...',
    all: 'Alle',
    receiptAttached: 'Belegfoto angehängt',
    editTransaction: 'Transaktion bearbeiten',
    newTransaction: 'Neue Transaktion',
    descPlaceholder: 'z.B. Mittagessen, Gehalt...',
    receiptPhotoOption: 'Belegfoto (Optional)',
    deleteTransaction: 'Transaktion löschen',
    deleteTxConfirm: 'Sind Sie sicher, dass Sie diese Transaktion löschen möchten?',
    autoCategoryHint: 'Die Kategorie wird automatisch von der KI ausgewählt, sobald Sie die Beschreibung verlassen.',
    deleteTxConfirmLong: 'Sind Sie sicher, dass Sie diese Transaktion löschen möchten? Diese Aktion ist irreversibel.',
    sortBy: 'Sortieren nach',
    sortNewest: 'Neueste',
    sortOldest: 'Älteste',
    sortHighest: 'Höchster Betrag',
    sortLowest: 'Niedrigster Betrag',
    monthFilter: 'Monat',
    mlPredictions: 'ML Vorhersagen',
    savingsGoals: 'Sparziele',
    allYears: 'Alle Jahre',
    welcomeBack: 'Willkommen zurück',
    dash: 'Dashboard',
    log: 'Ausgaben',
    goal: 'Ziel',
    createdWithAI: 'Erstellt mit Künstlicher Intelligenz.',
    balance: 'Saldo',
    budgetLimits: 'Budgetlimits (Diesen Monat)',
    budgetExceeded: 'Sie haben das festgelegte Limit überschritten!',
    budgetApproaching: 'Sie nähern sich dem Limit.',
    liquidityTrend: 'Kumulierter Vermögenstrend (Liquidität)',
    aiQuotaExceeded: 'KI-Kontingent überschritten. Bitte warten Sie eine Minute und versuchen Sie es erneut.',
    aiGenerationFailed: 'Fehler beim Generieren von KI-Empfehlungen.',
    aiInsightsSub: 'Basierend auf Ihrem Hauptbuch decken unsere Modelle Lecks und Optimierungsstrategien auf.',
    analyzeRegenerate: 'Analysieren & Erkenntnisse neu generieren',
    estMonthlySavings: 'Geschätzte monatliche Ersparnis',
    savingsRateImpact: 'Mögliche Erhöhung der Sparquote',
    noRecommendations: 'Keine Empfehlungen verfügbar',
    noRecommendationsDesc: 'Fügen Sie weitere Transaktionen hinzu, damit die KI Ihre Ausgabengewohnheiten analysieren kann.',
    potentialSavings: 'Mögliche monatliche Ersparnis:',
    allCategories: 'Alle Kategorien',
    signInDesc: 'Melden Sie sich an, um Ihre Finanzen zu verwalten',
    nameLabel: 'Name',
    yourNamePlaceholder: 'Dein Name',
    signInRegister: 'Anmelden / Registrieren',
    syncCodeDesc: 'Durch Eingabe einer E-Mail-Adresse und eines Passworts wird ein eindeutiger Synchronisierungscode erstellt, um auf anderen Geräten auf Ihre Daten zuzugreifen.',
    appearance: 'Erscheinungsbild',
    light: 'Hell',
    dark: 'Dunkel',
    system: 'System',
    signOut: 'Abmelden',
    data: 'Daten',
    dangerZone: 'Gefahrenzone',
    deleteDataDesc: 'Alle Daten löschen und von vorne beginnen. Diese Aktion ist irreversibel.',
    resetData: 'Daten zurücksetzen',
    areYouSure: 'Sind Sie sicher?',
    cancelBtn: 'Abbrechen',
    yesDelete: 'Ja, löschen'
  }
};
