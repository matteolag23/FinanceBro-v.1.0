import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
app.use(express.json({ limit: "5mb" }));

const PORT = 3000;

// Lazy getter for GoogleGenAI SDK client
let aiClient: GoogleGenAI | null = null;
function getGeminiClient(customKey?: string): GoogleGenAI {
  const key = customKey; // Use only the user-provided key
  if (!key || key.trim() === "") {
    throw new Error("Devi inserire la tua chiave API Gemini nelle Impostazioni per utilizzare l'Intelligenza Artificiale.");
  }
  return new GoogleGenAI({
    apiKey: key,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
}

// Allowed Italian categories
const CATEGORIES_IT = {
  income: [
    "Paghetta",
    "Extra",
    "Vinted / Lavoro"
  ],
  expense: [
    "Fondo accantonamento spese future",
    "Cibo / uscite con amici",
    "Trasporti / Parcheggio",
    "Varie",
    "Strumenti Musicali",
    "Regali / Trasferimenti",
    "Cartoleria",
    "Tecnologia",
    "Benzina / Macchina",
    "Macchinette",
    "Viaggi",
    "Spese mediche e farmaci",
    "Vestiti / Scarpe",
    "Ripetizioni",
    "Spesa / alimenti",
    "Tennis / racchetta",
    "Spese future"
  ]
};

// 1. Endpoint for Transaction Auto-Categorization
app.post("/api/categorize", async (req, res) => {
  try {
    const { description, type } = req.body;
    if (!description || !type) {
      return res.status(400).json({ error: "Missing description or type in request body" });
    }

    const customKey = req.headers["x-gemini-api-key"] as string | undefined;
    const ai = getGeminiClient(customKey);
    const allowedCategories = type === "income" ? CATEGORIES_IT.income : CATEGORIES_IT.expense;

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: `Categorizza questa transazione per favore:\nDescrizione: "${description}"\nTipo: "${type === "income" ? "Entrata (Income)" : "Uscita (Expense)"}"`,
      config: {
        systemInstruction: `Sei un esperto di finanza personale. Devi categorizzare la transazione data in una delle seguenti categorie italiane ammesse.
Categorie ammesse:
${allowedCategories.map(c => `- ${c}`).join("\n")}

Scegli la categoria più attinente e logica dalla lista fornita. Se non c'è una corrispondenza esatta, scegli quella più vicina per significato. Rispondi RIGIDAMENTE in formato JSON con la proprietà "category".`,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            category: {
              type: Type.STRING,
              description: "La categoria italiana selezionata dalla lista fornita."
            }
          },
          required: ["category"]
        }
      }
    });

    const text = response.text || "";
    const result = JSON.parse(text);
    return res.json({ category: result.category });
  } catch (err: any) {
    
if (err.status !== 429 && !(err.message && err.message.includes("429")) && !(err.message && err.message.includes("Quota exceeded"))) {
  console.error("Error in /api/categorize:", err);
}

    if (err.status === 429 || (err.message && err.message.includes("429")) || (err.message && err.message.includes("Quota exceeded"))) {
      return res.status(429).json({ error: "AI Quota exceeded" });
    }
    return res.status(500).json({ error: err.message || "Failed to auto-categorize transaction" });
  }
});

