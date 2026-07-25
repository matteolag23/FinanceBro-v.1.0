const fs = require('fs');
let content = fs.readFileSync('src/App.tsx', 'utf-8');

// add imports
content = content.replace(
  '} from "lucide-react";',
  '  RotateCcw,\n  RotateCw,\n} from "lucide-react";'
);

// replace blockers
const newBlockers = `
    {/* Landscape blocker for mobile */}
    <div className="hidden landscape:flex md:!hidden fixed inset-0 z-[1000] bg-slate-950 flex-col items-center justify-center p-6 text-white text-center">
      <RotateCcw className="w-16 h-16 mb-6 text-blue-500 animate-pulse" />
      <h2 className="text-2xl font-bold mb-3">Ruota il dispositivo</h2>
      <p className="text-slate-400 text-base max-w-xs">Per un'esperienza ottimale su cellulare, utilizza l'app in modalità verticale.</p>
    </div>

    {/* Portrait blocker for tablets */}
    <div className="hidden portrait:md:flex portrait:lg:hidden fixed inset-0 z-[1000] bg-slate-950 flex-col items-center justify-center p-6 text-white text-center">
      <RotateCw className="w-16 h-16 mb-6 text-blue-500 animate-pulse" />
      <h2 className="text-2xl font-bold mb-3">Ruota il tablet</h2>
      <p className="text-slate-400 text-base max-w-xs">Per un'esperienza ottimale, utilizza l'app in modalità orizzontale.</p>
    </div>
`;

content = content.replace(
  /<div className="hidden landscape:flex md:!hidden fixed inset-0 z-\[1000\] bg-slate-950 flex-col items-center justify-center p-6 text-white text-center">[\s\S]*?<\/div>/,
  newBlockers.trim()
);

fs.writeFileSync('src/App.tsx', content);
