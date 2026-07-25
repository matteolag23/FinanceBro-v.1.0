const fs = require('fs');
let content = fs.readFileSync('src/components/TransactionsView.tsx', 'utf-8');

// Add state
content = content.replace(
  '  const [isEditing, setIsEditing] = useState(false);\n  const [editingId, setEditingId] = useState<string | null>(null);',
  '  const [isEditing, setIsEditing] = useState(false);\n  const [editingId, setEditingId] = useState<string | null>(null);\n  const [isManageCategoriesOpen, setIsManageCategoriesOpen] = useState(false);'
);

fs.writeFileSync('src/components/TransactionsView.tsx', content);
