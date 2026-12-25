const Hexo = require('hexo');
const hexoEntry = require.resolve('hexo');
const Theme = require(require('path').resolve(require('path').dirname(hexoEntry), '../theme'));
const path = require('path');
const fs = require('fs');

const root = process.cwd();
const hexo = new Hexo(root, { config: path.join(root, '_config.yml') });

async function build() {
  await hexo.init();

  // Hexo's API instance retained the default Landscape theme directory even
  // though the site config selects Butterfly. Rebind the theme explicitly
  // before loading theme views and source files.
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

  await hexo.call('generate');

  const indexPath = path.join(root, 'public', 'index.html');
  const html = fs.readFileSync(indexPath, 'utf8');
  if (!html.includes('<html') || html.length < 5000) {
    throw new Error('Generated homepage failed the HTML sanity check.');
  }
  console.log('SITE_CHECK', JSON.stringify({
    homepageBytes: Buffer.byteLength(html),
    hasButterflyAssets: html.includes('css') && html.includes('butterfly')
  }));

  await hexo.exit();
}

build().catch(async error => {
  console.error(error);
  try { await hexo.exit(); } catch (_) {}
  process.exit(1);
});
