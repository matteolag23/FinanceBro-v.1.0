const fs = require('fs');
let content = fs.readFileSync('server.ts', 'utf-8');

const newGetGeminiClient = `function getGeminiClient(customKey?: string): GoogleGenAI {
  const key = customKey; // Use only the user-provided key
  if (!key || key.trim() === "") {
    throw new Error("Devi inserire la tua chiave API Gemini nelle Impostazioni per utilizzare l'Intelligenza Artificiale.");
  }
  return new GoogleGenAI({
    apiKey: key,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
}`;

content = content.replace(
  /function getGeminiClient\(customKey\?: string\): GoogleGenAI \{[\s\S]*?return new GoogleGenAI\(\{[\s\S]*?\}\);\n\}/,
  newGetGeminiClient
);

fs.writeFileSync('server.ts', content);
