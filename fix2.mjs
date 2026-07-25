import fs from 'fs';

let app = fs.readFileSync('src/App.tsx', 'utf-8');
app = app.replace('import React, { useState, useEffect } from "react";', 'import React, { useState, useEffect, useMemo } from "react";');
fs.writeFileSync('src/App.tsx', app);

let dash = fs.readFileSync('src/components/DashboardView.tsx', 'utf-8');
dash = dash.replace('if (dateObj.getFullYear() === selectedYear) {\n        const monthIndex = dateObj.getMonth();', 'const monthIndex = dateObj.getMonth();\n        if (true) {');
dash = dash.replace(', selectedYear]);', ']);');
fs.writeFileSync('src/components/DashboardView.tsx', dash);

