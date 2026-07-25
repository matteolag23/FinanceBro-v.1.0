const fs = require('fs');
let content = fs.readFileSync('src/App.tsx', 'utf-8');

const landscapeBlocker = `
    {/* Landscape blocker for mobile */}
    <div className="hidden landscape:flex md:!hidden fixed inset-0 z-[1000] bg-slate-950 flex-col items-center justify-center p-6 text-white text-center">
      <svg className="w-16 h-16 mb-4 text-blue-500 animate-pulse" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 12a8 8 0 018-8 8 8 0 018 8 8 8 0 01-8 8 8 8 0 01-8-8z" />
      </svg>
      <h2 className="text-xl font-bold mb-2">Ruota il dispositivo</h2>
      <p className="text-slate-400 text-sm max-w-xs">Per un'esperienza ottimale, utilizza l'app in modalità verticale (portrait).</p>
    </div>
    
    <div className="h-[100dvh]`;

content = content.replace('<div className="h-[100dvh]', landscapeBlocker);

fs.writeFileSync('src/App.tsx', content);
