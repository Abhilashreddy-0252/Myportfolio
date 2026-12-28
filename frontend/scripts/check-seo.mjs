// Run after the production build. Verify the actual HTML served to crawlers.
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const read = path => readFile('dist/' + path, 'utf8');
const home = 'https://myportfolio-flax-omega-19.vercel.app/';
const html = await read('index.html');
const graph = JSON.parse(html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1])['@graph'];
const profile = graph.find(item => item['@type'] === 'ProfilePage');
assert.equal(profile.url, home);
assert.equal(profile.mainEntity.name, 'Abhilash Reddy Gurrala');
assert.equal(profile.mainEntity['@type'], 'Person');
assert.ok(html.includes('<link rel="canonical" href="' + home + '"'));
assert.ok(html.includes('<meta property="og:url" content="' + home + '"'));
assert.ok(html.match(/<h1\b.*?<\/h1>/s)?.[0].includes(profile.mainEntity.name));
assert.match(html, /<section id="projects"[^>]*>.*?AI FAQ Chatbot/s);
assert.doesNotMatch(html, /noindex/i);
assert.match(await read('robots.txt'), /^Allow: \/$/m);
assert.ok((await read('robots.txt')).includes('Sitemap: ' + home + 'sitemap.xml'));
assert.ok((await read('sitemap.xml')).includes('<loc>' + home + '</loc>'));
console.log('Portfolio search checks passed.');