// 2. Endpoint for Savings Recommendations
app.post("/api/recommendations", async (req, res) => {
  try {
    const { transactions, lang } = req.body;
    // We can proceed even with empty transactions by providing general recommendations based on the target Excel categories.
    const userTransactions = (transactions || []).filter(t => t.category !== "Rettifica");

    const customKey = req.headers["x-gemini-api-key"] as string | undefined;
    const ai = getGeminiClient(customKey);

    const transactionsSummary = userTransactions.length > 0 
      ? JSON.stringify(userTransactions.map((t: any) => ({
          date: t.date,
          description: t.description,
          amount: t.amount,
          category: t.category,
          type: t.type
        })))
      : "Nessuna transazione registrata ancora (l'utente ha solo iniziato). Fornisci dei consigli intelligenti generali basati sulle categorie classiche di bilancio italiano.";

    const systemInstructionText = lang === "en"
      ? `You are a financial advisor. Analyze the user's transactions and provide a list of 4 actionable, highly personalized monthly saving recommendations.
For each recommendation, suggest a specific category, a catchy title, a concrete description of how to save, an estimated potential savings amount in Euros (number), a priority level ('high', 'medium', or 'low'), and an impact explanation.
Always write the title, description, and impact explanation in English.`
      : `Sei un consulente finanziario esperto. Analizza le transazioni dell'utente e fornisci una lista di 4 consigli di risparmio mensili, azionabili e personalizzati basati sulle loro abitudini di spesa.
Per ogni consiglio, indica la categoria di spesa, un titolo accattivante, una descrizione concreta su come risparmiare, un importo stimato di risparmio mensile potenziale in Euro (numero), un livello di priorità ('high', 'medium' o 'low') e una spiegazione dell'impatto.
Scrivi rigorosamente il titolo, la descrizione e la spiegazione dell'impatto in italiano.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: `Ecco le transazioni correnti dell'utente per l'analisi:\n${transactionsSummary}`,
      config: {
        systemInstruction: systemInstructionText,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            recommendations: {
              type: Type.ARRAY,
              description: "Lista di consigli di risparmio",
              items: {
                type: Type.OBJECT,
                properties: {
                  category: { type: Type.STRING, description: "La categoria di spesa coinvolta (es. Cibo / uscite con amici, Trasporti, ecc.)" },
                  title: { type: Type.STRING, description: "Un titolo breve e motivante per il consiglio" },
                  description: { type: Type.STRING, description: "Spiegazione dettagliata e pratica su come ridurre la spesa" },
                  potentialSavings: { type: Type.NUMBER, description: "Risparmio mensile stimato in Euro" },
                  priority: { type: Type.STRING, description: "Livello di priorità: high, medium, low" },
                  impactExplanation: { type: Type.STRING, description: "La motivazione di lungo termine del risparmio ottenuto" }
                },
                required: ["category", "title", "description", "potentialSavings", "priority", "impactExplanation"]
              }
            }
          },
          required: ["recommendations"]
        }
      }
    });

    const text = response.text || "";
    const result = JSON.parse(text);
    return res.json({ recommendations: result.recommendations });
  } catch (err: any) {
    
if (err.status !== 429 && !(err.message && err.message.includes("429")) && !(err.message && err.message.includes("Quota exceeded"))) {
  console.error("Error in /api/recommendations:", err);
}

    if (err.status === 429 || (err.message && err.message.includes("429")) || (err.message && err.message.includes("Quota exceeded"))) {
      return res.status(429).json({ error: "AI Quota exceeded" });
    }
    return res.status(500).json({ error: err.message || "Failed to generate recommendations" });
  }
});

// 3. Endpoint for AI-powered Spreadsheet Import (Robust: supports Pivot grids and Tabular list CSV/Excel, auto-categorizing if category missing)
app.post("/api/import-spreadsheet", async (req, res) => {
  try {
    const { rawText } = req.body;
    if (!rawText) {
      return res.status(400).json({ error: "Missing rawText in request body" });
    }

    const customKey = req.headers["x-gemini-api-key"] as string | undefined;
    const ai = getGeminiClient(customKey);

    const promptText = `Ecco il contenuto del foglio Excel o CSV caricato/copiato dall'utente:\n\n${rawText}\n\nSi prega di analizzarlo ed estrarre tutte le transazioni individuali.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: promptText,
      config: {
        systemInstruction: `Sei un analista finanziario esperto ed un sofisticato parser di fogli di calcolo. Il tuo compito è estrarre una lista piatta di transazioni individuali (entrate e uscite) dal testo fornito.
Identifica l'anno di riferimento analizzando il testo fornito (ad esempio cercando anni come 2024, 2025, 2026, 2027, ecc. in titoli, intestazioni o righe). Se trovi un anno specifico, usa quell'anno per compilare le date di tutte le transazioni. Se non riesci ad identificare alcun anno, usa l'anno corrente 2026 come default.

Il testo in ingresso può presentarsi in uno dei due seguenti formati:

Formato A: Una griglia Pivot Mese-Categoria (come il foglio 'Liquidità [Anno]')
- Colonne corrispondenti ai mesi abbreviati italiani: "gen" (Gennaio), "feb", "mar", "apr", "mag", "giu", "lug", "ago", "set", "ott", "nov", "dic".
- Righe corrispondenti a categorie come "Paghetta", "Extra", "Vinted / Lavoro", "Cibo / uscite con amici", "Trasporti / Parcheggio", "Varie", "Benzina / Macchina", ecc.
- Per ogni cella con un valore numerico maggiore di 0 associata a un mese (colonna) e ad una categoria (riga), genera una transazione singola impostando la data come [Anno]-[Mese]-15 (es. "2025-01-15" per gennaio dell'anno identificato 2025).

Formato B: Una tabella sequenziale standard (CSV, TSV o tab-delimited)
- Righe contenenti colonne come Data (o Date), Descrizione (o Description / Causale), Importo (o Amount / Valore), Categoria (o Category) [opzionale].
- Devi riconoscere e mappare queste colonne in modo flessibile indipendentemente dalla lingua (italiano o inglese).
- Estrai l'anno reale indicato nella colonna della data. Se la riga riporta es. "12/03/25" o "2025-03-12", la data estratta deve rispecchiare correttamente l'anno 2025.
- Se la colonna 'Categoria' non è presente, o contiene valori vuoti/indeterminati, DEVI categorizzare la transazione in modo automatico basandoti sulla descrizione, sul tipo e sull'importo, scegliendo una delle categorie italiane ammesse.

Regole di Categorizzazione e Segno dell'Importo:
- Le categorie ufficiali ammesse per le entrate (incomes) sono: ["Paghetta", "Extra", "Vinted / Lavoro"]
- Le categorie ufficiali ammesse per le uscite (expenses) sono: ["Fondo accantonamento spese future", "Cibo / uscite con amici", "Trasporti / Parcheggio", "Varie", "Strumenti Musicali", "Regali / Trasferimenti", "Cartoleria", "Tecnologia", "Benzina / Macchina", "Macchinette", "Viaggi", "Spese mediche e farmaci", "Vestiti / Scarpe", "Ripetizioni", "Spesa / alimenti", "Tennis / racchetta", "Spese future"]
- L'importo (amount) deve essere memorizzato come numero reale POSITIVO per le entrate ('income') e NEGATIVO per le uscite ('expense'). Ad esempio, se l'utente indica "15" o "-15" sotto una categoria di spesa, l'importo finale estratto deve essere "-15" ed il tipo deve essere 'expense'.

Restituisci rigidamente un oggetto JSON contenente un array di transazioni strutturate con data (YYYY-MM-DD), descrizione, importo (numero reale), categoria (dalla lista sopra), e tipo ('income' o 'expense'). Non includere commenti o markdown esterni al JSON.`,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            transactions: {
              type: Type.ARRAY,
              description: "Lista di transazioni estratte",
              items: {
                type: Type.OBJECT,
                properties: {
                  date: { type: Type.STRING, description: "Data della transazione nel formato YYYY-MM-DD (es. 2025-01-15 o 2026-02-15)" },
                  description: { type: Type.STRING, description: "Breve descrizione descrittiva" },
                  amount: { type: Type.NUMBER, description: "Importo della transazione (positivo per entrate, negativo per uscite)" },
                  category: { type: Type.STRING, description: "La categoria italiana esatta mossa dalla lista ammessa" },
                  type: { type: Type.STRING, description: "Tipo della transazione: 'income' o 'expense'" }
                },
                required: ["date", "description", "amount", "category", "type"]
              }
            }
          },
          required: ["transactions"]
        }
      }
    });

    const text = response.text || "";
    const result = JSON.parse(text);
    return res.json({ transactions: result.transactions });
  } catch (err: any) {
    
if (err.status !== 429 && !(err.message && err.message.includes("429")) && !(err.message && err.message.includes("Quota exceeded"))) {
  console.error("Error in /api/import-spreadsheet:", err);
}

    if (err.status === 429 || (err.message && err.message.includes("429")) || (err.message && err.message.includes("Quota exceeded"))) {
      return res.status(429).json({ error: "AI Quota exceeded" });
    }
    return res.status(500).json({ error: err.message || "Failed to parse spreadsheet with AI" });
  }
});

