// Draws studio.svg from public facts: recent public commits, the languages of
// public projects, and the weather in Abuja. No keys or accounts are needed.
// If any fact cannot be fetched the script stops and the old picture stays.
import { writeFileSync } from 'node:fs';

const OWNER = 'hartplug';
const REPOS = ['naija-business-skills', 'Portfolio', 'project-sovereign', 'web-concept-museum'];
const SKIP = /^(merge\b|portfolio: update docs\/)/i;
const night = process.argv.includes('--night'); // only for checking the drawing
const out = process.argv.find(a => a.endsWith('.svg')) || 'studio.svg';

const headers = { 'User-Agent': 'profile-picture' };
if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
async function get(url, h = {}) {
  const r = await fetch(url, { headers: h, signal: AbortSignal.timeout(20000) });
  if (!r.ok) throw new Error(`${r.status} from ${new URL(url).host}`);
  return r.json();
}
const api = p => get(`https://api.github.com/repos/${OWNER}/${p}`, headers);

const [commitLists, languageLists, weather] = await Promise.all([
  Promise.all(REPOS.map(async r => (await api(`${r}/commits?per_page=20`)).map(c => ({
    repo: r, when: c.commit.author.date, text: c.commit.message.split('\n')[0] })))),
  Promise.all(REPOS.map(r => api(`${r}/languages`))),
  get('https://api.open-meteo.com/v1/forecast?latitude=9.06&longitude=7.49&current=temperature_2m,is_day,cloud_cover&timezone=Africa%2FLagos'),
]);
const commits = commitLists.flatMap(l => l.filter(c => !SKIP.test(c.text)).slice(0, 4))
  .sort((a, b) => b.when.localeCompare(a.when)).slice(0, 10);
const totals = {};
for (const l of languageLists) for (const [k, v] of Object.entries(l)) totals[k] = (totals[k] || 0) + v;
const languages = Object.entries(totals).sort((a, b) => b[1] - a[1]).map(x => x[0]).slice(0, 6);
const { temperature_2m: temp, is_day, cloud_cover: cloud } = weather.current;
const day = night ? false : is_day === 1;
const sky = cloud > 70 ? 'cloudy' : cloud > 25 ? 'some cloud' : 'clear';

const esc = s => s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const cut = (s, n) => s.length > n ? s.slice(0, n - 1).trimEnd() + '…' : s;
const R = (x, y, w, h, f, extra = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}" ${extra}/>`;

const FONT = { H: '10001100011000111111100011000110001', A: '01110100011000111111100011000110001',
  R: '11110100011000111110101001001010001', T: '1111100100001000010000100001000010 0'.replace(' ', ''),
  P: '1111010001100011111010000100001000 0'.replace(' ', ''), L: '1000010000100001000010000100001111 1'.replace(' ', ''),
  U: '1000110001100011000110001100010111 0'.replace(' ', ''), G: '0111010001100001011110001100010111 0'.replace(' ', '') };
const word = (t, x, y, s, f) => [...t].map((ch, i) => [...FONT[ch]].map((b, k) =>
  b === '1' ? R(x + (i * 6 + k % 5) * s, y + Math.floor(k / 5) * s, s, s, f) : '').join('')).join('');

