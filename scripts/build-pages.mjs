import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');

const GAME_DIST_DIR = path.join(ROOT_DIR, 'game', 'dist');
const PROTOTYPE_DIST_DIR = path.join(ROOT_DIR, 'prototype', 'dist');
const SLIDES_DIR = path.join(ROOT_DIR, 'slides');
const CUSTOM_INDEX_FILE = path.join(ROOT_DIR, 'index.html');
const OUTPUT_DIR = path.join(ROOT_DIR, '_site');

const IGNORED_SLIDE_FILES = new Set(['README.md', '.gitkeep', '.DS_Store']);

function escapeHtml(text) {
  return String(text)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function decodeBasicEntities(text) {
  return text
    .replaceAll('&amp;', '&')
    .replaceAll('&lt;', '<')
    .replaceAll('&gt;', '>')
    .replaceAll('&quot;', '"')
    .replaceAll('&#39;', "'")
    .replaceAll('&apos;', "'");
}

function extractHtmlTitle(htmlFilePath, fallback) {
  try {
    const content = fs.readFileSync(htmlFilePath, 'utf8');
    const match = content.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
    if (match && match[1].trim()) {
      return decodeBasicEntities(match[1].replace(/\s+/g, ' ').trim());
    }
  } catch {
    // Fall back to formatted path name
  }
  return fallback;
}

function formatFallbackTitle(name) {
  return name
    .replace(/\.html?$/i, '')
    .replace(/[-_]+/g, ' ')
    .replace(/\b\w/g, (char) => char.toUpperCase());
}

function encodeRelativeUrl(relPath) {
  return relPath
    .split('/')
    .map((segment) => encodeURIComponent(segment))
    .join('/');
}

function copyDirFiltered(src, dest, isRootSlides = false) {
  fs.mkdirSync(dest, { recursive: true });
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    if (entry.name.startsWith('.')) continue;
    if (isRootSlides && IGNORED_SLIDE_FILES.has(entry.name)) continue;

    const srcPath = path.join(src, entry.name);
    const destPath = path.join(dest, entry.name);

    if (entry.isDirectory()) {
      copyDirFiltered(srcPath, destPath, false);
    } else if (entry.isFile()) {
      fs.copyFileSync(srcPath, destPath);
    }
  }
}

function discoverSlides(slidesOutputDir, baseRel = '') {
  if (!fs.existsSync(slidesOutputDir)) return [];

  const results = [];
  const entries = fs
    .readdirSync(slidesOutputDir, { withFileTypes: true })
    .sort((a, b) => a.name.localeCompare(b.name, 'pt-BR'));

  for (const entry of entries) {
    if (entry.name.startsWith('.')) continue;

    const fullPath = path.join(slidesOutputDir, entry.name);
    const relPath = baseRel ? `${baseRel}/${entry.name}` : entry.name;

    if (entry.isDirectory()) {
      const indexHtml = path.join(fullPath, 'index.html');
      if (fs.existsSync(indexHtml)) {
        results.push({
          title: extractHtmlTitle(indexHtml, formatFallbackTitle(relPath)),
          href: `./slides/${encodeRelativeUrl(relPath)}/index.html`,
          displayPath: `slides/${relPath}/index.html`,
        });
      } else {
        results.push(...discoverSlides(fullPath, relPath));
      }
    } else if (entry.isFile() && /\.html?$/i.test(entry.name) && entry.name.toLowerCase() !== 'index.html') {
      results.push({
        title: extractHtmlTitle(fullPath, formatFallbackTitle(entry.name)),
        href: `./slides/${encodeRelativeUrl(relPath)}`,
        displayPath: `slides/${relPath}`,
      });
    }
  }

  return results;
}

function renderGameRedirectHtml() {
  return `<!doctype html>
<html lang="pt-BR">
  <head>
    <meta charset="UTF-8" />
    <meta http-equiv="refresh" content="0; url=./dist/index.html" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>CYBER — Redirecionando para o jogo</title>
    <script>
      window.location.replace('./dist/index.html');
    </script>
  </head>
  <body>
    <p>Redirecionando para o jogo... <a href="./dist/index.html">Clique aqui se não redirecionar automaticamente</a>.</p>
  </body>
</html>
`;
}

