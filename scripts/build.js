const Hexo = require('hexo');
const hexoEntry = require.resolve('hexo');
const Theme = require(require('path').resolve(require('path').dirname(hexoEntry), '../theme'));
const path = require('path');
const fs = require('fs');

const root = process.cwd();
const hexo = new Hexo(root, { config: path.join(root, '_config.yml') });

function collectJavaScript(directory) {
  return fs.readdirSync(directory, { withFileTypes: true }).flatMap(entry => {
    const fullPath = path.join(directory, entry.name);
    if (entry.isDirectory()) return collectJavaScript(fullPath);
    return entry.isFile() && entry.name.endsWith('.js') ? [fullPath] : [];
  });
}

async function build() {
  await hexo.init();

  const yaml = require('js-yaml');
  const siteConfig = yaml.load(fs.readFileSync(path.join(root, '_config.yml'), 'utf8')) || {};
  const butterflyConfigPath = path.join(root, '_config.butterfly.yml');
  const butterflyConfig = yaml.load(fs.readFileSync(butterflyConfigPath, 'utf8')) || {};
  Object.assign(hexo.config, siteConfig);
  hexo.config.theme = 'butterfly';
  hexo.theme_dir = path.join(root, 'themes', 'butterfly') + path.sep;
  hexo.theme_script_dir = path.join(hexo.theme_dir, 'scripts') + path.sep;
  hexo.theme = new Theme(hexo, {
    ignored: ['**/themes/*/node_modules/**', '**/themes/*/.git/**']
  });
  Object.assign(hexo.theme.config, butterflyConfig);

  console.log('THEME_CHECK', JSON.stringify({
    siteTitle: hexo.config.title,
    themeAuthor: hexo.theme.config.aside && hexo.theme.config.aside.card_author && hexo.theme.config.aside.card_author.name,
    configuredTheme: hexo.config.theme,
    themeDir: hexo.theme_dir,
    themeBase: hexo.theme.base,
    layoutFiles: fs.readdirSync(path.join(hexo.theme_dir, 'layout'))
  }));

  const themeScripts = collectJavaScript(hexo.theme_script_dir);
  for (const script of themeScripts) await hexo.loadPlugin(script);
  console.log('THEME_SCRIPTS_LOADED', themeScripts.length);

  for (const name of [
    'hexo-renderer-marked',
    'hexo-renderer-pug',
    'hexo-renderer-stylus',
    'hexo-generator-index',
    'hexo-generator-archive',
    'hexo-generator-category',
    'hexo-generator-tag',
    'hexo-generator-searchdb'
  ]) {
    await hexo.loadPlugin(require.resolve(name));
  }

  await hexo.load();

  const views = hexo.theme.views || {};
  console.log('THEME_VIEWS', JSON.stringify(Object.keys(views)));
  if (!Object.keys(views).length) {
    throw new Error('Butterfly theme views were not loaded; refusing to deploy.');
  }
  if (typeof hexo.extend.helper.get('getPageType') !== 'function') {
    throw new Error('Butterfly helper getPageType was not registered; refusing to deploy.');
  }

  await hexo.call('generate');

  const publicDir = path.join(root, 'public');
  const indexPath = path.join(publicDir, 'index.html');
  let html = fs.readFileSync(indexPath, 'utf8');

  // Inject the homepage stylesheet into the final document head.
  const homepageCssHref = '/css/custom.css?v=20261225-8';
  const homepageCssTag = '<link rel="stylesheet" href="' + homepageCssHref + '">';
  if (!html.includes(homepageCssHref)) {
    html = html.replace('</head>', homepageCssTag + '\n</head>');
  }

  // Mark the homepage body deterministically for homepage-only styles.
  html = html.replace(/<body([^>]*)>/i, (match, attributes) => {
    if (/\bclass=["'][^"']*home-landing/.test(attributes)) return match;
    const classMatch = attributes.match(/\bclass=["']([^"']*)["']/);
    if (classMatch) {
      const nextClass = classMatch[1] + ' home-landing';
      return '<body' + attributes.replace(classMatch[0], 'class="' + nextClass + '">') + '>';
    }
    return '<body' + attributes + ' class="home-landing">';
  });
  fs.writeFileSync(indexPath, html, 'utf8');

  // The Markdown renderer treats \( and \[ as Markdown escapes. Both GL
  // articles therefore use $...$ and $$...$$ delimiters, typeset by MathJax.
  const glArticleFiles = [
    '2026/12/25/ginzburg-landau-theory-practical-guide/index.html',
    'zh/ginzburg-landau-theory/index.html',
    '2026/12/25/spin-singlet-triplet-unitary-pairing/index.html',
    'zh/spin-singlet-triplet-unitary-pairing/index.html'
  ];
  const articleCssHref = '/css/custom.css?v=20261225-8';
  const mathJaxConfig =
    '<script>window.MathJax = {tex:{inlineMath:[["$","$"]],displayMath:[["$$","$$"]],processEscapes:true},options:{skipHtmlTags:["script","noscript","style","textarea","pre","code"]}};</script>' +
    '<script id="MathJax-script" async src="https://cdn.jsdelivr.net/npm/mathjax@3.2.2/es5/tex-chtml.js"></script>';

  for (const relativeFile of glArticleFiles) {
    const articlePath = path.join(publicDir, relativeFile);
    if (!fs.existsSync(articlePath)) {
      throw new Error('Missing GL language page: ' + relativeFile);
    }
    let articleHtml = fs.readFileSync(articlePath, 'utf8');

    // The pairing notes store TeX backslashes as HTML character references
    // so Markdown cannot consume commands or row separators. Markdown still
    // inserts paragraph and <br> tags inside these raw blocks; remove those
    // tags to restore each equation as one continuous TeX text node.
    const isPairingArticle = relativeFile.includes('spin-singlet-triplet-unitary-pairing');
    if (isPairingArticle) {
      const protectedMathPattern = /<div class="gl-display-math">([\s\S]*?)<\/div>/g;
      articleHtml = articleHtml.replace(protectedMathPattern, (whole, inner) => {
        const tex = inner
          .replace(/<br\s*\/?>/gi, '\n')
          .replace(/<\/p>\s*<p[^>]*>/gi, '\n')
          .replace(/<\/?p[^>]*>/gi, '')
          .replace(/<[^>]+>/g, '');
        return '<div class="gl-display-math">' + tex.trim() + '</div>';
      });
    } else {
      // The older GL notes still need post-render normalization of Marked output.
      const mathDelimiter = String.fromCharCode(36, 36);
      const displayMathPattern = /<p>\s*\$\$([\s\S]*?)\$\$\s*<\/p>/g;
      articleHtml = articleHtml.replace(displayMathPattern, (whole, tex) => {
        const normalizedTex = tex.replace(/<br\s*\/?>/gi, '\n');
        return '<div class="gl-display-math">' + mathDelimiter + '\n' +
          normalizedTex + '\n' + mathDelimiter + '</div>';
      });
    }
    const normalizedDisplayMathCount =
      (articleHtml.match(/class="gl-display-math"/g) || []).length;
    console.log('MATH_CHECK', JSON.stringify({
      file: relativeFile,
      normalizedDisplayMathCount,
      hasUnnormalizedDisplayParagraph: /<p>\s*\$\$[\s\S]*?\$\$\s*<\/p>/.test(articleHtml)
    }));

    const headEnd = articleHtml.indexOf('</head>');
    if (headEnd < 0) throw new Error('Missing head element in ' + relativeFile);

    const additions = [
      articleHtml.includes(articleCssHref) ? '' : '<link rel="stylesheet" href="' + articleCssHref + '">',
      articleHtml.includes('MathJax-script') ? '' : mathJaxConfig
    ].filter(Boolean).join('\n');

    if (additions) {
      articleHtml = articleHtml.slice(0, headEnd) + additions + '\n' + articleHtml.slice(headEnd);
      fs.writeFileSync(articlePath, articleHtml, 'utf8');
    }
  }

  // Correct the theme's stock author-card placeholder link on every page.
  function collectHtmlFiles(directory) {
    return fs.readdirSync(directory, { withFileTypes: true }).flatMap(entry => {
      const fullPath = path.join(directory, entry.name);
      if (entry.isDirectory()) return collectHtmlFiles(fullPath);
      return entry.isFile() && entry.name.endsWith('.html') ? [fullPath] : [];
    });
  }

  const generatedHtmlFiles = collectHtmlFiles(publicDir);
  for (const file of generatedHtmlFiles) {
    const page = fs.readFileSync(file, 'utf8');
    const correctedPage = page.replace(/https:\/\/github\.com\/xxxxxx/gi, 'https://github.com/junsongsun');
    if (correctedPage !== page) fs.writeFileSync(file, correctedPage, 'utf8');
  }

  function decodeHtmlEntities(value) {
    return value
      .replace(/&amp;/g, '&')
      .replace(/&quot;/g, '"')
      .replace(/&#39;/g, "'")
      .replace(/&#x27;/gi, "'");
  }

  function safeDecodeURIComponent(value) {
    try { return decodeURIComponent(value); } catch (_) { return value; }
  }

  function resolveLocalLink(fromFile, href) {
    const cleanHref = decodeHtmlEntities(href.trim());
    if (
      !cleanHref ||
      cleanHref.startsWith('//') ||
      /^(?:[a-z][a-z0-9+.-]*:)/i.test(cleanHref)
    ) return null;

    const hashIndex = cleanHref.indexOf('#');
    const beforeHash = hashIndex >= 0 ? cleanHref.slice(0, hashIndex) : cleanHref;
    const rawFragment = hashIndex >= 0 ? cleanHref.slice(hashIndex + 1) : '';
    const pathPart = beforeHash.split('?')[0];
    const decodedFragment = safeDecodeURIComponent(rawFragment);

    let targetPath;
    if (!pathPart) {
      targetPath = fromFile;
    } else if (pathPart.startsWith('/')) {
      targetPath = path.resolve(publicDir, '.' + safeDecodeURIComponent(pathPart));
    } else {
      targetPath = path.resolve(path.dirname(fromFile), safeDecodeURIComponent(pathPart));
    }

    const candidates = [targetPath];
    if (!path.extname(targetPath)) {
      candidates.push(path.join(targetPath, 'index.html'));
      candidates.push(targetPath + '.html');
    } else if (fs.existsSync(targetPath) && fs.statSync(targetPath).isDirectory()) {
      candidates.unshift(path.join(targetPath, 'index.html'));
    }

    const resolvedFile = candidates.find(candidate =>
      fs.existsSync(candidate) && fs.statSync(candidate).isFile()
    );
    if (!resolvedFile) {
      return { href: cleanHref, reason: 'target page or file does not exist' };
    }

    if (decodedFragment && resolvedFile.endsWith('.html')) {
      const targetHtml = fs.readFileSync(resolvedFile, 'utf8');
      const ids = new Set();
      const idPattern = /\b(?:id|name)\s*=\s*(["'])(.*?)\1/gi;
      let idMatch;
      while ((idMatch = idPattern.exec(targetHtml)) !== null) {
        ids.add(decodeHtmlEntities(idMatch[2]));
      }
      if (!ids.has(decodedFragment)) {
        return { href: cleanHref, reason: 'fragment target does not exist', fragment: decodedFragment };
      }
    }

    return null;
  }

  const brokenInternalLinks = [];
  for (const file of generatedHtmlFiles) {
    const page = fs.readFileSync(file, 'utf8');
    const anchorPattern = /<a\b[^>]*\bhref\s*=\s*(["'])(.*?)\1/gi;
    let anchorMatch;
    while ((anchorMatch = anchorPattern.exec(page)) !== null) {
      const broken = resolveLocalLink(file, anchorMatch[2]);
      if (broken) {
        brokenInternalLinks.push({
          page: path.relative(publicDir, file),
          ...broken
        });
      }
    }
  }
  console.log('LINK_AUDIT', JSON.stringify({
    htmlFiles: generatedHtmlFiles.length,
    brokenCount: brokenInternalLinks.length,
    broken: brokenInternalLinks.slice(0, 60)
  }));

  const requiredFiles = [
    'css/index.css',
    'js/main.js',
    '2026/12/25/quantum-geometry-roadmap/index.html',
    '2026/12/25/non-hermitian-physics-roadmap/index.html',
    '2026/12/25/ginzburg-landau-theory-practical-guide/index.html',
    'zh/ginzburg-landau-theory/index.html',
    '2026/12/25/spin-singlet-triplet-unitary-pairing/index.html',
    'zh/spin-singlet-triplet-unitary-pairing/index.html',
    'about/index.html',
    'archives/index.html',
    'archives/2026/12/index.html',
    'categories/index.html',
    'categories/Quantum-Geometry/index.html',
    'categories/Non-Hermitian-Physics/index.html',
    'categories/Superconductivity/index.html',
    'tags/index.html'
  ];
  const missingFiles = requiredFiles.filter(file => !fs.existsSync(path.join(publicDir, file)));
  const postHtml = fs.readFileSync(path.join(publicDir, requiredFiles[2]), 'utf8');
  const glHtml = fs.readFileSync(path.join(publicDir, requiredFiles[4]), 'utf8');
  const glZhHtml = fs.readFileSync(path.join(publicDir, requiredFiles[5]), 'utf8');
  const pairingHtml = fs.readFileSync(path.join(publicDir, requiredFiles[6]), 'utf8');
  const pairingZhHtml = fs.readFileSync(path.join(publicDir, requiredFiles[7]), 'utf8');
  const glHead = glHtml.slice(0, glHtml.indexOf('</head>'));
  const glZhHead = glZhHtml.slice(0, glZhHtml.indexOf('</head>'));
  const pairingHead = pairingHtml.slice(0, pairingHtml.indexOf('</head>'));
  const pairingZhHead = pairingZhHtml.slice(0, pairingZhHtml.indexOf('</head>'));
  const lowerHtml = html.toLowerCase();

  const checks = {
    homepageBytes: Buffer.byteLength(html),
    hasHtmlDocument: lowerHtml.includes('<html') && lowerHtml.includes('</html>'),
    hasBody: lowerHtml.includes('<body') && lowerHtml.includes('</body>'),
    hasButterflyStylesheet: html.includes('css/index.css'),
    hasCustomHomepageStylesheetInHead: html.slice(0, html.indexOf('</head>')).includes(homepageCssHref),
    hasHomepageBodyClass: /<body[^>]*class=["'][^"']*home-landing/.test(html),
    hasResearchHero: html.includes('research-hero-v2'),
    hasResearchTopicCards: html.includes('research-card'),
    hasKnowledgeSection: html.includes('home-knowledge'),
    hasLatestNoteCards: html.includes('latest-card'),
    hasResearchPostOnHome: html.includes('A Roadmap to Quantum Geometry'),
    articleBytes: Buffer.byteLength(postHtml),
    articleHasContent: postHtml.includes('Quantum geometry describes how quantum states change'),
    glArticleBytes: Buffer.byteLength(glHtml),
    glArticleHasContent: glHtml.includes('Ginzburg') && glHtml.includes('microscopic') && glHtml.includes('pair susceptibility'),
    glArticleHasPracticalWorkflow: glHtml.includes('Turning a research question into a GL calculation'),
    glHasMathJaxInHead: glHead.includes('MathJax-script') && glHead.includes('mathjax@3.2.2'),
    glHasDisplayMathDelimiters: glHtml.includes('$'),
    glHasNormalizedDisplayMath: glHtml.includes('gl-display-math') && !glHtml.includes('$<br>'),
    glZhArticleBytes: Buffer.byteLength(glZhHtml),
    glZhHasContent: glZhHtml.includes('Ginzburg') && glZhHtml.includes('配对易感率') && glZhHtml.includes('实际科研'),
    glZhHasMathJaxInHead: glZhHead.includes('MathJax-script') && glZhHead.includes('mathjax@3.2.2'),
    glZhHasDisplayMathDelimiters: glZhHtml.includes('$'),
    glZhHasNormalizedDisplayMath: glZhHtml.includes('gl-display-math') && !glZhHtml.includes('$<br>'),
    glZhHasLanguageSwitch: glZhHtml.includes('/2026/12/25/ginzburg-landau-theory-practical-guide/'),
    glEnHasLanguageSwitch: glHtml.includes('/zh/ginzburg-landau-theory/'),
    pairingArticleBytes: Buffer.byteLength(pairingHtml),
    pairingArticleHasBdG: pairingHtml.includes('BdG') && pairingHtml.includes('unitary') && pairingHtml.includes('parity'),
    pairingArticleHasNormalizedDisplayMath: (() => {
      const blocks = [...pairingHtml.matchAll(/<div class="gl-display-math">([\s\S]*?)<\/div>/g)];
      return blocks.length === 34 && blocks.every((match) =>
        match[1].trim().startsWith('$$') && match[1].trim().endsWith('$$') &&
        !/<[^>]+>/.test(match[1]) && match[1].includes('&#92;')) &&
        blocks.some((match) => match[1].includes('&#92;&#92;'));
    })(),
    pairingArticleHasMathJax: pairingHead.includes('MathJax-script') && pairingHead.includes('mathjax@3.2.2'),
    pairingArticleHasLanguageSwitch: pairingHtml.includes('/zh/spin-singlet-triplet-unitary-pairing/'),
    pairingArticleHasNambuDisplayMath: (() => {
      const start = pairingHtml.indexOf('Nambu basis');
      const mathStart = pairingHtml.indexOf('<div class="gl-display-math">', start);
      const mathEnd = pairingHtml.indexOf('</div>', mathStart);
      return start >= 0 && mathStart > start && mathEnd > mathStart &&
        pairingHtml.slice(mathStart, mathEnd).includes('Psi_{') &&
        (pairingHtml.match(/class="gl-display-math"/g) || []).length >= 34;
    })(),
    pairingZhArticleBytes: Buffer.byteLength(pairingZhHtml),
    pairingZhHasContent: pairingZhHtml.includes('BdG') && pairingZhHtml.includes('偶宇称') && pairingZhHtml.includes('非幺正'),
    pairingZhHasNormalizedDisplayMath: (() => {
      const blocks = [...pairingZhHtml.matchAll(/<div class="gl-display-math">([\s\S]*?)<\/div>/g)];
      return blocks.length === 35 && blocks.every((match) =>
        match[1].trim().startsWith('$$') && match[1].trim().endsWith('$$') &&
        !/<[^>]+>/.test(match[1]) && match[1].includes('&#92;')) &&
        blocks.some((match) => match[1].includes('&#92;&#92;'));
    })(),
    pairingZhHasMathJax: pairingZhHead.includes('MathJax-script') && pairingZhHead.includes('mathjax@3.2.2'),
    pairingZhHasLanguageSwitch: pairingZhHtml.includes('/2026/12/25/spin-singlet-triplet-unitary-pairing/'),
    pairingZhHasNambuDisplayMath: (() => {
      const start = pairingZhHtml.indexOf('Nambu 基底');
      const mathStart = pairingZhHtml.indexOf('<div class="gl-display-math">', start);
      const mathEnd = pairingZhHtml.indexOf('</div>', mathStart);
      return start >= 0 && mathStart > start && mathEnd > mathStart &&
        pairingZhHtml.slice(mathStart, mathEnd).includes('Psi_{') &&
        (pairingZhHtml.match(/class="gl-display-math"/g) || []).length >= 35;
    })(),
    hasNoBrokenInternalLinks: brokenInternalLinks.length === 0,
    brokenInternalLinkCount: brokenInternalLinks.length,
    missingFiles
  };
  console.log('SITE_CHECK', JSON.stringify(checks));

  if (
    checks.homepageBytes < 5000 ||
    !checks.hasHtmlDocument ||
    !checks.hasBody ||
    !checks.hasButterflyStylesheet ||
    !checks.hasCustomHomepageStylesheetInHead ||
    !checks.hasHomepageBodyClass ||
    !checks.hasResearchHero ||
    !checks.hasResearchTopicCards ||
    !checks.hasKnowledgeSection ||
    !checks.hasLatestNoteCards ||
    !checks.hasResearchPostOnHome ||
    checks.articleBytes < 3000 ||
    !checks.articleHasContent ||
    checks.glArticleBytes < 10000 ||
    !checks.glArticleHasContent ||
    !checks.glArticleHasPracticalWorkflow ||
    !checks.glHasMathJaxInHead ||
    !checks.glHasDisplayMathDelimiters ||
    !checks.glHasNormalizedDisplayMath ||
    checks.glZhArticleBytes < 10000 ||
    !checks.glZhHasContent ||
    !checks.glZhHasMathJaxInHead ||
    !checks.glZhHasDisplayMathDelimiters ||
    !checks.glZhHasNormalizedDisplayMath ||
    !checks.glZhHasLanguageSwitch ||
    !checks.glEnHasLanguageSwitch ||
    checks.pairingArticleBytes < 10000 ||
    !checks.pairingArticleHasBdG ||
    !checks.pairingArticleHasNormalizedDisplayMath ||
    !checks.pairingArticleHasMathJax ||
    !checks.pairingArticleHasLanguageSwitch ||
    !checks.pairingArticleHasNambuDisplayMath ||
    checks.pairingZhArticleBytes < 10000 ||
    !checks.pairingZhHasContent ||
    !checks.pairingZhHasNormalizedDisplayMath ||
    !checks.pairingZhHasMathJax ||
    !checks.pairingZhHasLanguageSwitch ||
    !checks.pairingZhHasNambuDisplayMath ||
    !checks.hasNoBrokenInternalLinks ||
    missingFiles.length
  ) {
    throw new Error('Generated site failed structural/content validation; refusing to deploy.');
  }

  await hexo.exit();
}

build().catch(async error => {
  console.error(error);
  try { await hexo.exit(); } catch (_) {}
  process.exit(1);
});
