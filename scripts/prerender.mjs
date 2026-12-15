// Inyecta el HTML renderizado de <App /> en dist/index.html para que los
// rastreadores que no ejecutan JavaScript (buscadores y LLMs) vean el contenido.
// En el navegador, React reemplaza ese contenido al arrancar (createRoot).
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const root = path.resolve(import.meta.dirname, '..');
const indexPath = path.join(root, 'dist/index.html');
const serverEntry = path.join(root, 'dist-ssr/entry-server.js');

const { render } = await import(pathToFileURL(serverEntry).href);
const appHtml = render();

let html = fs.readFileSync(indexPath, 'utf8');
if (!html.includes('<div id="root"></div>')) throw new Error('No encuentro <div id="root"></div> en dist/index.html');

// Si la persona usa tema claro o inglés, el snapshot (oscuro, español) no aplica:
// se vacía antes de pintar para evitar un destello con el tema/idioma equivocado.
const guard =
  `<script>try{var s=localStorage;if(s.getItem('theme')==='light'||s.getItem('lang')==='en')document.getElementById('root').innerHTML=''}catch(e){}</script>`;
html = html.replace('<div id="root"></div>', `<div id="root">${appHtml}</div>\n    ${guard}`);
fs.writeFileSync(indexPath, html);
fs.rmSync(path.join(root, 'dist-ssr'), { recursive: true, force: true });
console.log(`prerender: ${(appHtml.length / 1024).toFixed(1)} KB de HTML inyectados en dist/index.html`);
