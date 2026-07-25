import fs from 'fs';

let content = fs.readFileSync('src/components/TransactionsView.tsx', 'utf-8');

const cameraCode = `
              <div className="pt-2 border-t border-slate-100 dark:border-slate-800">
                <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2">
                  {lang === "it" ? "Foto Ricevuta (Opzionale)" : "Receipt Photo (Optional)"}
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
`;

content = content.replace(
  '{/* Footer Buttons */}',
  cameraCode + '\n              {/* Footer Buttons */}'
);

fs.writeFileSync('src/components/TransactionsView.tsx', content);
console.log('Inserted camera code');