// window: Abuja sky and the big rock on the road into the city
const W = { x: 48, y: 52, w: 208, h: 156 };
const stars = [[22, 20], [60, 42], [88, 14], [126, 30], [150, 58], [34, 66], [184, 78], [112, 62]];
const clouds = Math.min(4, Math.round(cloud / 25));
const cloudShape = (y, d, b) => `<g class="cloud" style="animation-duration:${d}s;animation-delay:${b}s">${R(0, y + 8, 56, 10, day ? '#fff' : '#4a4f63')}${R(12, y, 28, 10, day ? '#fff' : '#4a4f63')}</g>`;
const windowArt = `<g clip-path="url(#win)"><g transform="translate(${W.x} ${W.y})">
${R(0, 0, W.w, W.h, day ? '#6fb4dc' : '#0d1530')}${R(0, 84, W.w, 72, day ? '#a7d3e8' : '#17224a')}
${day ? R(148, 20, 28, 28, '#ffd45e') : R(150, 18, 26, 26, '#f3e9c8') + R(144, 14, 20, 20, '#0d1530') + stars.map(([x, y], i) => R(x, y, 4, 4, '#fff', `class="star" style="animation-delay:${i * .6}s"`)).join('')}
${Array.from({ length: clouds }, (_, i) => cloudShape(14 + i * 18, 60 + i * 14, -12 - i * 21)).join('')}
<path d="M32 138V104h8V84h12V70h20v-8h40v8h20v12h12v20h8v36z" fill="${day ? '#6d6a66' : '#2a2b3a'}"/>
<path d="M60 138V92h6v46zM84 138V78h6v60zM112 138V86h6v52z" fill="${day ? '#8b8781' : '#383a4d'}"/>
${R(0, 132, W.w, 24, day ? '#3f7a41' : '#16301f')}${[4, 20, 168, 186].map(x => R(x, 120, 14, 16, day ? '#2f6334' : '#10261a')).join('')}
</g></g>${R(W.x - 10, W.y - 10, W.w + 20, 10, '#3a2c1c')}${R(W.x - 10, W.y + W.h, W.w + 20, 12, '#4b3924')}${R(W.x - 10, W.y, 10, W.h, '#3a2c1c')}${R(W.x + W.w, W.y, 10, W.h, '#3a2c1c')}${R(W.x + W.w / 2 - 4, W.y, 8, W.h, '#3a2c1c')}${R(W.x, W.y + 74, W.w, 8, '#3a2c1c')}`;

const LH = 22, lines = ['$ git log --oneline', ...commits.map(c => `${c.repo}: ${c.text}`)];
const M = { x: 314, y: 112, w: 372, h: 168 };
const roll = [...lines, ...lines].map((l, i) => `<text x="${M.x + 14}" y="${M.y + 24 + i * LH}" fill="${l[0] === '$' ? '#f6efdc' : '#e0b04a'}">${esc(cut(l, 41))}</text>`).join('');

const BOOK = { JavaScript: '#e9c93b', TypeScript: '#3c7fc4', HTML: '#d9582f', CSS: '#7a55b8', Python: '#4f8f5b' };
const books = languages.map((l, i) => { const h = 74 + (i * 13) % 16, x = 744 + i * 28;
  return R(x, 166 - h, 24, h, BOOK[l] || '#9a8a6a') + R(x, 166 - h + 6, 24, 3, '#00000044') +
    `<text transform="translate(${x + 16} 161) rotate(-90)" font-size="10" fill="#120f0b" font-weight="700">${esc(cut(l, 10))}</text>`; }).join('');

