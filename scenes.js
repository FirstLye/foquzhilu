/* 每首歌的插图场景（白色半透明线条，叠在歌的颜色上，会轻轻动） */
(function () {
  const W = 'fill="currentColor"', L = 'fill="none" stroke="currentColor" stroke-linecap="round"';
  const stars = (n, seed) => { let s = seed, o = ''; const r = () => (s = (s * 9301 + 49297) % 233280) / 233280;
    for (let i = 0; i < n; i++) o += `<circle class="tw" style="animation-delay:${(r() * 3).toFixed(2)}s" cx="${(r() * 1600) | 0}" cy="${(r() * 420) | 0}" r="${(1.5 + r() * 3).toFixed(1)}" ${W}/>`; return o; };
  const cloud = (x, y, s, d) => `<g class="drift" style="animation-duration:${d}s"><g transform="translate(${x} ${y}) scale(${s})" ${W} opacity=".55"><circle cx="0" cy="0" r="40"/><circle cx="45" cy="-18" r="52"/><circle cx="100" cy="0" r="42"/><rect x="-40" y="0" width="182" height="40" rx="20"/></g></g>`;
  const lotus = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})">
    <circle class="pulse" r="190" ${W} opacity=".08"/><circle class="pulse" style="animation-delay:1.2s" r="130" ${W} opacity=".1"/>
    <g ${W} opacity=".55"><path d="M0 0C-30-60-30-130 0-180C30-130 30-60 0 0z"/>
    <path d="M0 0C-70-30-110-90-110-150C-60-130-20-80 0 0z" opacity=".85"/><path d="M0 0C70-30 110-90 110-150C60-130 20-80 0 0z" opacity=".85"/>
    <path d="M0 0C-100-5-160-45-185-95C-120-95-50-60 0 0z" opacity=".7"/><path d="M0 0C100-5 160-45 185-95C120-95 50-60 0 0z" opacity=".7"/></g>
    <path d="M-220 10Q0 40 220 10" ${L} stroke-width="5" opacity=".5"/></g>`;
  const notes = (n) => { let o = ''; for (let i = 0; i < n; i++) { const x = 80 + i * (1440 / n) + (i % 2) * 60, y = 520 + (i % 3) * 110;
    o += `<g class="float" style="animation-delay:${i * .7}s"><g transform="translate(${x} ${y}) scale(${1 + (i % 3) * .3})" ${W} opacity=".45"><ellipse cx="0" cy="40" rx="18" ry="13" transform="rotate(-20 0 40)"/><rect x="14" y="-40" width="5" height="80"/>${i % 2 ? '<ellipse cx="60" cy="28" rx="18" ry="13" transform="rotate(-20 60 28)"/><rect x="74" y="-52" width="5" height="80"/><path d="M14-40L79-52v14L14-26z"/>' : '<path d="M19-40q30 10 18 40q-2-22-18-24z"/>'}</g></g>`; } return o; };

  window.SCENES = {
    none: { name: '无插图', svg: '' },
    notes: { name: '音符唱片', svg: `<g class="spin" style="transform-origin:1450px 820px"><circle cx="1450" cy="820" r="260" ${W} opacity=".12"/><circle cx="1450" cy="820" r="200" ${L} stroke-width="3" opacity=".25"/><circle cx="1450" cy="820" r="140" ${L} stroke-width="3" opacity=".25"/><circle cx="1450" cy="820" r="55" ${W} opacity=".4"/></g>${notes(7)}` },
    sun: { name: '太阳微笑', svg: `<g class="spin" style="transform-origin:1380px 190px">${Array.from({ length: 16 }, (_, i) => `<rect x="1374" y="-30" width="12" height="80" rx="6" ${W} opacity=".45" transform="rotate(${i * 22.5} 1380 190)"/>`).join('')}</g>
      <circle cx="1380" cy="190" r="120" ${W} opacity=".55"/><circle cx="1345" cy="170" r="10" fill="var(--face,#ff8a3d)"/><circle cx="1415" cy="170" r="10" fill="var(--face,#ff8a3d)"/><path d="M1335 215q45 40 90 0" stroke="var(--face,#ff8a3d)" stroke-width="10" fill="none" stroke-linecap="round"/>
      ${cloud(120, 160, 1, 38)}${cloud(-200, 320, .7, 52)}
      <path d="M0 820Q400 700 800 800T1600 760V900H0z" ${W} opacity=".2"/><path d="M0 860Q500 780 1000 850T1600 830V900H0z" ${W} opacity=".25"/>` },
    path: { name: '小路远方', svg: `<path d="M0 640Q300 560 620 610T1600 560V900H0z" ${W} opacity=".14"/><path d="M0 720Q400 640 900 700T1600 670V900H0z" ${W} opacity=".2"/>
      <path d="M640 900C700 800 980 760 900 700S760 640 800 610" ${L} stroke-width="70" opacity=".25"/><path d="M640 900C700 800 980 760 900 700S760 640 800 610" ${L} stroke-width="5" stroke-dasharray="14 26" opacity=".7" class="dash"/>
      <circle cx="800" cy="560" r="60" ${W} opacity=".35" class="pulse"/>${stars(10, 7)}` },
    listen: { name: '聆听声波', svg: `${stars(40, 3)}${[1, 2, 3, 4, 5].map(i => `<circle class="wave" style="animation-delay:${i * .8}s" cx="800" cy="980" r="200" ${L} stroke-width="4"/>`).join('')}
      <circle cx="800" cy="980" r="160" ${W} opacity=".35"/>` },
    wheel: { name: '法轮转转', svg: `<g class="spin" style="transform-origin:1400px 760px"><circle cx="1400" cy="760" r="300" ${L} stroke-width="22" opacity=".35"/><circle cx="1400" cy="760" r="70" ${W} opacity=".4"/>
      ${Array.from({ length: 8 }, (_, i) => `<g transform="rotate(${i * 45} 1400 760)"><rect x="1392" y="460" width="16" height="230" ${W} opacity=".35"/><circle cx="1400" cy="440" r="22" ${W} opacity=".4"/></g>`).join('')}</g>
      <g class="spinr" style="transform-origin:180px 200px"><circle cx="180" cy="200" r="120" ${L} stroke-width="10" opacity=".25"/>${Array.from({ length: 8 }, (_, i) => `<rect x="176" y="90" width="8" height="80" ${W} opacity=".25" transform="rotate(${i * 45} 180 200)"/>`).join('')}</g>` },
    lake: { name: '平静湖月', svg: `${stars(30, 11)}<circle cx="1250" cy="230" r="95" ${W} opacity=".6"/><circle cx="1290" cy="205" r="85" fill="var(--face,#4aa3ff)" opacity=".5"/>
      <rect x="0" y="640" width="1600" height="260" ${W} opacity=".1"/><path d="M0 640H1600" ${L} stroke-width="3" opacity=".4"/>
      ${[0, 1, 2, 3].map(i => `<ellipse class="ripple" style="animation-delay:${i * 1.5}s" cx="1250" cy="${700 + i * 40}" rx="${200 + i * 80}" ry="${8 + i * 3}" ${L} stroke-width="3"/>`).join('')}
      ${[60, 110, 150, 1480, 1530].map((x, i) => `<g class="sway" style="transform-origin:${x}px 900px;animation-delay:${i * .4}s"><path d="M${x} 900Q${x + 10} 760 ${x - 5} 640" ${L} stroke-width="5" opacity=".5"/><ellipse cx="${x - 5}" cy="660" rx="9" ry="30" ${W} opacity=".5"/></g>`).join('')}` },
    rainbow: { name: '彩虹晴天', svg: `${[0, 1, 2, 3, 4].map(i => `<path d="M-100 900A${700 - i * 55} ${700 - i * 55} 0 0 1 ${1300 - i * 110} 900" ${L} stroke-width="38" opacity="${.32 - i * .04}"/>`).join('')}
      ${cloud(1150, 200, 1.2, 46)}${cloud(900, 120, .8, 60)}<circle cx="1420" cy="150" r="70" ${W} opacity=".5" class="pulse"/>` },
    stars: { name: '星星初心', svg: `${stars(60, 21)}${[[300, 220], [1300, 160], [900, 320]].map(([x, y], i) => `<path class="tw" style="animation-delay:${i}s" d="M${x} ${y - 40}L${x + 10} ${y - 10}L${x + 40} ${y}L${x + 10} ${y + 10}L${x} ${y + 40}L${x - 10} ${y + 10}L${x - 40} ${y}L${x - 10} ${y - 10}z" ${W} opacity=".8"/>`).join('')}
      <g class="fly"><path d="M0 0L90 30L0 60L20 30z" ${W} opacity=".7" transform="translate(-200 600) rotate(-15)"/></g>
      <path d="M0 900Q800 600 1600 900z" ${W} opacity=".18"/><circle cx="800" cy="900" r="180" ${W} opacity=".3" class="pulse"/>` },
    mountain: { name: '山路同行', svg: `<path d="M0 900L260 520L460 720L720 380L1000 700L1240 480L1600 860V900z" ${W} opacity=".14"/>
      <path d="M0 900L380 640L620 780L900 560L1200 800L1600 640V900z" ${W} opacity=".2"/><path d="M700 380L720 380L760 430L735 420L720 440L705 420L680 430z" ${W} opacity=".6"/>
      <path d="M300 900Q700 780 820 700T1100 560" ${L} stroke-width="6" stroke-dasharray="4 22" opacity=".7" class="dash"/>
      ${[0, 1, 2, 3, 4].map(i => `<g class="float" style="animation-delay:${i * .3}s"><circle cx="${560 + i * 60}" cy="${820 - i * 22}" r="12" ${W} opacity=".75"/><rect x="${551 + i * 60}" y="${836 - i * 22}" width="18" height="34" rx="9" ${W} opacity=".75"/></g>`).join('')}${cloud(200, 160, .9, 50)}` },
    paddy: { name: '稻田树林风', svg: `${[0, 1, 2].map(i => `<path class="windl" style="animation-delay:${i * 1.3}s" d="M-200 ${180 + i * 90}q120-40 240 0t240 0t240 0" ${L} stroke-width="5" opacity=".5"/>`).join('')}
      ${[[1300, 560, 1.2], [1460, 600, .9], [180, 590, 1]].map(([x, y, s], i) => `<g class="sway" style="transform-origin:${x}px 900px;animation-delay:${i * .5}s"><rect x="${x - 10 * s}" y="${y}" width="${20 * s}" height="${900 - y}" ${W} opacity=".35"/><circle cx="${x}" cy="${y - 40 * s}" r="${110 * s}" ${W} opacity=".2"/><circle cx="${x - 70 * s}" cy="${y + 10}" r="${70 * s}" ${W} opacity=".16"/><circle cx="${x + 70 * s}" cy="${y + 10}" r="${70 * s}" ${W} opacity=".16"/></g>`).join('')}
      ${Array.from({ length: 30 }, (_, i) => { const x = 20 + i * 54; return `<g class="sway" style="transform-origin:${x}px 900px;animation-delay:${(i % 6) * .25}s"><path d="M${x} 900Q${x + 6} 800 ${x + 30} 740" ${L} stroke-width="4" opacity=".55"/><ellipse cx="${x + 32}" cy="745" rx="7" ry="20" transform="rotate(35 ${x + 32} 745)" ${W} opacity=".6"/></g>`; }).join('')}` },
    lotus: { name: '莲花慈心', svg: `${stars(25, 5)}${lotus(800, 880, 1.6)}` },
    heart: { name: '爱心', svg: `${Array.from({ length: 12 }, (_, i) => `<g class="float" style="animation-delay:${i * .5}s"><path transform="translate(${60 + i * 130} ${560 + (i % 4) * 80}) scale(${.6 + (i % 3) * .3})" d="M0 30C-40 0-40-40-10-40C0-40 0-30 0-25C0-30 0-40 10-40C40-40 40 0 0 30z" ${W} opacity=".4"/></g>`).join('')}` }
  };
  window.SONG_SCENE = {
    '微笑 + 生命中的朋友': 'sun', '微笑': 'sun', '生命中的朋友': 'sun', 'Ehipassiko': 'path', '聆听': 'listen',
    '我苦 我乐 我转转念': 'wheel', '我苦我乐我转转念': 'wheel', '平静': 'lake', '明白': 'rainbow', '初心': 'stars',
    '与法同行': 'mountain', '稻、树林和风': 'paddy', 'The Chant of Metta': 'lotus', 'Metta': 'lotus'
  };
  /* 版式：scene 插图满版 / split 左右分割 / bar 下方字条 / soft 柔和渐层 */
  window.LAYOUTS = { scene: '插图满版', split: '左右分割（像《微笑》）', bar: '下方白色字条（像《无常》）', soft: '柔和渐层（像《与法同行》）' };
  window.SONG_LAYOUT = {
    'Ehipassiko': { lay: 'bar', a: '#c6ecf7', ink: '#1f7f8c', grid: '#9fd8ea' },
    '聆听': { lay: 'soft', a: '#e9e4ff', b: '#ffe3ef', c: '#dff4ff', ink: '#3b2a6b' },
    '我苦 我乐 我转转念': { lay: 'split', a: '#ffd23f', b: '#8fd3f4', ink: '#1d2b53' }, '我苦我乐我转转念': { lay: 'split', a: '#ffd23f', b: '#8fd3f4', ink: '#1d2b53' },
    '平静': { lay: 'scene' },
    '明白': { lay: 'soft', a: '#fff1c9', b: '#ffd9e8', c: '#d9f0ff', ink: '#5a2d82' },
    '初心': { lay: 'split', a: '#ff9eb5', b: '#fff2b3', ink: '#5a1631' },
    '稻、树林和风': { lay: 'bar', a: '#e2f5cf', ink: '#4f7f23', grid: '#c6e6a6' }
  };
  window.TYPE_SCENE = { cover: 'notes', talk: 'lotus', question: 'heart', wall: 'heart', feedback: 'heart', end: 'notes', photo: 'none' };
  window.SCENE_CSS = `
