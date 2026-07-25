import { Transaction } from "./types";

export const INITIAL_TRANSACTIONS: Transaction[] = [
  // Gennaio 2026
  {
    id: "seed-gen-inc-1",
    date: "2026-01-15",
    description: "Entrate Extra Gennaio",
    amount: 640.00,
    category: "Extra",
    type: "income"
  },
  {
    id: "seed-gen-inc-2",
    date: "2026-01-18",
    description: "Vinted / Lavoro Gennaio",
    amount: 6.92,
    category: "Vinted / Lavoro",
    type: "income"
  },
  {
    id: "seed-gen-exp-1",
    date: "2026-01-05",
    description: "Uscite cibo e amici",
    amount: 152.73,
    category: "Cibo / uscite con amici",
    type: "expense"
  },
  {
    id: "seed-gen-exp-2",
    date: "2026-01-10",
    description: "Parcheggio e trasporti",
    amount: 4.80,
    category: "Trasporti / Parcheggio",
    type: "expense"
  },
  {
    id: "seed-gen-exp-3",
    date: "2026-01-12",
    description: "Varie",
    amount: 123.00,
    category: "Varie",
    type: "expense"
  },
  {
    id: "seed-gen-exp-4",
    date: "2026-01-20",
    description: "Regali",
    amount: 60.89,
    category: "Regali / Trasferimenti",
    type: "expense"
  },
  {
    id: "seed-gen-exp-5",
    date: "2026-01-22",
    description: "Tecnologia",
    amount: 29.99,
    category: "Tecnologia",
    type: "expense"
  },
  {
    id: "seed-gen-exp-6",
    date: "2026-01-25",
    description: "Benzina auto",
    amount: 139.89,
    category: "Benzina / Macchina",
    type: "expense"
  },
  {
    id: "seed-gen-exp-7",
    date: "2026-01-28",
    description: "Spese viaggio",
    amount: 326.10,
    category: "Viaggi",
    type: "expense"
  },
  {
    id: "seed-gen-exp-8",
    date: "2026-01-30",
    description: "Acquisto farmacia",
    amount: 15.30,
    category: "Spese mediche e farmaci",
    type: "expense"
  },

  // Febbraio 2026
  {
    id: "seed-feb-inc-1",
    date: "2026-02-15",
    description: "Entrate Extra Febbraio",
    amount: 270.00,
    category: "Extra",
    type: "income"
  },
  {
    id: "seed-feb-inc-2",
    date: "2026-02-20",
    description: "Vinted / Lavoro Febbraio",
    amount: 46.28,
    category: "Vinted / Lavoro",
    type: "income"
  },
  {
    id: "seed-feb-exp-1",
    date: "2026-02-05",
    description: "Cena ristorante",
    amount: 118.98,
    category: "Cibo / uscite con amici",
    type: "expense"
  },
  {
    id: "seed-feb-exp-2",
    date: "2026-02-10",
    description: "Varie",
    amount: 101.86,
    category: "Varie",
    type: "expense"
  },
  {
    id: "seed-feb-exp-3",
    date: "2026-02-14",
    description: "Regali",
    amount: 82.50,
    category: "Regali / Trasferimenti",
    type: "expense"
  },
  {
    id: "seed-feb-exp-4",
    date: "2026-02-18",
    description: "Cartoleria acquisti",
    amount: 4.00,
    category: "Cartoleria",
    type: "expense"
  },
  {
    id: "seed-feb-exp-5",
    date: "2026-02-22",
    description: "Tecnologia cavo usb",
    amount: 16.98,
    category: "Tecnologia",
    type: "expense"
  },
  {
    id: "seed-feb-exp-6",
    date: "2026-02-25",
    description: "Rifornimento benzina",
    amount: 57.98,
    category: "Benzina / Macchina",
    type: "expense"
  },
  {
    id: "seed-feb-exp-7",
    date: "2026-02-26",
    description: "Macchinette caffè",
    amount: 2.40,
    category: "Macchinette",
    type: "expense"
  },

  // Marzo 2026
  {
    id: "seed-mar-inc-1",
    date: "2026-03-15",
    description: "Entrate Extra Marzo",
    amount: 540.00,
    category: "Extra",
    type: "income"
  },
  {
    id: "seed-mar-inc-2",
    date: "2026-03-18",
    description: "Vinted / Lavoro Marzo",
    amount: 90.00,
    category: "Vinted / Lavoro",
    type: "income"
  },
  {
    id: "seed-mar-exp-1",
    date: "2026-03-05",
    description: "Cena di compleanno",
    amount: 163.51,
    category: "Cibo / uscite con amici",
    type: "expense"
  },
  {
    id: "seed-mar-exp-2",
    date: "2026-03-10",
    description: "Spese Varie Marzo",
    amount: 93.98,
    category: "Varie",
    type: "expense"
  },
  {
    id: "seed-mar-exp-3",
    date: "2026-03-20",
    description: "Benzina auto",
    amount: 64.21,
    category: "Benzina / Macchina",
    type: "expense"
  },
  {
    id: "seed-mar-exp-4",
    date: "2026-03-22",
    description: "Monete macchinette",
    amount: 4.20,
    category: "Macchinette",
    type: "expense"
  },
  {
    id: "seed-mar-exp-5",
    date: "2026-03-25",
    description: "Spese mediche e visite",
    amount: 92.98,
    category: "Spese mediche e farmaci",
    type: "expense"
  },

  // Aprile 2026
  {
    id: "seed-apr-inc-1",
    date: "2026-04-15",
    description: "Lavoro Extra Aprile",
    amount: 445.00,
    category: "Extra",
    type: "income"
  },
  {
    id: "seed-apr-exp-1",
    date: "2026-04-05",
    description: "Cibo con amici Pasquetta",
    amount: 201.05,
    category: "Cibo / uscite con amici",
    type: "expense"
  },
  {
    id: "seed-apr-exp-2",
    date: "2026-04-08",
    description: "Parcheggio centro",
    amount: 11.00,
    category: "Trasporti / Parcheggio",
    type: "expense"
  },
  {
    id: "seed-apr-exp-3",
    date: "2026-04-10",
    description: "Varie",
    amount: 5.00,
    category: "Varie",
    type: "expense"
  },
  {
    id: "seed-apr-exp-4",
    date: "2026-04-14",
    description: "Accessorio tecnologico",
    amount: 17.62,
    category: "Tecnologia",
    type: "expense"
  },
  {
    id: "seed-apr-exp-5",
    date: "2026-04-20",
    description: "Farmaci e visite",
    amount: 216.38,
    category: "Spese mediche e farmaci",
    type: "expense"
  },
  {
    id: "seed-apr-exp-6",
    date: "2026-04-22",
    description: "Ripetizioni matematica",
    amount: 40.00,
    category: "Ripetizioni",
    type: "expense"
  },
  {
    id: "seed-apr-exp-7",
    date: "2026-04-25",
    description: "Spesa supermercato",
    amount: 5.60,
    category: "Spesa / alimenti",
    type: "expense"
  },
  {
    id: "seed-apr-exp-8",
    date: "2026-04-28",
    description: "Prenotazione campo tennis",
    amount: 24.00,
    category: "Tennis / racchetta",
    type: "expense"
  },

  // Maggio 2026
  {
    id: "seed-mag-inc-1",
    date: "2026-05-15",
    description: "Extra Maggio",
    amount: 205.00,
    category: "Extra",
    type: "income"
  },
  {
    id: "seed-mag-exp-1",
    date: "2026-05-05",
    description: "Uscite cibo e amici",
    amount: 102.04,
    category: "Cibo / uscite con amici",
    type: "expense"
  },
  {
    id: "seed-mag-exp-2",
    date: "2026-05-10",
    description: "Regali e pensieri",
    amount: 30.20,
    category: "Regali / Trasferimenti",
    type: "expense"
  },
  {
    id: "seed-mag-exp-3",
    date: "2026-05-20",
    description: "Ripetizioni fisica",
    amount: 40.00,
    category: "Ripetizioni",
    type: "expense"
  },

  // Giugno 2026
  {
    id: "seed-giu-inc-1",
    date: "2026-06-15",
    description: "Extra Giugno",
    amount: 501.46,
    category: "Extra",
    type: "income"
  },
  {
    id: "seed-giu-inc-2",
    date: "2026-06-20",
    description: "Lavoro Vinted Giugno",
    amount: 36.48,
    category: "Vinted / Lavoro",
    type: "income"
  },
  {
    id: "seed-giu-exp-1",
    date: "2026-06-05",
    description: "Aperitivi e cena amici",
    amount: 87.71,
    category: "Cibo / uscite con amici",
    type: "expense"
  },
  {
    id: "seed-giu-exp-2",
    date: "2026-06-10",
    description: "Parcheggio aeroporto",
    amount: 18.00,
    category: "Trasporti / Parcheggio",
    type: "expense"
  },
  {
    id: "seed-giu-exp-3",
    date: "2026-06-18",
    description: "Pieno benzina",
    amount: 189.67,
    category: "Benzina / Macchina",
    type: "expense"
  },
  {
    id: "seed-giu-exp-4",
    date: "2026-06-20",
    description: "Caffè e snack macchinette",
    amount: 3.90,
    category: "Macchinette",
    type: "expense"
  },
  {
    id: "seed-giu-exp-5",
    date: "2026-06-22",
    description: "Ripetizioni fine anno",
    amount: 100.00,
    category: "Ripetizioni",
    type: "expense"
  },
  {
    id: "seed-giu-exp-6",
    date: "2026-06-25",
    description: "Supermercato Esselunga",
    amount: 120.41,
    category: "Spesa / alimenti",
    type: "expense"
  },

  // Luglio 2026
  {
    id: "seed-lug-inc-1",
    date: "2026-07-15",
    description: "Entrate Extra Luglio",
    amount: 100.00,
    category: "Extra",
    type: "income"
  },
  {
    id: "seed-lug-inc-2",
    date: "2026-07-18",
    description: "Vendite Vinted Luglio",
    amount: 5.98,
    category: "Vinted / Lavoro",
    type: "income"
  },
  {
    id: "seed-lug-exp-1",
    date: "2026-07-05",
    description: "Uscite estive cibo",
    amount: 54.90,
    category: "Cibo / uscite con amici",
    type: "expense"
  },
  {
    id: "seed-lug-exp-2",
    date: "2026-07-08",
    description: "Autostrada e parcheggio",
    amount: 15.32,
    category: "Trasporti / Parcheggio",
    type: "expense"
  },
  {
    id: "seed-lug-exp-3",
    date: "2026-07-10",
    description: "Regalo compleanno",
    amount: 15.00,
    category: "Regali / Trasferimenti",
    type: "expense"
  },
  {
    id: "seed-lug-exp-4",
    date: "2026-07-11",
    description: "Cancelleria per ufficio",
    amount: 1.50,
    category: "Cartoleria",
    type: "expense"
  },
  {
    id: "seed-lug-exp-5",
    date: "2026-07-12",
    description: "Acquisto cover cellulare",
    amount: 9.99,
    category: "Tecnologia",
    type: "expense"
  },
  {
    id: "seed-lug-exp-6",
    date: "2026-07-20",
    description: "Benzina viaggio",
    amount: 62.45,
    category: "Benzina / Macchina",
    type: "expense"
  },
  {
    id: "seed-lug-exp-7",
    date: "2026-07-21",
    description: "Merenda macchinette",
    amount: 0.60,
    category: "Macchinette",
    type: "expense"
  },
  {
    id: "seed-lug-exp-8",
    date: "2026-07-25",
    description: "Farmaci da viaggio",
    amount: 15.49,
    category: "Spese mediche e farmaci",
    type: "expense"
  }
];