const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 420" role="img" aria-labelledby="t d" shape-rendering="crispEdges" font-family="ui-monospace,SFMono-Regular,Menlo,Consolas,monospace">
<title id="t">HARTPLUG studio in Abuja</title><desc id="d">A pixel drawing of a desk. The window shows Abuja, the monitor lists recent public work, and a small gold robot waves.</desc>
<defs><clipPath id="win"><rect x="${W.x}" y="${W.y}" width="${W.w}" height="${W.h}"/></clipPath><clipPath id="mon"><rect x="${M.x}" y="${M.y}" width="${M.w}" height="${M.h}"/></clipPath></defs>
<style>
.roll{animation:roll ${lines.length * 2.2}s linear infinite}@keyframes roll{to{transform:translateY(-${lines.length * LH}px)}}
.cloud{animation:drift 60s linear infinite}@keyframes drift{from{transform:translateX(-60px)}to{transform:translateX(215px)}}
.star{animation:tw 4s ease-in-out infinite}@keyframes tw{50%{opacity:.25}}
.steam{animation:steam 3.2s ease-out infinite;opacity:0}@keyframes steam{20%{opacity:.6}to{opacity:0;transform:translateY(-22px)}}
.eye{animation:blink 5s infinite;transform-box:fill-box;transform-origin:center}@keyframes blink{0%,94%,100%{transform:scaleY(1)}97%{transform:scaleY(.1)}}
.arm{transform-origin:832px 292px;animation:wave 7s ease-in-out infinite}@keyframes wave{0%,62%,100%{transform:rotate(0)}68%,80%{transform:rotate(-28deg)}74%,86%{transform:rotate(12deg)}}
.bob{animation:bob 3.4s ease-in-out infinite}@keyframes bob{50%{transform:translateY(-3px)}}
.lamp{animation:bulb 2.4s ease-in-out infinite}@keyframes bulb{50%{opacity:.35}}
@media (prefers-reduced-motion:reduce){*{animation:none!important}}
</style>
${R(0, 0, 960, 420, '#15120e')}${Array.from({ length: 12 }, (_, i) => R(i * 80, 0, 40, 340, '#1a1611')).join('')}
${windowArt}
<text x="${W.x + W.w / 2}" y="242" text-anchor="middle" font-size="14" fill="#cdbf9f">Abuja ${Math.round(temp)}°C, ${sky}</text>
${R(372, 24, 256, 58, '#0b0907')}${R(372, 24, 256, 4, '#d8a53a')}${R(372, 78, 256, 4, '#d8a53a')}${word('HARTPLUG', 406, 39, 4, '#f0c35a')}
${R(728, 166, 200, 10, '#5a4327')}${R(742, 176, 8, 14, '#3a2c1c')}${R(906, 176, 8, 14, '#3a2c1c')}${books}
${R(M.x - 12, M.y - 12, M.w + 24, M.h + 24, '#2b2822')}${R(M.x, M.y, M.w, M.h, '#0a0d0b')}
<g clip-path="url(#mon)"><g class="roll" font-size="14">${roll}</g></g>
${R(478, 292, 44, 20, '#3a362e')}${R(446, 310, 108, 8, '#3a362e')}
<g>${R(206, 262, 10, 30, '#3c8a4a')}${R(188, 268, 18, 10, '#3c8a4a')}${R(216, 254, 20, 10, '#4aa35a')}${R(182, 258, 10, 12, '#4aa35a')}${R(230, 244, 10, 12, '#3c8a4a')}${R(192, 290, 40, 28, '#a85a34')}${R(188, 286, 48, 8, '#bf6a40')}</g>
${R(412, 322, 0, 0, '#000')}<g>${R(638, 296, 24, 22, '#f0e7d2')}${R(662, 301, 8, 11, '#f0e7d2')}${[642, 654].map((x, i) => R(x, 284, 4, 10, '#fff', `class="steam" style="animation-delay:${i * 1.3}s"`)).join('')}</g>
<g class="bob">${R(796, 224, 4, 14, '#8a6a2a')}${R(792, 216, 12, 10, '#ffdf7a', 'class="lamp"')}
${R(764, 238, 68, 44, '#d8a53a')}${R(764, 238, 68, 6, '#f0c35a')}${R(772, 250, 52, 22, '#120f0b')}
<g class="eye">${R(782, 255, 8, 12, '#8ff0ff')}${R(806, 255, 8, 12, '#8ff0ff')}</g>
${R(774, 284, 48, 26, '#b98a2c')}${R(788, 291, 20, 8, '#120f0b')}${R(758, 286, 12, 22, '#d8a53a')}
<g class="arm">${R(826, 258, 12, 36, '#d8a53a')}${R(823, 248, 18, 12, '#f0c35a')}</g></g>${R(780, 310, 12, 8, '#8a6a2a')}${R(804, 310, 12, 8, '#8a6a2a')}
${R(150, 318, 740, 16, '#7a5832')}${R(150, 330, 740, 6, '#5a4024')}${R(0, 378, 960, 42, '#2a1f14')}${R(0, 378, 960, 4, '#3a2c1c')}${R(178, 336, 18, 60, '#5a4024')}${R(844, 336, 18, 60, '#5a4024')}
</svg>`.replace(/<rect[^>]*width="0"[^>]*>/g, '');
writeFileSync(out, svg);
console.log(`${out}: ${commits.length} commits, ${languages.join('/')}, ${temp}C ${sky} ${day ? 'day' : 'night'}, ${(svg.length / 1024).toFixed(0)} KB`);
