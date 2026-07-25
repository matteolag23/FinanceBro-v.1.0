import fs from 'fs';

let t = fs.readFileSync('src/types.ts', 'utf-8');
t = t.replace(
  /'L\\'algoritmo riconosce la struttura del foglio Excel "Liquidità 2026" mostrato in figura, dividendo le entrate \(INCASSI\) e le uscite \(SPESE\) mese per mese\.'/,
  "'L\\'algoritmo riconosce la struttura del foglio Excel mostrato in figura, dividendo le entrate (INCASSI) e le uscite (SPESE) mese per mese.'"
);
fs.writeFileSync('src/types.ts', t);

