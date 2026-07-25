const fs = require('fs');
let content = fs.readFileSync('src/components/SettingsView.tsx', 'utf-8');

content = content.replace(
  'import React, { useState } from "react";',
  'import React, { useState, useRef } from "react";'
);

content = content.replace(
  'const [showSavedMsg, setShowSavedMsg] = useState(false);',
  'const [showSavedMsg, setShowSavedMsg] = useState(false);\n  const saveTimeoutRef = useRef<NodeJS.Timeout | null>(null);'
);

content = content.replace(
  `      if (key.trim().startsWith("AIza")) {
        setShowSavedMsg(true);
        setTimeout(() => setShowSavedMsg(false), 3000);
      }`,
  `      if (key.trim().startsWith("AIza")) {
        setShowSavedMsg(true);
        if (saveTimeoutRef.current) clearTimeout(saveTimeoutRef.current);
        saveTimeoutRef.current = setTimeout(() => setShowSavedMsg(false), 3000);
      }`
);

fs.writeFileSync('src/components/SettingsView.tsx', content);