// 4. Endpoint for Predictive ML Expense Forecasting
app.post("/api/predictions", async (req, res) => {
  try {
    const { transactions, budgets, lang } = req.body;
    const userTransactions = (transactions || []).filter(t => t.category !== "Rettifica");
    const userBudgets = budgets || [];

    const customKey = req.headers["x-gemini-api-key"] as string | undefined;
    const ai = getGeminiClient(customKey);

    const transactionsSummary = userTransactions.length > 0
      ? JSON.stringify(userTransactions.map((t: any) => ({
          date: t.date,
          amount: t.amount,
          category: t.category,
          type: t.type
        })))
      : "Nessuna transazione registrata ancora.";

    const budgetsSummary = JSON.stringify(userBudgets);

    const systemInstructionText = lang === "en"
      ? `You are an expert financial machine learning model. Analyze the user's historical transactions by category and month, detect spending trends, and predict next month's spending (the month following the last logged transaction) for EACH expense category.
Compare the predicted spend to the user's budget limits to flag potential overspending risks.
Return a structured JSON object with predictions. For each prediction, include:
- category: The expense category string.
- predictedAmount: Predicted monthly spending (number, positive float).
- historicalAverage: Average monthly spend for this category in the past (number).
- trendDirection: 'up' | 'down' | 'stable'
- confidenceScore: Model confidence percentage (integer, 0-100).
- riskLevel: Overspending risk level: 'high' (exceeds budget), 'medium' (close to budget, >85%), 'low' (well below budget).
- analysis: A clear, concise explanation of the prediction and spending habits (in English).`
      : `Sei un modello avanzato di machine learning applicato alla finanza personale. Analizza lo storico delle transazioni dell'utente aggregate per categoria e per mese, rileva i trend di spesa ed esegui una previsione di spesa per il mese successivo (quello immediatamente seguente l'ultimo registrato) per CIASCUNA categoria di uscita.
Confronta la spesa prevista con i limiti di budget dell'utente per evidenziare potenziali aree di sforamento del budget.
Restituisci un oggetto JSON strutturato con le previsioni. Per ciascuna categoria di uscita restituisci:
- category: La categoria italiana esatta.
- predictedAmount: Importo previsto per il prossimo mese (numero reale positivo).
- historicalAverage: Spesa media mensile storica in quella categoria (numero reale positivo).
- trendDirection: 'up' (in crescita), 'down' (in calo), 'stable' (stabile)
- confidenceScore: Grado di confidenza del modello in percentuale (intero, 0-100).
- riskLevel: Livello di rischio sforamento budget rispetto al limite: 'high' (supera il budget), 'medium' (vicino al budget, >85%), 'low' (sicuro, ampiamente sotto il budget).
- analysis: Una spiegazione chiara, motivata e concisa del trend e della previsione (rigorosamente in italiano).`;

    const promptText = `Transazioni storiche:\n${transactionsSummary}\n\nLimiti di budget correnti:\n${budgetsSummary}`;

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: promptText,
      config: {
        systemInstruction: systemInstructionText,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            predictions: {
              type: Type.ARRAY,
              description: "Previsioni di spesa mensile per categoria",
              items: {
                type: Type.OBJECT,
                properties: {
                  category: { type: Type.STRING, description: "La categoria di uscita" },
                  predictedAmount: { type: Type.NUMBER, description: "Importo stimato previsto per il mese prossimo" },
                  historicalAverage: { type: Type.NUMBER, description: "Media mensile di spesa passata" },
                  trendDirection: { type: Type.STRING, description: "Direzione del trend: up, down, stable" },
                  confidenceScore: { type: Type.INTEGER, description: "Percentuale di confidenza 0-100" },
                  riskLevel: { type: Type.STRING, description: "Rischio sforamento budget: high, medium, low" },
                  analysis: { type: Type.STRING, description: "Analisi testuale del modello" }
                },
                required: ["category", "predictedAmount", "historicalAverage", "trendDirection", "confidenceScore", "riskLevel", "analysis"]
              }
            }
          },
          required: ["predictions"]
        }
      }
    });

    const text = response.text || "";
    const result = JSON.parse(text);
    return res.json({ predictions: result.predictions });
  } catch (err: any) {
    
if (err.status !== 429 && !(err.message && err.message.includes("429")) && !(err.message && err.message.includes("Quota exceeded"))) {
  console.error("Error in /api/predictions:", err);
}

    if (err.status === 429 || (err.message && err.message.includes("429")) || (err.message && err.message.includes("Quota exceeded"))) {
      return res.status(429).json({ error: "AI Quota exceeded" });
    }
    return res.status(500).json({ error: err.message || "Failed to generate expense predictions" });
  }
});

