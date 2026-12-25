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
  const html = fs.readFileSync(indexPath, 'utf8');
  const requiredFiles = [
    'css/index.css',
    'js/main.js',
    '2026/12/25/quantum-geometry-roadmap/index.html',
    '2026/12/25/non-hermitian-physics-roadmap/index.html',
    'about/index.html'
  ];
  const missingFiles = requiredFiles.filter(file => !fs.existsSync(path.join(publicDir, file)));
  const postHtml = fs.readFileSync(path.join(publicDir, requiredFiles[2]), 'utf8');
  const lowerHtml = html.toLowerCase();

  const checks = {
    homepageBytes: Buffer.byteLength(html),
    hasHtmlDocument: lowerHtml.includes('<html') && lowerHtml.includes('</html>'),
    hasBody: lowerHtml.includes('<body') && lowerHtml.includes('</body>'),
    hasButterflyStylesheet: html.includes('css/index.css'),
    hasResearchPostOnHome: html.includes('A Roadmap to Quantum Geometry'),
    articleBytes: Buffer.byteLength(postHtml),
    articleHasContent: postHtml.includes('Quantum geometry describes how quantum states change'),
    missingFiles
  };
  console.log('SITE_CHECK', JSON.stringify(checks));

  if (
    checks.homepageBytes < 5000 ||
    !checks.hasHtmlDocument ||
    !checks.hasBody ||
    !checks.hasButterflyStylesheet ||
    !checks.hasResearchPostOnHome ||
    checks.articleBytes < 3000 ||
    !checks.articleHasContent ||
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
