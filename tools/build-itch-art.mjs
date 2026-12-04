// Iron Verdict · tools/build-itch-art.mjs
// Draws the itch.io and website art in docs/press/itch/ from the screenshots in docs/press/screenshots/.
// Needs Playwright and the two fonts:  npm i --no-save playwright @fontsource/bungee @fontsource/chakra-petch
// Run from the repo root:               node tools/build-itch-art.mjs
import { chromium } from 'playwright';
import fs from 'fs';
import path from 'path';
import { createRequire } from 'module';

const require = createRequire(import.meta.url);
const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const SHOTS = path.join(ROOT, 'docs/press/screenshots');
const OUT = path.join(ROOT, 'docs/press/itch');
fs.mkdirSync(OUT, { recursive: true });
const font = (pkg, file) => 'data:font/woff2;base64,' + fs.readFileSync(path.join(path.dirname(require.resolve(pkg + '/package.json')), 'files', file)).toString('base64');
const shot = (n) => 'data:image/png;base64,' + fs.readFileSync(path.join(SHOTS, n)).toString('base64');

const BASE = `
@font-face{font-family:Bungee;src:url(${font('@fontsource/bungee', 'bungee-latin-400-normal.woff2')})}
@font-face{font-family:Chakra;font-weight:700;src:url(${font('@fontsource/chakra-petch', 'chakra-petch-latin-700-normal.woff2')})}
*{box-sizing:border-box;margin:0}
html,body{background:transparent}
.stage{position:relative;overflow:hidden;font-family:Chakra,sans-serif}
.poster{background:#f4b733;background-image:repeating-linear-gradient(-28deg,transparent 0 46px,rgba(24,22,28,.07) 46px 92px)}
.night{background:#18161c;background-image:radial-gradient(ellipse at 50% 120%,#d7263d55,transparent 60%),repeating-linear-gradient(-28deg,transparent 0 46px,rgba(244,183,51,.05) 46px 92px)}
.word{font-family:Bungee;line-height:.92;color:#f4b733;-webkit-text-stroke:0;text-shadow:0 .06em 0 #18161c,.04em .1em 0 #000}
.word b{font-weight:400;color:#d7263d}
.word.ink{color:#18161c;text-shadow:.05em .07em 0 #d7263d}
.word.ink b{color:#fff1c9;text-shadow:.05em .07em 0 #18161c}
.tag{color:#fff1c9;font-weight:700;letter-spacing:.04em}
.cab{position:absolute;background:#18161c;border-radius:14px;padding:10px;box-shadow:0 12px 0 #000a}
.cab img{display:block;width:100%;border-radius:7px}
.chip{display:inline-block;background:#d7263d;color:#fff;font-family:Chakra;font-weight:700;border-radius:6px;padding:.15em .5em;letter-spacing:.05em}
`;

const pieces = {
  // itch.io store cover, 630x500
  cover: [630, 500, `<div class="stage poster" style="width:630px;height:500px">
    <div class="cab" style="left:38px;top:150px;width:554px;transform:rotate(-2.5deg)"><img src="${shot('03-nyx-eclipse-ray.png')}"></div>
    <div class="word ink" style="position:absolute;left:0;right:0;top:22px;text-align:center;font-size:74px">IRON <b>VERDICT</b></div>
    <div style="position:absolute;left:0;right:0;bottom:22px;text-align:center"><span class="chip" style="font-size:22px">FREE · PLAY IN YOUR BROWSER</span></div>
  </div>`],
  // wordmark on transparent, 960x230 (itch theme banner)
  banner: [960, 230, `<div class="stage" style="width:960px;height:230px;display:grid;place-items:center">
    <div style="text-align:center"><div class="word" style="font-size:112px">IRON <b>VERDICT</b></div>
    <div class="tag" style="font-size:22px;margin-top:14px;color:#fff1c9;text-shadow:0 2px 0 #000">ELEVEN FIGHTERS · ONE VERDICT</div></div>
  </div>`],
  // wide header for web pages and social cards, 1200x450
  'site-hero': [1200, 450, `<div class="stage night" style="width:1200px;height:450px">
    <div class="cab" style="left:-40px;top:170px;width:470px;transform:rotate(-6deg);opacity:.9"><img src="${shot('04-sable-grave-chains.png')}"></div>
    <div class="cab" style="left:770px;top:170px;width:470px;transform:rotate(6deg);opacity:.9"><img src="${shot('06-brandt-glacier-piledriver.png')}"></div>
    <div class="cab" style="left:345px;top:150px;width:510px;z-index:2"><img src="${shot('08-deliver-the-verdict.png')}"></div>
    <div class="word" style="position:absolute;left:0;right:0;top:30px;text-align:center;font-size:92px;z-index:3">IRON <b>VERDICT</b></div>
    <div style="position:absolute;left:0;right:0;bottom:18px;text-align:center;z-index:3"><span class="chip" style="font-size:20px">A FREE 2D FIGHTING GAME FOR THE BROWSER</span></div>
  </div>`],
  // launch devlog header, 960x400
  'devlog-launch': [960, 400, `<div class="stage poster" style="width:960px;height:400px">
    <div class="cab" style="left:500px;top:58px;width:430px;transform:rotate(3deg)"><img src="${shot('05-vex-hexfield.png')}"></div>
    <div style="position:absolute;left:40px;top:56px;width:470px">
      <div class="chip" style="font-size:20px">DEVLOG · 1.0.0</div>
      <div class="word ink" style="font-size:72px;margin-top:18px">IRON<br><b>VERDICT</b></div>
      <div style="font-family:Chakra;font-weight:700;font-size:25px;color:#18161c;margin-top:22px;line-height:1.25">From one fighter to eleven,<br>in twelve commits.</div>
    </div>
  </div>`],
  // itch.io page background, 1920x1080
  background: [1920, 1080, `<div class="stage night" style="width:1920px;height:1080px">
    <img src="${shot('07-orin-vs-vex.png')}" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:.16;filter:saturate(.6)">
    <div style="position:absolute;inset:0;background:linear-gradient(180deg,#18161cee,#18161c99 40%,#18161cf2)"></div>
  </div>`],
  // shown behind the Run game button, 960x540
  'embed-bg': [960, 540, `<div class="stage" style="width:960px;height:540px;background:#000">
    <img src="${shot('01-title.png')}" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:.55">
  </div>`],
};

const browser = await chromium.launch();
for (const [name, [w, h, html]] of Object.entries(pieces)) {
  for (const scale of name === 'cover' ? [1, 2] : [1]) {
    const pg = await browser.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: scale });
    await pg.setContent(`<!doctype html><style>${BASE}</style>${html}`);
    await pg.evaluate(() => document.fonts.ready);
    await pg.waitForTimeout(200);
    const file = path.join(OUT, `${name}${scale === 2 ? '@2x' : ''}.png`);
    await pg.screenshot({ path: file, omitBackground: name === 'banner' });
    console.log('wrote', path.relative(ROOT, file));
    await pg.close();
  }
}
await browser.close();