// 5. Endpoint for Personalized AI Savings Goals Generation
app.post("/api/savings-goals", async (req, res) => {
  try {
    const { transactions, lang } = req.body;
    const userTransactions = (transactions || []).filter(t => t.category !== "Rettifica");

    const customKey = req.headers["x-gemini-api-key"] as string | undefined;
    const ai = getGeminiClient(customKey);

    const transactionsSummary = userTransactions.length > 0
      ? JSON.stringify(userTransactions.map((t: any) => ({
          date: t.date,
          amount: t.amount,
          category: t.category,
          type: t.type
        })))
      : "Nessuna transazione.";

    const systemInstructionText = lang === "en"
      ? `You are an expert financial planner. Analyze the user's spending habits and identify areas of excessive spending or high potential for saving.
Generate 3 realistic, personalized, and highly motivational savings goals.
Examples of target goals:
- "Save €50 this month by reducing outings with friends"
- "Set a house downpayment savings goal of 10% of your monthly income"
Return a JSON object containing an array of savings goals. For each goal:
- id: A unique string id (e.g., "goal-food-1")
- category: The primary category involved (e.g. "Cibo / uscite con amici", "Paghetta", or "Generale")
- title: A short, motivating title (in English)
- targetAmount: The target savings or allocation amount in Euro (number)
- description: A clear description of the goal and how to achieve it (e.g. "Save €50 this month by reducing dining out") (in English)
- reasoning: Short data-driven explanation of why this goal was chosen based on their transactions (in English)`
      : `Sei un consulente di pianificazione finanziaria personale. Analizza le abitudini di spesa dell'utente per identificare aree di spesa eccessiva o elevato potenziale di risparmio.
Genera 3 obiettivi di risparmio realistici, misurabili e altamente motivanti basati sulla loro situazione reale.
Esempi di obiettivi:
- "Risparmia 50€ questo mese riducendo le spese per i pasti fuori casa"
- "Imposta un obiettivo di risparmio per un acconto casa del 10% del tuo reddito mensile"
Restituisci un oggetto JSON contenente un array di obiettivi di risparmio. Per ogni obiettivo includi:
- id: Un ID stringa unico (es. "goal-cibo-1")
- category: La categoria principale coinvolta (es. "Cibo / uscite con amici", "Extra", "Generale")
- title: Un titolo breve e motivante (rigorosamente in italiano)
- targetAmount: L'importo target di risparmio o allocazione in Euro (numero)
- description: La spiegazione chiara e pratica dell'obiettivo e come raggiungerlo (es. "Risparmia 50€ questo mese riducendo le spese per i pasti fuori casa") (rigorosamente in italiano)
- reasoning: Una spiegazione basata sui dati reali che motiva la scelta dell'obiettivo (rigorosamente in italiano)`;

    const promptText = `Transazioni storiche dell'utente:\n${transactionsSummary}`;

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: promptText,
      config: {
        systemInstruction: systemInstructionText,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            goals: {
              type: Type.ARRAY,
              description: "Lista di obiettivi di risparmio proposti",
              items: {
                type: Type.OBJECT,
                properties: {
                  id: { type: Type.STRING, description: "ID unico" },
                  category: { type: Type.STRING, description: "Categoria di riferimento o 'Generale'" },
                  title: { type: Type.STRING, description: "Titolo dell'obiettivo" },
                  targetAmount: { type: Type.NUMBER, description: "Importo target mensile in Euro" },
                  description: { type: Type.STRING, description: "Cosa fare concretamente" },
                  reasoning: { type: Type.STRING, description: "Perché è stato proposto" }
                },
                required: ["id", "category", "title", "targetAmount", "description", "reasoning"]
              }
            }
          },
          required: ["goals"]
        }
      }
    });

    const text = response.text || "";
    const result = JSON.parse(text);
    return res.json({ goals: result.goals });
  } catch (err: any) {
    
if (err.status !== 429 && !(err.message && err.message.includes("429")) && !(err.message && err.message.includes("Quota exceeded"))) {
  console.error("Error in /api/savings-goals:", err);
}

    if (err.status === 429 || (err.message && err.message.includes("429")) || (err.message && err.message.includes("Quota exceeded"))) {
      return res.status(429).json({ error: "AI Quota exceeded" });
    }
    return res.status(500).json({ error: err.message || "Failed to generate savings goals" });
  }
});

// Vite Middleware & static assets
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`[Server] Budget Personal Finance AI running on http://localhost:${PORT}`);
  });
}

startServer();
