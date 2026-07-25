import fs from 'fs';
let sv = fs.readFileSync('src/components/SettingsView.tsx', 'utf-8');
sv = sv.replace(
  'import { User } from "firebase/auth";',
  'import { CustomUser } from "./LoginView";'
);
sv = sv.replace(
  'user?: User | null;',
  'user?: CustomUser | null;'
);
fs.writeFileSync('src/components/SettingsView.tsx', sv);
