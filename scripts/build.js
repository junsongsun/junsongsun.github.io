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

  // Explicitly load the root site/theme configuration. The custom build
  // initializes Butterfly programmatically, so do not rely on Hexo's
  // automatic theme-config merge.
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
    customHeadInject: hexo.theme.config.inject && hexo.theme.config.inject.head,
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
    'hexo-renderer-stylus'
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

  // Inject the landing-page stylesheet at the final HTML stage.
  // Markdown body content is not a reliable place for <link> or <script> tags.
  const homepageCssHref = '/css/custom.css?v=20261225-7';
  const homepageCssTag = '<link rel="stylesheet" href="' + homepageCssHref + '">';
  if (!html.includes(homepageCssHref)) {
    html = html.replace('</head>', homepageCssTag + '\n</head>');
  }

  // Use a deterministic body class instead of runtime DOM detection.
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

  // Load MathJax and the shared article stylesheet on both language versions
  // of the GL guide. The Markdown renderer preserves dollar delimiters, while
  // MathJax performs browser-side TeX typesetting.
  const glArticleFiles = [
    '2026/12/25/ginzburg-landau-theory-practical-guide/index.html',
    'zh/ginzburg-landau-theory/index.html'
  ];
  const articleCssHref = '/css/custom.css?v=20261225-8';
  const mathJaxConfig = `<script>
window.MathJax = {
  tex: {
    inlineMath: [['
    'css/index.css',
    'js/main.js',
    '2026/12/25/quantum-geometry-roadmap/index.html',
    '2026/12/25/non-hermitian-physics-roadmap/index.html',
    '2026/12/25/ginzburg-landau-theory-practical-guide/index.html',
    'zh/ginzburg-landau-theory/index.html',
    'about/index.html'
  ];
  const missingFiles = requiredFiles.filter(file => !fs.existsSync(path.join(publicDir, file)));
  const postHtml = fs.readFileSync(path.join(publicDir, requiredFiles[2]), 'utf8');
  const glHtml = fs.readFileSync(path.join(publicDir, requiredFiles[4]), 'utf8');
  const glZhHtml = fs.readFileSync(path.join(publicDir, requiredFiles[5]), 'utf8');
  const glHead = glHtml.slice(0, glHtml.indexOf('</head>'));
  const glZhHead = glZhHtml.slice(0, glZhHtml.indexOf('</head>'));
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
    glHasDollarMathDelimiters: glHtml.includes('$') && glHtml.includes('$\\\\psi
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
    !checks.glHasDollarMathDelimiters ||
    checks.glZhArticleBytes < 10000 ||
    !checks.glZhHasContent ||
    !checks.glZhHasMathJaxInHead ||
    !checks.glZhHasLanguageSwitch ||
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
, '
    'css/index.css',
    'js/main.js',
    '2026/12/25/quantum-geometry-roadmap/index.html',
    '2026/12/25/non-hermitian-physics-roadmap/index.html',
    '2026/12/25/ginzburg-landau-theory-practical-guide/index.html',
    'about/index.html'
  ];
  const missingFiles = requiredFiles.filter(file => !fs.existsSync(path.join(publicDir, file)));
  const postHtml = fs.readFileSync(path.join(publicDir, requiredFiles[2]), 'utf8');
  const glHtml = fs.readFileSync(path.join(publicDir, requiredFiles[4]), 'utf8');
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
]],
    displayMath: [['$', '$']],
    processEscapes: true
  },
  options: {
    skipHtmlTags: ['script', 'noscript', 'style', 'textarea', 'pre', 'code']
  }
};
</script>
<script id="MathJax-script" async src="https://cdn.jsdelivr.net/npm/mathjax@3.2.2/es5/tex-chtml.js"></script>`;
  for (const relativeFile of glArticleFiles) {
    const articlePath = path.join(publicDir, relativeFile);
    if (!fs.existsSync(articlePath)) {
      throw new Error('Missing GL language page: ' + relativeFile);
    }
    let articleHtml = fs.readFileSync(articlePath, 'utf8');
    const headEnd = articleHtml.indexOf('</head>');
    if (headEnd < 0) throw new Error('Missing head element in ' + relativeFile);
    const additions = [
      articleHtml.includes(articleCssHref) ? '' : '<link rel="stylesheet" href="' + articleCssHref + '">',
      articleHtml.includes('MathJax-script') ? '' : mathJaxConfig
    ].filter(Boolean).join('\\n');
    if (additions) {
      articleHtml = articleHtml.slice(0, headEnd) + additions + '\\n' + articleHtml.slice(headEnd);
      fs.writeFileSync(articlePath, articleHtml, 'utf8');
    }
  }

  const requiredFiles = [
    'css/index.css',
    'js/main.js',
    '2026/12/25/quantum-geometry-roadmap/index.html',
    '2026/12/25/non-hermitian-physics-roadmap/index.html',
    '2026/12/25/ginzburg-landau-theory-practical-guide/index.html',
    'about/index.html'
  ];
  const missingFiles = requiredFiles.filter(file => !fs.existsSync(path.join(publicDir, file)));
  const postHtml = fs.readFileSync(path.join(publicDir, requiredFiles[2]), 'utf8');
  const glHtml = fs.readFileSync(path.join(publicDir, requiredFiles[4]), 'utf8');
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
),
    glZhArticleBytes: Buffer.byteLength(glZhHtml),
    glZhHasContent: glZhHtml.includes('Ginzburg') && glZhHtml.includes('配对易感率') && glZhHtml.includes('实际科研'),
    glZhHasMathJaxInHead: glZhHead.includes('MathJax-script') && glZhHead.includes('mathjax@3.2.2'),
    glZhHasLanguageSwitch: glZhHtml.includes('/2026/12/25/ginzburg-landau-theory-practical-guide/'),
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
, '
    'css/index.css',
    'js/main.js',
    '2026/12/25/quantum-geometry-roadmap/index.html',
    '2026/12/25/non-hermitian-physics-roadmap/index.html',
    '2026/12/25/ginzburg-landau-theory-practical-guide/index.html',
    'about/index.html'
  ];
  const missingFiles = requiredFiles.filter(file => !fs.existsSync(path.join(publicDir, file)));
  const postHtml = fs.readFileSync(path.join(publicDir, requiredFiles[2]), 'utf8');
  const glHtml = fs.readFileSync(path.join(publicDir, requiredFiles[4]), 'utf8');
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
]],
    displayMath: [['$', '$']],
    processEscapes: true
  },
  options: {
    skipHtmlTags: ['script', 'noscript', 'style', 'textarea', 'pre', 'code']
  }
};
</script>
<script id="MathJax-script" async src="https://cdn.jsdelivr.net/npm/mathjax@3.2.2/es5/tex-chtml.js"></script>`;
  for (const relativeFile of glArticleFiles) {
    const articlePath = path.join(publicDir, relativeFile);
    if (!fs.existsSync(articlePath)) {
      throw new Error('Missing GL language page: ' + relativeFile);
    }
    let articleHtml = fs.readFileSync(articlePath, 'utf8');
    const headEnd = articleHtml.indexOf('</head>');
    if (headEnd < 0) throw new Error('Missing head element in ' + relativeFile);
    const additions = [
      articleHtml.includes(articleCssHref) ? '' : '<link rel="stylesheet" href="' + articleCssHref + '">',
      articleHtml.includes('MathJax-script') ? '' : mathJaxConfig
    ].filter(Boolean).join('\\n');
    if (additions) {
      articleHtml = articleHtml.slice(0, headEnd) + additions + '\\n' + articleHtml.slice(headEnd);
      fs.writeFileSync(articlePath, articleHtml, 'utf8');
    }
  }

  const requiredFiles = [
    'css/index.css',
    'js/main.js',
    '2026/12/25/quantum-geometry-roadmap/index.html',
    '2026/12/25/non-hermitian-physics-roadmap/index.html',
    '2026/12/25/ginzburg-landau-theory-practical-guide/index.html',
    'about/index.html'
  ];
  const missingFiles = requiredFiles.filter(file => !fs.existsSync(path.join(publicDir, file)));
  const postHtml = fs.readFileSync(path.join(publicDir, requiredFiles[2]), 'utf8');
  const glHtml = fs.readFileSync(path.join(publicDir, requiredFiles[4]), 'utf8');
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
