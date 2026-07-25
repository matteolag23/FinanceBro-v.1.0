import fs from 'fs';

let content = fs.readFileSync('src/components/TransactionsView.tsx', 'utf-8');

// Add deleteConfirmId state
content = content.replace(
  'const [isOpen, setIsOpen] = useState(false);',
  'const [isOpen, setIsOpen] = useState(false);\n  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);'
);

// Replace button onClick for delete
content = content.replace(
  'onClick={() => onDeleteTransaction(tx.id)}',
  'onClick={() => setDeleteConfirmId(tx.id)}'
);

// Add the modal rendering
const modalCode = `
      {/* Delete Confirmation Modal */}
      {deleteConfirmId && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 rounded-2xl w-full max-w-sm p-6 shadow-xl border border-slate-200 dark:border-slate-800 animate-in fade-in zoom-in-95 duration-200">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">
              {lang === "it" ? "Elimina Transazione" : "Delete Transaction"}
            </h3>
            <p className="text-slate-600 dark:text-slate-400 mb-6 text-sm">
              {lang === "it" 
                ? "Sei sicuro di voler eliminare questa transazione? L'azione è irreversibile." 
                : "Are you sure you want to delete this transaction? This action is irreversible."}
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
                {lang === "it" ? "Elimina" : "Delete"}
              </button>
            </div>
          </div>
        </div>
      )}
`;

content = content.replace('</div>\n  );\n}\n', modalCode + '    </div>\n  );\n}\n');

fs.writeFileSync('src/components/TransactionsView.tsx', content);
console.log('Added delete confirm modal');
