import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';

const STATIC_ROUTES = [
  {
    route: 'about',
    title: 'About MNPixels LLP | Software and Mobile Application Development',
    description:
      'Learn about MNPixels LLP, an India-based technology and software development company focused on mobile apps, custom software, and digital products.',
  },
  {
    route: 'services',
    title: 'Software Development & IT Services | MNPixels LLP',
    description:
      'Explore mobile application development, custom software engineering, web platforms, AI automation, UI/UX design, QA, and IT consulting services at MNPixels LLP.',
  },
  {
    route: 'products',
    title: 'Digital Products & Mobile Applications | MNPixels LLP',
    description:
      'Discover digital products and mobile applications developed and maintained by MNPixels LLP for everyday utility, usability, and reliability.',
  },
  {
    route: 'contact',
    title: 'Contact Us | MNPixels LLP',
    description:
      'Contact MNPixels LLP to discuss mobile application development, custom software engineering, digital product ideas, or IT services.',
  },
  {
    route: 'support',
    title: 'Software Support | MNPixels LLP',
    description:
      'Get product support, report bugs, submit feedback, or send privacy inquiries for MNPixels LLP mobile applications and software products.',
  },
  {
    route: 'privacy-policy',
    title: 'Privacy Policy | MNPixels LLP',
    description:
      'Read the official Privacy Policy of MNPixels LLP explaining how personal information is collected, used, protected, and handled on mnpixels.com.',
  },
  {
    route: 'terms-and-conditions',
    title: 'Terms and Conditions | MNPixels LLP',
    description:
      'Review the Terms and Conditions governing use of the MNPixels LLP corporate website at mnpixels.com.',
  },
] as const;

function escapeAttr(value: string): string {
  return value.replace(/&/g, '&amp;').replace(/"/g, '&quot;');
}

export default defineConfig(() => {
  return {
    plugins: [
      react(),
      tailwindcss(),
      // Copies src/assets into dist/ so root-relative URLs like
      // "/src/assets/images/..." (e.g. generate_image output) still resolve
      // in production builds. Do not remove.
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          const srcAssets = path.resolve(__dirname, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
          }
        },
      },
      // Emits static route HTML entry points (e.g. dist/contact/index.html)
      // with route-specific SEO tags so every clean URL returns HTTP 200 on
      // any static host even if SPA rewrite rules are not configured.
      {
        name: 'generate-static-route-pages',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          const indexPath = path.join(distDir, 'index.html');
          if (!fs.existsSync(indexPath)) {
            return;
          }
          const baseHtml = fs.readFileSync(indexPath, 'utf8');

          for (const entry of STATIC_ROUTES) {
            const safeTitle = escapeAttr(entry.title);
            const safeDesc = escapeAttr(entry.description);
            const canonicalUrl = `https://mnpixels.com/${entry.route}`;

            let html = baseHtml
              .replace(/<title>[\s\S]*?<\/title>/i, `<title>${safeTitle}</title>`)
              .replace(
                /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/i,
                `<meta name="description" content="${safeDesc}" />`
              )
              .replace(
                /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/i,
                `<link rel="canonical" href="${canonicalUrl}" />`
              )
              .replace(
                /<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/i,
                `<meta property="og:url" content="${canonicalUrl}" />`
              )
              .replace(
                /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/i,
                `<meta property="og:title" content="${safeTitle}" />`
              )
              .replace(
                /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/i,
                `<meta property="og:description" content="${safeDesc}" />`
              )
              .replace(
                /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/i,
                `<meta name="twitter:title" content="${safeTitle}" />`
              )
              .replace(
                /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/i,
                `<meta name="twitter:description" content="${safeDesc}" />`
              );

            const routeDir = path.join(distDir, entry.route);
            fs.mkdirSync(routeDir, {recursive: true});
            fs.writeFileSync(path.join(routeDir, 'index.html'), html, 'utf8');
          }
        },
      },
    ],
    // Pre-bundle pre-installed React hook libraries at boot so lazy discovery
    // with HMR disabled cannot split React across mismatched .vite/deps hashes.
    optimizeDeps: {
      include: ['react', 'react-dom', 'react-dom/client', 'lucide-react'],
    },
    resolve: {
      dedupe: ['react', 'react-dom'],
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
