const fs = require('fs');
let content = fs.readFileSync('src/components/LoginView.tsx', 'utf-8');

content = content.replace(
  'setError("Errore durante l\'accesso con Google.");',
  'setError(err.code === "auth/unauthorized-domain" ? "Dominio non autorizzato. Aggiungi questo URL ai domini autorizzati nella Firebase Console (Authentication -> Settings -> Authorized domains)." : err.code === "auth/operation-not-allowed" ? "L\'accesso con Google non è abilitato. Abilitalo nella Firebase Console (Authentication -> Sign-in method)." : "Errore durante l\'accesso con Google. Assicurati di aver configurato tutto correttamente su Firebase.");'
);

fs.writeFileSync('src/components/LoginView.tsx', content);
