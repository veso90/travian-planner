#!/usr/bin/env node
/* Build skripta.
 *   node scripts/build.js            -> build/app.html (sa engleskim rečnikom), public/index.html (javni sajt),
 *                                       build/artifact/index.html (verzija za claude.ai aplikaciju)
 *   node scripts/build.js --check    -> ne piše ništa u public/, samo proverava da je public/index.html
 *                                       u skladu sa izvornim kodom (izlaz 1 ako nije)
 */
const fs = require('fs'), path = require('path'), cp = require('child_process');
const root = path.join(__dirname, '..');
const check = process.argv.includes('--check');
const buildDir = path.join(root, 'build');
fs.mkdirSync(path.join(buildDir, 'artifact'), { recursive: true });

// 1) izvor + rečnik -> build/app.html
const appPath = path.join(buildDir, 'app.html');
const r = cp.spawnSync(process.execPath, [path.join(root, 'src', 'i18n', 'apply.js'), appPath], { encoding: 'utf8' });
if (r.status !== 0) { process.stderr.write(r.stdout + r.stderr); process.exit(1); }
const summary = r.stdout.split('\n').filter(l => /^(dictionary|UNUSED|WARNINGS|uncovered)/.test(l)).join('\n');
console.log(summary);
const app = fs.readFileSync(appPath, 'utf8');

// provera sintakse ugrađene skripte
const m = app.match(/<script>\n([\s\S]*?)<\/script>/);
if (!m) { console.error('nema <script> bloka'); process.exit(1); }
try { new Function(m[1]); } catch (e) { console.error('Sintaksna greška u skripti:', e.message); process.exit(1); }

// zajednički deo: reset stilova (isti kao u claude.ai aplikaciji, da se ponašanje ne razlikuje)
const RESET = ':root{color-scheme:light;box-sizing:border-box;padding-top:env(safe-area-inset-top,0px);padding-bottom:env(safe-area-inset-bottom,0px)}' +
  'html{scroll-padding-top:env(safe-area-inset-top,0px)}body{margin:0;padding:0;font:14px -apple-system,BlinkMacSystemFont,sans-serif;background:#fff;color:#000}' +
  'img{max-width:100%}[hidden]:not([hidden=until-found i]){display:none!important}';

// 2) javni sajt
// Vodeće head elemente (title, meta, link, style) premeštamo u <head>, ostalo ide u <body>.
let rest = app, head = '';
const lead = /^\s*(<title>[\s\S]*?<\/title>|<meta\b[^>]*>|<link\b[^>]*>|<style>[\s\S]*?<\/style>)/;
for (let mm; (mm = rest.match(lead));) { head += mm[1] + '\n'; rest = rest.slice(mm[0].length); }
head = head.split('\n').filter(l => !/<meta name="claude:/.test(l)).join('\n');
const DESC = 'Trade route, training, celebration and build planner for Travian Legends. Unofficial tool. / Planer trgovačkih ruta, obuke, slavlja i izgradnje za Travian Legends. Neslužbeni alat.';
const FOOT = '<p id="legal" style="margin:24px 0 0;padding:12px 16px calc(12px + env(safe-area-inset-bottom,0px));text-align:center;font-size:12px;color:var(--mut,#666)">' +
  'Unofficial tool, not affiliated with Travian Games GmbH. Data is stored only in this browser. / ' +
  'Neslužbeni alat, nije povezan sa Travian Games GmbH. Podaci se čuvaju samo u ovom pregledaču.</p>';
// javni sajt se otvara na engleskom (ko je ručno izabrao jezik, zadržava svoj izbor u pregledaču)
const LANG_SRC = "var LANG='sr',TR={}", TITLE_SRC = 'function applyStatic(){document.documentElement.lang=LANG;';
if (rest.split(LANG_SRC).length !== 2 || rest.split(TITLE_SRC).length !== 2) { console.error('javni sajt: ne nalazim mesto za podrazumevani jezik'); process.exit(1); }
rest = rest.replace(LANG_SRC, "var LANG='en',TR={}").replace(TITLE_SRC, TITLE_SRC + "document.title=_t('Travian rute i satnica');");
head = head.replace('<title>Travian rute i satnica</title>', '<title>Travian routes and schedule</title>');
const pub = '<!doctype html>\n<html lang="en">\n<head>\n<meta charset="utf-8">\n' +
  '<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">\n' +
  '<meta name="description" content="' + DESC + '">\n<meta name="robots" content="noindex,nofollow">\n' +
  '<style>' + RESET + '</style>\n' + head + '</head>\n<body>\n' + rest.replace(/\s+$/, '') + '\n' + FOOT + '\n</body>\n</html>\n';

// 3) verzija za claude.ai aplikaciju (artifact): skelet + sadržaj
const art = '<!doctype html><html><head><meta charset=utf8><meta name=viewport content="width=device-width,initial-scale=1,viewport-fit=cover"><style>' +
  RESET + '</style></head><body>\n' + app.replace(/\s+$/, '') + '\n</body></html>';
fs.writeFileSync(path.join(buildDir, 'artifact', 'index.html'), art);

const pubPath = path.join(root, 'public', 'index.html');
if (check) {
  const cur = fs.existsSync(pubPath) ? fs.readFileSync(pubPath, 'utf8') : '';
  if (cur !== pub) { console.error('public/index.html NIJE usklađen sa izvorom. Pokreni: npm run build'); process.exit(1); }
  console.log('public/index.html je usklađen sa izvorom.');
} else {
  fs.writeFileSync(pubPath, pub);
  console.log('public/index.html', pub.length, 'bajtova; artifact', art.length, 'bajtova');
}
