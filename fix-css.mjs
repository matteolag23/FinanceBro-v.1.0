import fs from 'fs';
let css = fs.readFileSync('src/index.css', 'utf-8');
css = css.replace(
  '@import "tailwindcss";',
  '@import "tailwindcss";\n@custom-variant dark (&:is(.dark, .dark *));'
);
fs.writeFileSync('src/index.css', css);
