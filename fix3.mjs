import fs from 'fs';
let app = fs.readFileSync('src/App.tsx', 'utf-8');
app = app.replace('import { Settings,  useState, useEffect } from "react";', 'import React, { useState, useEffect, useMemo } from "react";\nimport { Settings } from "lucide-react";');
fs.writeFileSync('src/App.tsx', app);