export const RAW_SPREADSHEET_SAMPLE = `Liquidità - anno 2026

Saldo iniziale	276,52	71,25	2,83	213,95	79,86	68,12	74,78	21,00	21,00	21,00	21,00	21,00

INCASSI (a)
Paghetta	0	0	0	0	0	0	0	0	0	0	0	0
Extra	640,00	270,00	540,00	445,00	205,00	501,46	100,00	0	0	0	0	0
Vinted / Lavoro	6,92	46,28	90,00	0	0	36,48	5,98	0	0	0	0	0
Totale (a)	646,92	316,28	630,00	445,00	205,00	537,41	105,98	0	0	0	0	0

SPESE (b)
Fondo accantonamento	0	0	0	0	0	0	0	0	0	0	0	0
Cibo / uscite con amici	152,73	118,98	163,51	201,05	102,04	87,71	54,90	0	0	0	0	0
Trasporti / Parcheggio	4,80	0	0	11,00	0	18,00	15,32	0	0	0	0	0
Varie	123,00	101,86	93,98	5,00	0	0	0	0	0	0	0	0
Strumenti Musicali	0	0	0	0	0	0	0	0	0	0	0	0
Regali / Trasferimenti	60,89	82,50	0	20,50	30,20	0	15,00	0	0	0	0	0
Cartoleria	0	4,00	0	0	0	0	1,50	0	0	0	0	0
Tecnologia	29,99	16,98	0	17,62	0	0	9,99	0	0	0	0	0
Benzina / Macchina	139,89	57,98	64,21	0	0	189,67	62,45	0	0	0	0	0
Macchinette	0	2,40	4,20	2,10	3,90	0	0,60	0	0	0	0	0
Viaggi	326,10	0	0	0	0	0	0	0	0	0	0	0
Spese mediche e farmaci	15,30	0	92,98	216,38	0	15,49	0	0	0	0	0	0
Vestiti / Scarpe	0	0	0	0	0	0	0	0	0	0	0	0
Ripetizioni	0	0	0	40,00	40,00	100,00	0	0	0	0	0	0
Spesa / alimenti	0	0	0	5,60	0	120,41	0	0	0	0	0	0
Tennis / racchetta	0	0	0	24,00	0	0	0	0	0	0	0	0
Totale (b)	852,19	384,70	418,88	579,09	216,74	531,28	159,76	0	0	0	0	0

Differenza (a-b)	-205,27	-68,42	211,12	-134,09	-11,74	6,66	-53,78	0	0	0	0	0
Saldo finale	71,25	2,83	213,95	79,86	68,12	74,78	21,00	21,00	21,00	21,00	21,00	21,00`;

