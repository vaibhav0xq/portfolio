import path from 'node:path';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig, type Plugin } from 'vite';
import { earlierBuilds, identity, products } from './src/content/profile';
import { about, hero, hire, work } from './src/content/site';

// PORT and BASE_PATH are optional. Set BASE_PATH when the site is served under a prefix.
const port = Number(process.env.PORT ?? 5173);
const base = process.env.BASE_PATH ?? '/';

if (!Number.isInteger(port) || port <= 0) {
  throw new Error(`Invalid PORT value: "${process.env.PORT}"`);
}

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** Writes the site copy into the HTML as plain text and structured data, for readers that do not run JavaScript. */
function plainCopy(): Plugin {
  const person = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: identity.name,
    url: 'https://vaibhav0xq.com/',
    email: identity.email,
    jobTitle: 'Full Stack Web3 Developer',
    sameAs: [identity.github, identity.linkedin, identity.x],
  };
  const list = (items: string[]) => `<ul>${items.map((i) => `<li>${esc(i)}</li>`).join('')}</ul>`;
  const text = [
    `<h1>${esc(identity.name)}</h1>`,
    `<p>${esc(hero.lede.before + hero.lede.org + hero.lede.after)}</p>`,
    `<h2>${esc(about.title)}</h2>`,
    ...about.text.map((t) => `<p>${esc(t)}</p>`),
    `<h2>${esc(work.title)}</h2>`,
    ...work.rows.map((r) => `<h3>${esc(r.role)}, ${esc(r.org)} (${esc(r.when)})</h3>${list(r.points)}`),
    '<h2>Projects</h2>',
    ...products.map(
      (p) =>
        `<h3>${esc(p.name)}</h3><p>${esc(p.tagline)}. ${esc(p.status)}.</p>${p.what.map((t) => `<p>${esc(t)}</p>`).join('')}<p>${p.links
          .map((l) => `<a href="${esc(l.href)}">${esc(l.label)}</a>`)
          .join(' ')}</p>`,
    ),
    list(earlierBuilds.map((b) => `${b.name}, ${b.what}`)),
    `<p>${esc(hire.roles)}</p>`,
    `<p><a href="mailto:${identity.email}">${identity.email}</a> <a href="${identity.github}">GitHub</a> <a href="${identity.linkedin}">LinkedIn</a> <a href="${identity.x}">X</a></p>`,
  ].join('\n');
  return {
    name: 'plain-copy',
    transformIndexHtml: (html) =>
      html
        .replace('</head>', () => `  <script type="application/ld+json">${JSON.stringify(person)}</script>\n  </head>`)
        .replace('<div id="root"></div>', () => `<div id="root"></div>\n    <noscript>\n${text}\n    </noscript>`),
  };
}

// The same path vercel.json rewrites in production. Kyro sends no CORS headers, so the browser cannot call it directly.
const proxy = {
  '/kyro/decision': {
    target: 'https://www.thekyro.co',
    changeOrigin: true,
    rewrite: (p: string) => p.replace('/kyro/decision', '/api/v1/decision'),
  },
};

export default defineConfig({
  base,
  root: import.meta.dirname,
  plugins: [react(), tailwindcss(), plainCopy()],
  resolve: {
    alias: {
      '@': path.resolve(import.meta.dirname, 'src'),
    },
  },
  build: {
    outDir: 'dist/public',
    chunkSizeWarningLimit: 1000,
    rollupOptions: {
      output: {
        manualChunks: {
          three: ['three', '@react-three/fiber'],
          motion: ['gsap', 'lenis'],
        },
      },
    },
  },
  server: {
    port,
    strictPort: true,
    host: true,
    // The dev server may sit behind a proxy or a tunnel.
    allowedHosts: true,
    proxy,
  },
  preview: {
    port,
    proxy,
    host: true,
    allowedHosts: true,
  },
});
