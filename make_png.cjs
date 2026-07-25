const fs = require('fs');

// A 1x1 transparent PNG base64
const pngData = Buffer.from("iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAACklEQVR4nGMAAQAABQABDQottAAAAABJRU5ErkJggg==", 'base64');

fs.writeFileSync('public/icon-192x192.png', pngData);
fs.writeFileSync('public/icon-512x512.png', pngData);
