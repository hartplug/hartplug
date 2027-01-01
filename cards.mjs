// Draws the project cards. Run by hand when a project changes: node cards.mjs
import { writeFileSync } from 'node:fs';
const F = `font-family="-apple-system,BlinkMacSystemFont,'Segoe UI',Helvetica,Arial,sans-serif"`;
const R = (x, y, w, h, f, r = 0, e = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" ${e}/>`;
const T = (x, y, s, f, t, e = '') => `<text x="${x}" y="${y}" font-size="${s}" fill="${f}" ${e}>${t}</text>`;
const B = 'font-weight="700"';
const card = (file, w, h, title, desc, css, body) => writeFileSync(`cards/${file}.svg`, `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-7 -7 ${w + 14} ${h + 14}" role="img" aria-labelledby="t d" ${F}>
<title id="t">${title}</title><desc id="d">${desc}</desc><defs><clipPath id="c"><rect width="${w}" height="${h}" rx="20"/></clipPath></defs>
<style>${css}@media (prefers-reduced-motion:reduce){*{animation:none!important}}</style><g clip-path="url(#c)">${body}</g></svg>\n`);
const foot = (name, line, action) => `${R(0, 220, 480, 100, '#15120e')}${T(24, 258, 25, '#fff', name, B)}${T(24, 289, 18, '#c9bfa9', line)}${action ? `${R(372, 236, 86, 34, '#e0ab3c', 17)}${T(415, 259, 17, '#15120e', action, `${B} text-anchor="middle"`)}` : ''}`;

// 1. Naija Business Skills: the six skills light up in turn while a reply is written
const skills = ['Customer replies', 'Quotes and invoices', 'Payment reminders', 'Daily sales', 'Paper to Excel', 'School fees'];
card('skills', 980, 340, 'Naija Business Skills', 'Six free AI skills for Nigerian small businesses, with an example chat where a reply is written.',
`.s{animation:s 12s infinite}@keyframes s{0%,14%{fill:#fff}17%,97%{fill:#ffffff00}100%{fill:#fff}}
.m2{animation:m2 12s -6s infinite}@keyframes m2{0%,26%{opacity:0;transform:translateY(8px)}30%,96%{opacity:1;transform:none}100%{opacity:0}}
.dot{animation:dots 1.2s infinite;}@keyframes dots{50%{opacity:.25}}.ty{opacity:0;animation:ty 12s -6s infinite}@keyframes ty{0%,8%{opacity:0}11%,25%{opacity:1}28%,100%{opacity:0}}
.ok{animation:ok 12s -6s infinite}@keyframes ok{0%,40%{opacity:0}44%,96%{opacity:1}100%{opacity:0}}`,
`${R(0, 0, 980, 340, '#e0ab3c')}${R(-40, 250, 700, 200, '#d39b2b', 90, 'transform="rotate(-8)"')}
${T(36, 62, 34, '#15120e', 'Naija Business Skills', B)}${T(36, 96, 21, '#3a2a0c', '6 free AI skills for Nigerian small businesses')}
${skills.map((s, i) => { const x = 36 + i % 2 * 256, y = 124 + Math.floor(i / 2) * 62; return R(x, y, 242, 50, '#f4d58a', 25) + R(x, y, 242, 50, '#ffffff00', 25, `class="s" style="animation-delay:${i * 2 - 12}s" stroke="#15120e" stroke-width="2"`) + `<text x="${x + 121}" y="${y + 32}" font-size="20" font-weight="600" text-anchor="middle" fill="#15120e">${s}</text>`; }).join('')}
${R(600, 26, 344, 330, '#15120e', 30)}${R(612, 38, 320, 320, '#f6f1e6', 20)}${T(632, 68, 17, '#7a6c50', 'Example', B)}
${R(628, 84, 246, 66, '#fff', 16)}${T(644, 112, 18, '#15120e', 'Good morning. Do you')}${T(644, 136, 18, '#15120e', 'deliver to Kubwa?')}
<g class="ty">${R(846, 166, 70, 36, '#cfe8c6', 16)}${[866, 881, 896].map((x, i) => `<circle class="dot" style="animation-delay:${i * .2}s" cx="${x}" cy="184" r="5" fill="#3f6b38"/>`).join('')}</g>
<g class="m2">${R(662, 166, 254, 92, '#cfe8c6', 16)}${T(678, 194, 18, '#15120e', 'Good morning! Yes, we')}${T(678, 218, 18, '#15120e', 'deliver to Kubwa. How')}${T(678, 242, 18, '#15120e', 'many would you like?')}</g>
<g class="ok">${R(662, 272, 254, 40, '#15120e', 20)}${T(789, 298, 17, '#f0c35a', 'You check it, then send', `${B} text-anchor="middle"`)}</g>`);

// 2. Portfolio: walking down the hall into the office
const hall = Array.from({ length: 6 }, (_, i) => `<rect class="h" style="transform:scale(${(.14 * 1.55 ** i).toFixed(2)});animation-delay:-${i * 1.5}s" x="-240" y="-112" width="480" height="224" fill="none" stroke="#f0c35a" stroke-width="5"/>`).join('');
card('portfolio', 480, 320, 'My portfolio', 'Walking down a gold-lined hall towards a bright office door.',
`.h{transform-origin:0 0;animation:h 9s linear infinite}@keyframes h{from{transform:scale(.13);opacity:0}12%{opacity:1}to{transform:scale(1.75);opacity:1}}.g{animation:g 4s ease-in-out infinite}@keyframes g{50%{opacity:.55}}`,
`${R(0, 0, 480, 220, '#1c2c52')}<path d="M0 220L204 128H276L480 220z" fill="#2b4076"/><path d="M0 0L204 86H276L480 0z" fill="#14203f"/><g transform="translate(240 108)">${hall}</g>
<g class="g"><circle cx="240" cy="108" r="52" fill="#f0c35a" opacity=".18"/></g>${R(213, 78, 54, 60, '#f6e3b0', 3)}${R(221, 108, 38, 5, '#5a4327')}${R(232, 92, 18, 13, '#1c2c52', 2)}${R(225, 113, 4, 14, '#5a4327')}${R(251, 113, 4, 14, '#5a4327')}
${foot('My portfolio', 'A 3D office you can walk into', 'Visit')}`);

// 3. Project Sovereign: a robot line that keeps moving
const bot = (x, c) => `<g transform="translate(${x} 0)">${R(-3, 104, 6, 12, '#8fb8a6')}<circle class="l" cx="0" cy="102" r="5" fill="#ffdf7a"/>${R(-26, 114, 52, 34, c, 8)}${R(-19, 122, 38, 17, '#0b1f18', 6)}<circle cx="-8" cy="130" r="4" fill="#8ff0ff"/><circle cx="8" cy="130" r="4" fill="#8ff0ff"/>${R(-19, 151, 38, 24, c, 6)}${R(-32, 152, 9, 19, c, 4)}${R(23, 152, 9, 19, c, 4)}${R(-14, 175, 10, 9, '#0b1f18', 2)}${R(4, 175, 10, 9, '#0b1f18', 2)}</g>`;
const tones = ['#e0ab3c', '#f2efe6', '#e5744b', '#7cc6a4'];
card('sovereign', 480, 320, 'Project Sovereign', 'Small robots move along a factory line in front of a city.',
`.b{animation:b 14s linear infinite}@keyframes b{to{transform:translateX(-480px)}}.a{animation:a 3.5s ease-in-out infinite}@keyframes a{0%,35%,100%{transform:none}50%,60%{transform:translateY(26px)}}.l{animation:l 1.8s infinite}@keyframes l{50%{opacity:.3}}.w{transform-box:fill-box;transform-origin:center;animation:w 1.75s linear infinite}@keyframes w{to{transform:rotate(-360deg)}}`,
`${R(0, 0, 480, 220, '#0f5a43')}<circle cx="392" cy="52" r="26" fill="#f0c35a"/><path d="M0 186V120h34V90h46v40h30V70h44v66h34V104h50v36h38V82h46v62h40V112h52v30h66v44z" fill="#0b4634"/>
${[[46, 102], [62, 102], [122, 84], [136, 84], [122, 104], [202, 118], [220, 118], [286, 96], [300, 96], [286, 116], [380, 124], [398, 124]].map(([x, y], i) => R(x, y, 8, 9, '#f0c35a', 1, `class="l" style="animation-delay:${i * .37}s;animation-duration:${3 + i % 4}s"`)).join('')}
<g class="b">${Array.from({ length: 9 }, (_, i) => bot(60 + i * 120, tones[i % 4])).join('')}</g>
<g class="a">${R(232, -40, 16, 108, '#15120e')}${R(218, 64, 44, 12, '#15120e', 4)}${R(218, 72, 8, 16, '#e0ab3c', 2)}${R(254, 72, 8, 16, '#e0ab3c', 2)}</g>
${R(0, 184, 480, 36, '#08261d')}${R(0, 184, 480, 6, '#e0ab3c')}${[30, 90, 150, 210, 270, 330, 390, 450].map(x => `<g class="w"><circle cx="${x}" cy="206" r="10" fill="#15120e" stroke="#8fb8a6" stroke-width="3"/><path d="M${x - 7} 206h14M${x} 199v14" stroke="#8fb8a6" stroke-width="2"/></g>`).join('')}
${foot('Project Sovereign', 'Run a robotics company in Abuja', 'Play')}`);

// 4. Museum of Web Concepts: the camera glides past framed web pages
const art = [
  `${R(0, 0, 124, 92, '#15120e')}${R(12, 16, 62, 10, '#f0c35a')}${R(12, 32, 44, 6, '#8c8271')}<circle cx="94" cy="56" r="20" fill="#e5744b"/>${R(12, 66, 34, 13, '#f0c35a', 6)}`,
  `${R(0, 0, 124, 92, '#dcebf5')}<path d="M0 92L40 40l26 30 20-22 38 44z" fill="#2b4076"/><circle cx="96" cy="22" r="10" fill="#e0ab3c"/>${R(10, 10, 40, 7, '#1c2c52')}`,
  `${R(0, 0, 124, 92, '#0f5a43')}${[0, 1, 2].map(i => R(12 + i * 36, 34, 28, 42, ['#f2efe6', '#e0ab3c', '#7cc6a4'][i], 4)).join('')}${R(12, 12, 58, 9, '#f2efe6')}`,
  `${R(0, 0, 124, 92, '#f6f1e6')}${R(0, 0, 54, 92, '#b4472a')}${R(66, 18, 44, 9, '#15120e')}${R(66, 34, 48, 5, '#a79b86')}${R(66, 44, 38, 5, '#a79b86')}${R(66, 62, 30, 13, '#15120e', 6)}`];
card('museum', 480, 320, 'Museum of Web Concepts', 'Framed web page designs glide past on a gallery wall.',
`.p{animation:p 24s linear infinite}@keyframes p{to{transform:translateX(-720px)}}`,
`${R(0, 0, 480, 220, '#8f3a22')}${R(0, 184, 480, 36, '#5e2413')}${R(0, 180, 480, 5, '#c9694a')}
<g class="p">${Array.from({ length: 8 }, (_, i) => `<g transform="translate(${28 + i * 180} 0)"><path d="M62 0L-14 184H138z" fill="#ffe7b0" opacity=".16"/>${R(54, 0, 16, 9, '#15120e', 3)}${R(-9, 41, 142, 110, '#e0ab3c', 3)}${R(-3, 47, 130, 98, '#15120e', 2)}<g transform="translate(0 50)">${art[i % 4]}</g></g>`).join('')}</g>
${foot('Museum of Web Concepts', '11 website designs to walk through', 'Enter')}`);
// 5. Contact: loose jobs drop into one machine and come out finished
const jobs = [['Invoices', 92], ['Reports', 240], ['Messages', 388]];
card('contact', 480, 320, 'Work with me', 'Repeated jobs drop into a machine and each one comes out ticked.',
`.j{animation:j 6s ease-in infinite}@keyframes j{0%{transform:translateY(-60px);opacity:0}15%,35%{transform:none;opacity:1}55%,100%{transform:translateY(74px);opacity:0}}.k{animation:k 6s infinite}@keyframes k{0%,58%{opacity:.18}66%,92%{opacity:1}100%{opacity:.18}}.c{transform-box:fill-box;transform-origin:center;animation:c 6s linear infinite}@keyframes c{to{transform:rotate(360deg)}}`,
`${R(0, 0, 480, 220, '#efe7d6')}${jobs.map(([n, x], i) => `<g class="j" style="animation-delay:${i * .5}s">${R(x - 62, 24, 124, 40, '#fff', 8, 'stroke="#d8cbb0" stroke-width="2"')}${T(x, 51, 19, '#15120e', n, 'text-anchor="middle" font-weight="600"')}</g>`).join('')}
${R(20, 92, 440, 62, '#15120e', 14)}${R(20, 92, 440, 7, '#e0ab3c', 3)}${[54, 426].map(x => `<g class="c">${[0, 45, 90, 135].map(a => `<rect x="${x - 4}" y="106" width="8" height="38" rx="2" fill="#e0ab3c" transform="rotate(${a} ${x} 125)"/>`).join('')}<circle cx="${x}" cy="125" r="8" fill="#15120e"/></g>`).join('')}${T(240, 133, 22, '#f0c35a', 'AUTOMATED', `${B} text-anchor="middle" letter-spacing="3"`)}
${jobs.map(([, x], i) => `<g class="k" style="animation-delay:${i * .5}s"><circle cx="${x}" cy="186" r="19" fill="#2f7d4f"/><path d="M${x - 8} 186l6 7 11-13" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></g>`).join('')}
${foot('Work with me', 'Tell me what costs you time', 'Talk')}`);
// 6. The 3D office template: the sign, its symbol and the screen change together, as they do for a buyer
const looks = [
  ['NORTHLIGHT', '#f2955a', '<path d="M-34 22L-11-16 6 12 17-4 34 22z"/><circle cx="21" cy="-17" r="7"/>', '#f4efe3', '#2f5d4b', '#e9b452'],
  ['YOUR NAME', '#6fd0c8', '<circle r="19" fill="none" stroke="#6fd0c8" stroke-width="7"/><circle r="6"/>', '#12343b', '#6fd0c8', '#f4efe3'],
  ['YOUR STUDIO', '#f0c35a', '<rect x="-24" y="-18" width="21" height="21" rx="3"/><rect x="3" y="-18" width="21" height="21" rx="3" opacity=".6"/><rect x="-24" y="9" width="48" height="13" rx="3"/>', '#f7dcd0', '#8f3a22', '#15120e']];
card('template', 980, 340, '3D Office Portfolio Template', 'A wood-panelled office where the name on the wall and the website on the monitor change together, with a small robot on the desk.',
`.v{opacity:0;animation:v 12s infinite}.v0{opacity:1}@keyframes v{0%{opacity:0}3%,36%{opacity:1}38%,100%{opacity:0}}.r{animation:r 4s ease-in-out infinite}@keyframes r{0%,60%,100%{transform:none}75%{transform:translateY(-7px)}}.e{transform-box:fill-box;transform-origin:center;animation:e 5s infinite}@keyframes e{0%,94%,100%{transform:none}97%{transform:scaleY(.1)}}.u{transform-origin:0 0;animation:u 4s ease-in-out infinite}@keyframes u{0%,55%,100%{transform:none}65%,85%{transform:rotate(-120deg)}75%{transform:rotate(-95deg)}}`,
`${R(0, 0, 980, 340, '#24120b')}${Array.from({ length: 29 }, (_, i) => R(404 + i * 20, 0, 13, 262, i % 3 ? '#5b3020' : '#66382a', 1)).join('')}
<defs>${looks.map(([, c], i) => `<radialGradient id="g${i}"><stop stop-color="${c}" stop-opacity=".5"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient>`).join('')}</defs>${looks.map((_, i) => `<g class="v v${i}" style="animation-delay:${i * 4 - 13.5}s"><ellipse cx="700" cy="56" rx="270" ry="150" fill="url(#g${i})"/></g>`).join('')}
${R(404, 262, 576, 78, '#8a4b2a')}${R(404, 262, 576, 6, '#b06a3e')}
${R(684, 236, 32, 26, '#0d0907')}${R(640, 256, 120, 10, '#0d0907', 4)}${R(566, 98, 268, 144, '#0d0907', 8)}
${looks.map(([n, c, mark, bg, a, b], i) => `<g class="v v${i}" style="animation-delay:${i * 4 - 13.5}s"><g fill="${c}"><g transform="translate(700 36)">${mark}</g>${T(700, 86, 22, c, n, `${B} text-anchor="middle" letter-spacing="3"`)}</g>${R(574, 106, 252, 128, bg, 3)}${R(590, 122, 92, 13, a, 2)}${R(590, 141, 66, 13, a, 2)}${R(590, 166, 84, 5, a, 2, 'opacity=".5"')}${R(590, 176, 70, 5, a, 2, 'opacity=".5"')}${R(590, 196, 54, 18, b, 9)}${i === 0 ? `${R(706, 118, 104, 104, a, 12)}<circle cx="776" cy="148" r="14" fill="${b}"/><path d="M706 200l34-38 24 26 18-16 28 28v10a12 12 0 0 1-12 12h-80a12 12 0 0 1-12-12z" fill="#1d3f33"/>` : i === 1 ? [0, 1, 2, 3].map(k => R(706 + k % 2 * 54, 118 + Math.floor(k / 2) * 54, 48, 48, k % 3 ? '#1f5660' : a, 8)).join('') : `<circle cx="758" cy="170" r="50" fill="${a}"/><circle cx="758" cy="170" r="26" fill="#f0c35a"/>`}</g>`).join('')}
<g class="r"><g transform="translate(494 0)">${R(-2, 168, 4, 14, '#e9dccb')}<circle cx="0" cy="166" r="6" fill="#f2955a"/>${R(-34, 180, 68, 50, '#f6efe4', 16)}${R(-26, 188, 52, 34, '#15120e', 9)}<g fill="#ffb25e"><circle class="e" cx="-11" cy="203" r="5"/><circle class="e" cx="11" cy="203" r="5"/></g><path d="M-6 212q6 5 12 0" fill="none" stroke="#ffb25e" stroke-width="2.5" stroke-linecap="round"/>${R(-20, 233, 40, 34, '#f6efe4', 12)}${R(-33, 238, 11, 24, '#e3d6c3', 5)}<g transform="translate(25 242)"><rect class="u" x="-5" y="-3" width="11" height="26" rx="5" fill="#e3d6c3"/></g></g></g>
${R(481, 265, 10, 9, '#15120e', 3)}${R(497, 265, 10, 9, '#15120e', 3)}
${R(880, 250, 62, 11, '#f6efe4', 2)}${R(874, 261, 72, 11, '#2f5d4b', 2)}${R(880, 272, 62, 11, '#d9633a', 2)}${R(640, 286, 130, 20, '#efe5d6', 5)}${Array.from({ length: 9 }, (_, i) => R(646 + i * 13.3, 290, 10, 5, '#a5937d', 1) + R(646 + i * 13.3, 298, 10, 5, '#a5937d', 1)).join('')}
${T(36, 70, 34, '#fff', '3D Office', B)}${T(36, 108, 34, '#fff', 'Portfolio Template', B)}
${T(36, 152, 21, '#e0c9b6', 'Your name on the wall.')}${T(36, 180, 21, '#e0c9b6', 'Your website on the monitor.')}
${R(36, 218, 210, 50, '#f2955a', 25)}${T(141, 250, 20, '#1b0d07', 'Get this template', `${B} text-anchor="middle"`)}${T(264, 250, 21, '#fff', '$39', B)}
${T(36, 302, 18, '#b89c88', 'HTML files, sold on Gumroad')}`);
console.log('6 cards drawn');