#scene{position:absolute;inset:0;pointer-events:none;color:#fff}
#scene svg{position:absolute;inset:0;width:100%;height:100%}
svg .spin{animation:spin 60s linear infinite}svg .spinr{animation:spin 80s linear infinite reverse}
svg .tw{animation:tw 3s ease-in-out infinite}
svg .drift{animation:drift 40s linear infinite}
svg .float{animation:fl 6s ease-in-out infinite}
svg .pulse{animation:pu 5s ease-in-out infinite;transform-box:fill-box;transform-origin:center}
svg .wave{animation:wv 4s ease-out infinite;transform-box:fill-box;transform-origin:center;opacity:0}
svg .ripple{animation:rp 6s ease-in-out infinite;transform-box:fill-box;transform-origin:center}
svg .sway{animation:sw 5s ease-in-out infinite}
svg .windl{animation:wd 7s linear infinite}
svg .dash{animation:da 3s linear infinite}
svg .fly{animation:fy 14s linear infinite}
@keyframes spin{to{transform:rotate(360deg)}}
@keyframes tw{50%{opacity:.2}}
@keyframes drift{from{transform:translateX(-300px)}to{transform:translateX(1900px)}}
@keyframes fl{50%{transform:translateY(-26px)}}
@keyframes pu{50%{transform:scale(1.12);opacity:.5}}
@keyframes wv{0%{transform:scale(.6);opacity:.6}100%{transform:scale(4);opacity:0}}
@keyframes rp{50%{transform:scaleX(1.15);opacity:.25}}
@keyframes sw{50%{transform:rotate(4deg)}}
@keyframes wd{from{transform:translateX(0)}to{transform:translateX(1900px)}}
@keyframes da{to{stroke-dashoffset:-80}}
@keyframes fy{from{transform:translate(0,0)}to{transform:translate(2000px,-500px)}}`;
})();
