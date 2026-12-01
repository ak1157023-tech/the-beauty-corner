import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

// GitHub Pages serves a project site from /REPO-NAME/. The workflow sets VITE_BASE_PATH for us.
// With a custom domain later, leave it empty and the base becomes "/".
function normalizeBase(value) {
  if (!value) return '/';
  let base = value.startsWith('/') ? value : `/${value}`;
  if (!base.endsWith('/')) base += '/';
  return base;
}

// GitHub Pages cannot handle page refreshes on routes like /women/dresses.
// This builds a 404.html that sends the visitor back into the app (see index.html).
function githubPagesSpaFallback(base) {
  const segmentsToKeep = base === '/' ? 0 : base.split('/').filter(Boolean).length;
  const html = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <title>The Beauty Corner</title>
    <script>
      var pathSegmentsToKeep = ${segmentsToKeep};
      var l = window.location;
      l.replace(
        l.protocol + '//' + l.hostname + (l.port ? ':' + l.port : '') +
        l.pathname.split('/').slice(0, 1 + pathSegmentsToKeep).join('/') + '/?/' +
        l.pathname.slice(1).split('/').slice(pathSegmentsToKeep).join('/').replace(/&/g, '~and~') +
        (l.search ? '&' + l.search.slice(1).replace(/&/g, '~and~') : '') +
        l.hash
      );
    </script>
  </head>
  <body></body>
</html>
`;
  return {
    name: 'github-pages-spa-fallback',
    generateBundle() {
      this.emitFile({ type: 'asset', fileName: '404.html', source: html });
    },
  };
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  const base = normalizeBase(env.VITE_BASE_PATH);
  return {
    base,
    plugins: [react(), githubPagesSpaFallback(base)],
    test: {
      environment: 'jsdom',
      globals: true,
      setupFiles: './src/test/setup.js',
      css: false,
    },
  };
});
