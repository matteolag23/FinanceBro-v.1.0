import fs from 'fs';

let content = fs.readFileSync('src/components/TransactionsView.tsx', 'utf-8');

// Add import
content = content.replace(
  'import {',
  'import CameraCapture from "./CameraCapture";\nimport {'
);
content = content.replace(
  'Filter,\n} from "lucide-react";',
  'Filter,\n  Camera,\n} from "lucide-react";'
);

// Add receiptImage state
content = content.replace(
  'const [date, setDate] = useState(new Date().toISOString().split("T")[0]);',
  'const [date, setDate] = useState(new Date().toISOString().split("T")[0]);\n  const [receiptImage, setReceiptImage] = useState<string | null>(null);'
);

// Add receiptImage reset
content = content.replace(
  'setDate(new Date().toISOString().split("T")[0]);\n    setAutoCategorize(true);',
  'setDate(new Date().toISOString().split("T")[0]);\n    setReceiptImage(null);\n    setAutoCategorize(true);'
);

// Set receiptImage on edit
content = content.replace(
  'setDate(tx.date);\n    setAutoCategorize(false);',
  'setDate(tx.date);\n    setReceiptImage(tx.receiptImage || null);\n    setAutoCategorize(false);'
);

// Include receiptImage in submit
content = content.replace(
  'date,\n    };',
  'date,\n      receiptImage,\n    };'
);

fs.writeFileSync('src/components/TransactionsView.tsx', content);
console.log('Patched state in TransactionsView.tsx');
