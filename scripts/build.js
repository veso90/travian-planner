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

// 2) uputstvo za testere: docs/USER_GUIDE.md -> public/guide.html (samo engleski)
function mdToHtml(md) {
  const esc = t => t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const inl = t => esc(t).replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
    .replace(/\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)/g, '<a href="$2" target="_blank" rel="noopener">$1</a>');
  const lines = md.replace(/\r/g, '').split('\n'), out = [];
  let i = 0, title = '';
  while (i < lines.length) {
    const l = lines[i];
    if (!l.trim()) { i++; continue; }
    let m;
    if ((m = l.match(/^(#{1,3}) (.*)$/))) {
      const n = m[1].length;
      if (n === 1) title = m[2];
      const id = m[2].toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
      out.push('<h' + n + ' id="' + id + '">' + inl(m[2]) + '</h' + n + '>'); i++; continue;
    }
    if (/^\|/.test(l)) {
      const rows = [];
      while (i < lines.length && /^\|/.test(lines[i])) { rows.push(lines[i].trim().replace(/^\||\|$/g, '').split('|').map(c => c.trim())); i++; }
      const head = rows[0], body = rows.slice(2);
      out.push('<div class="tw"><table><thead><tr>' + head.map(c => '<th>' + inl(c) + '</th>').join('') + '</tr></thead><tbody>' +
        body.map(r => '<tr>' + r.map(c => '<td>' + inl(c) + '</td>').join('') + '</tr>').join('') + '</tbody></table></div>');
      continue;
    }
    if (/^- /.test(l)) {
      const it = []; while (i < lines.length && /^- /.test(lines[i])) { it.push(lines[i].slice(2)); i++; }
      out.push('<ul>' + it.map(x => '<li>' + inl(x) + '</li>').join('') + '</ul>'); continue;
    }
    if (/^\d+\. /.test(l)) {
      const it = []; while (i < lines.length && /^\d+\. /.test(lines[i])) { it.push(lines[i].replace(/^\d+\. /, '')); i++; }
      out.push('<ol>' + it.map(x => '<li>' + inl(x) + '</li>').join('') + '</ol>'); continue;
    }
    const para = []; while (i < lines.length && lines[i].trim() && !/^(#{1,3} |\||- |\d+\. )/.test(lines[i])) { para.push(lines[i]); i++; }
    out.push('<p>' + inl(para.join(' ')) + '</p>');
  }
  return { title, body: out.join('\n') };
}
const GUIDE_CSS = ':root{--bg:#fff;--fg:#1d2330;--mut:#5a6272;--line:#d9dde5;--acc:#1f5fbf;--soft:#f3f5f9}' +
  '@media (prefers-color-scheme:dark){:root{--bg:#141821;--fg:#e6e9f0;--mut:#a0a8b8;--line:#2d3443;--acc:#7fb0ff;--soft:#1c2230;color-scheme:dark}}' +
  'body{background:var(--bg);color:var(--fg);font:16px/1.55 -apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif;margin:0}' +
  'main{max-width:780px;margin:0 auto;padding:20px max(16px,env(safe-area-inset-right,0px)) 48px max(16px,env(safe-area-inset-left,0px))}' +
  'h1{font-size:28px;line-height:1.2;margin:8px 0 4px}h2{font-size:21px;margin:32px 0 8px;padding-top:8px;border-top:1px solid var(--line)}' +
  'p,li{max-width:70ch}a{color:var(--acc)}.top{display:flex;gap:12px;flex-wrap:wrap;align-items:center;font-size:14px;color:var(--mut)}' +
  '.tw{overflow-x:auto;margin:12px 0}table{border-collapse:collapse;font-size:14px;min-width:100%}th,td{border:1px solid var(--line);padding:6px 10px;text-align:left;vertical-align:top}' +
  'th{background:var(--soft)}li{margin:4px 0}.foot{margin-top:40px;font-size:13px;color:var(--mut)}';
const GUIDE = mdToHtml(fs.readFileSync(path.join(root, 'docs', 'USER_GUIDE.md'), 'utf8'));
function guideHtml() {
  const g = GUIDE;
  return '<!doctype html>\n<html lang="en">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">\n' +
    '<title>' + g.title.replace(/&/g, '&amp;') + '</title>\n<meta name="robots" content="noindex,nofollow">\n<style>' + GUIDE_CSS + '</style>\n</head>\n<body>\n<main>\n' +
    '<div class="top"><a href="/">Open the planner</a><span>Unofficial tool, not affiliated with Travian Games GmbH.</span></div>\n' +
    g.body + '\n<p class="foot">This guide is available in English only.</p>\n</main>\n</body>\n</html>\n';
}
const guide = guideHtml(), guidePath = path.join(root, 'public', 'guide.html');

// 3) javni sajt
// Vodeće head elemente (title, meta, link, style) premeštamo u <head>, ostalo ide u <body>.
let rest = app, head = '';
const lead = /^\s*(<title>[\s\S]*?<\/title>|<meta\b[^>]*>|<link\b[^>]*>|<style>[\s\S]*?<\/style>)/;
for (let mm; (mm = rest.match(lead));) { head += mm[1] + '\n'; rest = rest.slice(mm[0].length); }
head = head.split('\n').filter(l => !/<meta name="claude:/.test(l)).join('\n');
const DESC = 'Trade route, training, celebration and build planner for Travian Legends. Unofficial tool. / Planer trgovačkih ruta, obuke, slavlja i izgradnje za Travian Legends. Neslužbeni alat.';
const FOOT = '<p id="legal" style="margin:24px 0 0;padding:12px 16px calc(12px + env(safe-area-inset-bottom,0px));text-align:center;font-size:12px;color:var(--mut,#666)">' +
  'Unofficial tool, not affiliated with Travian Games GmbH. Data is stored only in this browser. / ' +
  'Neslužbeni alat, nije povezan sa Travian Games GmbH. Podaci se čuvaju samo u ovom pregledaču. / ' +
  '<a href="#uputstvo" style="color:inherit" onclick="setTimeout(function(){window.scrollTo(0,0)},0)">User guide (English)</a></p>';
// javni sajt se otvara na engleskom (ko je ručno izabrao jezik, zadržava svoj izbor u pregledaču)
const LANG_SRC = "var LANG='sr',TR={}", TITLE_SRC = 'function applyStatic(){document.documentElement.lang=LANG;';
if (rest.split(LANG_SRC).length !== 2 || rest.split(TITLE_SRC).length !== 2) { console.error('javni sajt: ne nalazim mesto za podrazumevani jezik'); process.exit(1); }
rest = rest.replace(LANG_SRC, "var LANG='en',TR={}").replace(TITLE_SRC, TITLE_SRC + "document.title=_t('Travian rute i satnica');");
head = head.replace('<title>Travian rute i satnica</title>', '<title>Travian routes and schedule</title>');
// kartica „User guide“ u navigaciji (samo javni sajt; verzija za claude.ai aplikaciju je ne dobija)
const GUIDE_BODY = GUIDE.body.replace(/<h3 id="[^"]*"/g, '<h4').replace(/<\/h3>/g, '</h4>')
  .replace(/<h2 id="[^"]*"/g, '<h3').replace(/<\/h2>/g, '</h3>').replace(/<h1 id="[^"]*"/g, '<h2').replace(/<\/h1>/g, '</h2>');
const GUIDE_TOP = '<p class="mut">This guide is available in English only. <a href="/guide">Open it as a separate page</a> (handy for sharing).</p>';
const pubSwaps = [
  ['\n </nav>', '<a href="#uputstvo" data-n="uputstvo" id="navGuide">User guide</a>\n </nav>'],
  ['<section id="v-podesavanja" data-v="podesavanja" hidden></section>', '<section id="v-podesavanja" data-v="podesavanja" hidden></section>\n  <section id="v-uputstvo" data-v="uputstvo" hidden></section>'],
  ['var VIEWS={pregled:vPregled,satnica:vSatnica,rute:vRute,stanje:vStanje,ciljevi:vCiljevi,izgradnja:vIzgradnja,podesavanja:vPodes};',
   'var GUIDE_HTML=' + JSON.stringify(GUIDE_TOP + GUIDE_BODY).replace(/</g, '\\u003c') + ';function vGuide(){return \'<div class="card guide">\'+GUIDE_HTML+\'</div>\';}\n' +
   'var VIEWS={pregled:vPregled,satnica:vSatnica,rute:vRute,stanje:vStanje,ciljevi:vCiljevi,izgradnja:vIzgradnja,podesavanja:vPodes,uputstvo:vGuide};'],
];
for (const [a, b] of pubSwaps) {
  if (rest.split(a).length !== 2) { console.error('javni sajt: ne nalazim mesto za karticu uputstva:', a.slice(0, 50)); process.exit(1); }
  rest = rest.replace(a, () => b);
}
head += '<style>.guide{padding:12px 16px 16px}.guide h2{font-size:22px;margin:4px 0 6px}.guide h3{font-size:18px;margin:22px 0 6px;padding-top:12px;border-top:1px solid var(--line)}' +
  '.guide h4{font-family:var(--disp);font-weight:400;font-size:16px;margin:14px 0 4px}.guide p,.guide li{max-width:70ch}.guide li{margin:3px 0}.guide ul,.guide ol{padding-left:22px;margin:6px 0}' +
  '.guide .tw{overflow-x:auto;margin:10px 0}.guide table{min-width:100%;width:auto}.guide a{color:var(--fg)}</style>\n';
const m2 = rest.match(/<script>\n([\s\S]*?)<\/script>/);
try { new Function(m2[1]); } catch (e) { console.error('Sintaksna greška u skripti javnog sajta:', e.message); process.exit(1); }
const pub = '<!doctype html>\n<html lang="en">\n<head>\n<meta charset="utf-8">\n' +
  '<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">\n' +
  '<meta name="description" content="' + DESC + '">\n<meta name="robots" content="noindex,nofollow">\n' +
  '<style>' + RESET + '</style>\n' + head + '</head>\n<body>\n' + rest.replace(/\s+$/, '') + '\n' + FOOT + '\n</body>\n</html>\n';

// 4) verzija za claude.ai aplikaciju (artifact): skelet + sadržaj
const art = '<!doctype html><html><head><meta charset=utf8><meta name=viewport content="width=device-width,initial-scale=1,viewport-fit=cover"><style>' +
  RESET + '</style></head><body>\n' + app.replace(/\s+$/, '') + '\n</body></html>';
fs.writeFileSync(path.join(buildDir, 'artifact', 'index.html'), art);

const pubPath = path.join(root, 'public', 'index.html');
if (check) {
  const cur = fs.existsSync(pubPath) ? fs.readFileSync(pubPath, 'utf8') : '';
  if (cur !== pub) { console.error('public/index.html NIJE usklađen sa izvorom. Pokreni: npm run build'); process.exit(1); }
  const curG = fs.existsSync(guidePath) ? fs.readFileSync(guidePath, 'utf8') : '';
  if (curG !== guide) { console.error('public/guide.html NIJE usklađen sa docs/USER_GUIDE.md. Pokreni: npm run build'); process.exit(1); }
  console.log('public/index.html i public/guide.html su usklađeni sa izvorom.');
} else {
  fs.writeFileSync(pubPath, pub);
  fs.writeFileSync(guidePath, guide);
  console.log('public/index.html', pub.length, 'bajtova; artifact', art.length, 'bajtova');
}
