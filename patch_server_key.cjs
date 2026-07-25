const fs = require('fs');
let content = fs.readFileSync('server.ts', 'utf-8');

const newGetGeminiClient = `function getGeminiClient(customKey?: string): GoogleGenAI {
  const key = customKey || process.env.GEMINI_API_KEY;
  if (!key) {
    throw new Error("GEMINI_API_KEY is not provided by the user and not defined in the server environment.");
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
  /function getGeminiClient\(\): GoogleGenAI \{[\s\S]*?return aiClient;\n\}/,
  newGetGeminiClient
);

content = content.replace(/const ai = getGeminiClient\(\);/g, 'const customKey = req.headers["x-gemini-api-key"] as string | undefined;\n    const ai = getGeminiClient(customKey);');

fs.writeFileSync('server.ts', content);
