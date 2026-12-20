import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import glsl from 'vite-plugin-glsl';
import fs from 'node:fs';
import path from 'node:path';

/**
 * Replaces `https://YOUR_DOMAIN` inside generated `sitemap.xml` and `robots.txt`
 * when a verified canonical `VITE_SITE_URL` environment variable is supplied during build.
 */
function sakhoSeoBuildPlugin(): Plugin {
  return {
    name: 'sakho115-seo-domain-sync',
    closeBundle() {
      const rawSiteUrl = process.env.VITE_SITE_URL?.trim().replace(/\/+$/, '');
      if (!rawSiteUrl || rawSiteUrl.includes('YOUR_DOMAIN') || !rawSiteUrl.startsWith('http')) {
        return;
      }

      const distDir = path.resolve(__dirname, 'dist');
      for (const fileName of ['sitemap.xml', 'robots.txt']) {
        const target = path.join(distDir, fileName);
        if (fs.existsSync(target)) {
          const content = fs.readFileSync(target, 'utf8');
          fs.writeFileSync(target, content.replaceAll('https://YOUR_DOMAIN', rawSiteUrl), 'utf8');
        }
      }

      const indexHtml = path.join(distDir, 'index.html');
      if (fs.existsSync(indexHtml)) {
        let html = fs.readFileSync(indexHtml, 'utf8');
        html = html.replace(
          'content="/assets/generated/transformation-split.jpg"',
          `content="${rawSiteUrl}/assets/generated/transformation-split.jpg"`
        );
        if (!html.includes('rel="canonical"')) {
          html = html.replace(
            '</head>',
            `    <link rel="canonical" href="${rawSiteUrl}/" />\n  </head>`
          );
        }
        fs.writeFileSync(indexHtml, html, 'utf8');
      }
    },
  };
}

// https://vitejs.dev/config/
export default defineConfig({
  base: '/',
  plugins: [react(), glsl({ compress: true }), sakhoSeoBuildPlugin()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
      '@design-system': path.resolve(__dirname, './design-system'),
      '@public': path.resolve(__dirname, './public'),
    },
  },
  server: {
    port: 5173,
    host: true,
  },
  build: {
    target: 'esnext',
    cssMinify: true,
    minify: 'esbuild',
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom'],
          lucide: ['lucide-react'],
        },
      },
    },
  },
});
