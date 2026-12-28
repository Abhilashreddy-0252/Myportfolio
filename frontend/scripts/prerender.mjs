// Render the same public React tree at build time. No API, browser or user session is needed.
import { readFile, writeFile } from 'node:fs/promises';
import { createElement } from 'react';
import { renderToString } from 'react-dom/server';
import { createServer } from 'vite';

const vite = await createServer({
  mode: 'production',
  appType: 'custom',
  server: { middlewareMode: true, hmr: false, watch: null },
  optimizeDeps: { noDiscovery: true }
});
try {
  const { default: App } = await vite.ssrLoadModule('/src/App.jsx');
  const { AuthProvider } = await vite.ssrLoadModule('/src/context/AuthContext.jsx');
  const body = renderToString(createElement(AuthProvider, null, createElement(App)));
  const html = await readFile('dist/index.html', 'utf8');
  const placeholder = '<div id="root"></div>';
  if (!html.includes(placeholder) || !body.includes('<h1')) {
    throw new Error('Portfolio prerender failed. Check the root element and page heading.');
  }

  // Set the verification token in Vercel, then redeploy. Omit unused tags.
  const tags = [];
  for (const [name, token] of [
    ['google-site-verification', process.env.GOOGLE_SITE_VERIFICATION],
    ['msvalidate.01', process.env.BING_SITE_VERIFICATION]
  ]) {
    if (!token) continue;
    if (!/^[a-zA-Z0-9_-]+$/.test(token)) throw new Error('Expected only the token for ' + name);
    tags.push('<meta name="' + name + '" content="' + token + '" />');
  }
  const output = html.replace('</head>', tags.join('\n    ') + '\n  </head>')
    .replace(placeholder, () => '<div id="root">' + body + '</div>');
  await writeFile('dist/index.html', output);
} finally {
  await vite.close();
}