function renderRootIndexHtml(slides) {
  const slidesSection = slides.length
    ? `<ul class="link-list">
        ${slides
          .map(
            (slide) => `<li>
          <a class="card" href="${escapeHtml(slide.href)}">
            <span class="card__title">${escapeHtml(slide.title)}</span>
            <span class="card__path">${escapeHtml(slide.displayPath)}</span>
          </a>
        </li>`,
          )
          .join('\n        ')}
      </ul>`
    : `<p class="empty">Nenhum slide publicado ainda. Adicione apresentações em <code>slides/&lt;nome&gt;/index.html</code>.</p>`;

  return `<!doctype html>
<html lang="pt-BR">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="theme-color" content="#142438" />
    <title>CYBER — Bytes para a Cidadania</title>
    <style>
      :root {
        color-scheme: dark;
        font-family: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
        background: #0f1b2b;
        color: #eef4fb;
      }
      body {
        margin: 0;
        min-height: 100vh;
        background: radial-gradient(circle at top, #1b3352 0%, #0f1b2b 65%);
      }
      main {
        max-width: 760px;
        margin: 0 auto;
        padding: 3rem 1.5rem 4rem;
      }
      header {
        margin-bottom: 2.5rem;
      }
      .eyebrow {
        font-size: 0.8rem;
        letter-spacing: 0.14em;
        text-transform: uppercase;
        color: #7cc4fa;
        margin: 0 0 0.5rem;
      }
      h1 {
        margin: 0 0 0.5rem;
        font-size: clamp(2rem, 5vw, 2.75rem);
      }
      .subtitle {
        margin: 0;
        color: #b7c8dc;
        line-height: 1.5;
      }
      section {
        margin-top: 2rem;
      }
      h2 {
        font-size: 1.1rem;
        margin: 0 0 1rem;
        color: #d6e4f2;
      }
      .link-list {
        list-style: none;
        padding: 0;
        margin: 0;
        display: grid;
        gap: 0.85rem;
      }
      .card {
        display: flex;
        flex-direction: column;
        gap: 0.25rem;
        padding: 1rem 1.25rem;
        border-radius: 12px;
        border: 1px solid rgba(124, 196, 250, 0.22);
        background: rgba(20, 36, 56, 0.82);
        color: inherit;
        text-decoration: none;
        transition: border-color 0.15s ease, transform 0.15s ease, background 0.15s ease;
      }
      .card:hover {
        border-color: rgba(124, 196, 250, 0.65);
        background: rgba(27, 49, 77, 0.92);
        transform: translateY(-1px);
      }
      .card--primary {
        border-color: rgba(124, 196, 250, 0.5);
        background: linear-gradient(135deg, rgba(28, 63, 102, 0.92), rgba(20, 36, 56, 0.92));
      }
      .card__title {
        font-weight: 600;
        font-size: 1.05rem;
      }
      .card__path {
        font-size: 0.85rem;
        color: #94b3d4;
        font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
      }
      .empty {
        color: #9db4cc;
        padding: 1rem 1.25rem;
        border-radius: 12px;
        border: 1px dashed rgba(148, 179, 212, 0.3);
        background: rgba(20, 36, 56, 0.45);
      }
      code {
        font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
        color: #cde6ff;
      }
    </style>
  </head>
  <body>
    <main>
      <header>
        <p class="eyebrow">Ação de Extensão Cyber</p>
        <h1>CYBER — Bytes para a Cidadania</h1>
        <p class="subtitle">Acesse o jogo interativo e os materiais de apresentação do projeto.</p>
      </header>

      <section aria-labelledby="sec-game">
        <h2 id="sec-game">Jogo</h2>
        <a class="card card--primary" href="./game/dist/index.html">
          <span class="card__title">Jogar CYBER</span>
          <span class="card__path">game/dist/index.html</span>
        </a>
      </section>

      <section aria-labelledby="sec-slides">
        <h2 id="sec-slides">Slides</h2>
        ${slidesSection}
      </section>
    </main>
  </body>
</html>
`;
}

function main() {
  if (!fs.existsSync(path.join(GAME_DIST_DIR, 'index.html'))) {
    console.error('Erro: game/dist/index.html não encontrado. Execute "npm run build" em game/ antes.');
    process.exit(1);
  }

  fs.rmSync(OUTPUT_DIR, { recursive: true, force: true });
  fs.mkdirSync(OUTPUT_DIR, { recursive: true });

  // 1. Copia o build do jogo para _site/game/dist/ (ignorando dotfiles como .git)
  const gameOutDir = path.join(OUTPUT_DIR, 'game', 'dist');
  copyDirFiltered(GAME_DIST_DIR, gameOutDir, false);

  // 2. Redirecionamento conveniente em _site/game/index.html -> ./dist/index.html
  fs.writeFileSync(path.join(OUTPUT_DIR, 'game', 'index.html'), renderGameRedirectHtml(), 'utf8');

  // 2b. Copia o protótipo (se prototype/dist/index.html existir) para _site/prototype/dist/
  const hasPrototype = fs.existsSync(path.join(PROTOTYPE_DIST_DIR, 'index.html'));
  if (hasPrototype) {
    const prototypeOutDir = path.join(OUTPUT_DIR, 'prototype', 'dist');
    copyDirFiltered(PROTOTYPE_DIST_DIR, prototypeOutDir, false);
    fs.writeFileSync(path.join(OUTPUT_DIR, 'prototype', 'index.html'), renderGameRedirectHtml(), 'utf8');
  }

  // 3. Copia slides/ (se existir) para _site/slides/
  const slidesOutDir = path.join(OUTPUT_DIR, 'slides');
  if (fs.existsSync(SLIDES_DIR)) {
    copyDirFiltered(SLIDES_DIR, slidesOutDir, true);
  }

  // 4. Descobre apresentações publicadas e gera (ou copia) _site/index.html
  const discoveredSlides = discoverSlides(slidesOutDir);
  if (fs.existsSync(CUSTOM_INDEX_FILE)) {
    fs.copyFileSync(CUSTOM_INDEX_FILE, path.join(OUTPUT_DIR, 'index.html'));
  } else {
    fs.writeFileSync(path.join(OUTPUT_DIR, 'index.html'), renderRootIndexHtml(discoveredSlides), 'utf8');
  }

  // 5. Garante .nojekyll no artefato final
  fs.writeFileSync(path.join(OUTPUT_DIR, '.nojekyll'), '', 'utf8');

  console.log('Artefato do GitHub Pages gerado em _site/:');
  console.log('  - /index.html');
  console.log('  - /game/dist/index.html');
  console.log('  - /game/index.html (redireciona para /game/dist/index.html)');
  if (hasPrototype) {
    console.log('  - /prototype/dist/index.html');
    console.log('  - /prototype/index.html (redireciona para /prototype/dist/index.html)');
  }
  if (discoveredSlides.length === 0) {
    console.log('  - (nenhum slide encontrado em slides/)');
  } else {
    for (const slide of discoveredSlides) {
      console.log(`  - /${slide.displayPath} (${slide.title})`);
    }
  }
}

main();
