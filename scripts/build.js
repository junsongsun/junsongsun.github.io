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

  // The instance initially resolves the default theme before the site's
  // configured theme is available in this programmatic build. Rebind it
  // explicitly and load its scripts just as Hexo does during initialization.
  hexo.config.theme = 'butterfly';
  hexo.theme_dir = path.join(root, 'themes', 'butterfly') + path.sep;
  hexo.theme_script_dir = path.join(hexo.theme_dir, 'scripts') + path.sep;
  hexo.theme = new Theme(hexo, {
    ignored: ['**/themes/*/node_modules/**', '**/themes/*/.git/**']
  });

  console.log('THEME_CHECK', JSON.stringify({
    configuredTheme: hexo.config.theme,
    themeDir: hexo.theme_dir,
    themeBase: hexo.theme.base,
    layoutFiles: fs.readdirSync(path.join(hexo.theme_dir, 'layout'))
  }));

  // Theme helpers such as getPageType are registered by these scripts.
  // Because Butterfly was rebound after hexo.init(), Hexo did not discover
  // them automatically; load every theme script explicitly.
  const themeScripts = collectJavaScript(hexo.theme_script_dir);
  for (const script of themeScripts) {
    await hexo.loadPlugin(script);
  }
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
    throw new Error('Butterfly theme views were not loaded; refusing to deploy an unthemed site.');
  }

  if (typeof hexo.extend.helper.get('getPageType') !== 'function') {
    throw new Error('Butterfly helper getPageType was not registered; refusing to deploy.');
  }

  await hexo.call('generate');

  const indexPath = path.join(root, 'public', 'index.html');
  const html = fs.readFileSync(indexPath, 'utf8');
  if (!html.includes('<html') || html.length < 5000 || !html.includes('id="web_bg"')) {
    throw new Error('Generated homepage failed the HTML/theme sanity check.');
  }
  console.log('SITE_CHECK', JSON.stringify({
    homepageBytes: Buffer.byteLength(html),
    hasHtml: html.includes('<html'),
    hasButterflyAssets: html.includes('css') && html.includes('butterfly'),
    hasThemeLayout: html.includes('id="web_bg"')
  }));

  await hexo.exit();
}

build().catch(async error => {
  console.error(error);
  try { await hexo.exit(); } catch (_) {}
  process.exit(1);
});