export const INITIAL_RECOMMENDATIONS = [
  {
    id: "rec-1",
    category: "Cibo / uscite con amici",
    title: "Ottimizza le Uscite Gastronomiche",
    description: "Le spese per 'Cibo / uscite con amici' rappresentano circa il 25% delle tue uscite totali (€880.92 complessivi). Cerca di limitare le cene fuori a 1 volta a settimana o organizza cene a casa con gli amici.",
    potentialSavings: 45.00,
    priority: "high",
    impactExplanation: "Risparmierai oltre €540 all'anno, che potrai destinare al tuo fondo vacanze o investimenti."
  },
  {
    id: "rec-2",
    category: "Benzina / Macchina",
    title: "Pianifica i Viaggi e Condividi l'Auto",
    description: "Hai speso €630.64 in carburante nei primi 7 mesi, con picchi notevoli a Gennaio e Giugno. Considera il carpooling con colleghi o amici, oppure l'utilizzo di mezzi pubblici per i tragitti brevi.",
    potentialSavings: 30.00,
    priority: "medium",
    impactExplanation: "Un risparmio di circa €360 annui con un impatto positivo anche sulla sostenibilità ambientale."
  },
  {
    id: "rec-3",
    category: "Viaggi",
    title: "Pianifica i Viaggi in Anticipo",
    description: "La spesa di €326.10 a Gennaio indica un acquisto impulsivo o last-minute. Imposta avvisi di prezzo per i voli e prenota gli alloggi con almeno 3 mesi di anticipo per usufruire delle tariffe migliori.",
    potentialSavings: 25.00,
    priority: "low",
    impactExplanation: "Ti consentirà di goderti le vacanze riducendo l'ansia finanziaria da esborso improvviso."
  },
  {
    id: "rec-4",
    category: "Macchinette",
    title: "Evita gli Snack alle Macchinette",
    description: "Anche se sembrano piccole spese (€2.40, €4.20, €3.90), si accumulano costantemente. Porta snack salutari, frutta o caffè da casa per azzerare queste spese non necessarie.",
    potentialSavings: 15.00,
    priority: "low",
    impactExplanation: "Un piccolo gesto quotidiano che libera budget per attività più gratificanti e migliora la tua salute fisica."
  }
];
