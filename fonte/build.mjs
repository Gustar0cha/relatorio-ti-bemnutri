import { build } from 'esbuild';
import { writeFileSync, mkdirSync } from 'fs';
const r = await build({ entryPoints: ['src/App.jsx'], bundle: true, minify: true, format: 'iife', write: false,
  define: { 'process.env.NODE_ENV': '"production"' }, jsx: 'automatic', loader: { '.js': 'jsx' }, legalComments: 'none' });
const js = r.outputFiles[0].text.replace(/<\/script/gi, '<\\/script');
const html = `<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex, nofollow">
<meta name="theme-color" content="#285F48">
<title>Relatório de TI · Bem Nutri · Set–Nov/2026</title>
</head>
<body>
<div id="root"></div>
<script>${js}</script>
</body>
</html>`;
mkdirSync('dist', { recursive: true });
writeFileSync('dist/index.html', html);
console.log('ok', (html.length/1024).toFixed(0)+' KB');
