/* 共用：Firebase、头像、工具 */
(function () {
  const C = window.FIREBASE_CONFIG;
  const ok = C && C.apiKey && !/YOUR_/.test(C.apiKey);
  let app = null, db = null, auth = null;
  if (ok && window.firebase) {
    app = firebase.initializeApp(C);
    db = firebase.database();
    auth = firebase.auth();
  }
  const H = window.H = {};
  H.db = db; H.auth = auth; H.ready = !!db;
  H.hostEmails = (window.HOST_EMAILS || []).map(e => e.toLowerCase());

  H.esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  H.q = k => new URLSearchParams(location.search).get(k);
  H.station = id => (window.STATIONS || []).find(s => s.id === id) || (window.STATIONS || [])[0];
  H.ref = p => db ? db.ref(p) : null;

  /* 匿名登录（观众），回传 uid */
  H.anon = () => new Promise((res, rej) => {
    if (!auth) return rej('no-db');
    const un = auth.onAuthStateChanged(u => {
      if (u) { un(); res(u); }
      else auth.signInAnonymously().catch(rej);
    });
  });
  H.isHost = u => !!(u && u.email && H.hostEmails.includes(u.email.toLowerCase()));
  H.hostLogin = () => auth.signInWithPopup(new firebase.auth.GoogleAuthProvider());

  /* ---------- 头像 ---------- */
  H.AV = {
    bg: ['#ff5c8a', '#ffb000', '#2bb3a3', '#6b7cff', '#8c5cff', '#ff8a3d', '#00a86b', '#1d1d2b'],
    skin: ['#ffe0c7', '#f7c9a3', '#e2a87a', '#b9784f', '#8a5434'],
    hair: ['短发', '长发', '丸子头', '卷卷', '寸头', '帽子'],
    hairColor: ['#1b1b1f', '#5a3a22', '#c97b3f', '#f0c24b', '#ff7aa8', '#7f8cff'],
    eyes: ['笑眼', '圆眼', '眨眼', '闭眼'],
    mouth: ['微笑', '大笑', '嘟嘴', '哇'],
    acc: ['无', '眼镜', '耳机', '小花', '腮红']
  };
  H.randAvatar = () => {
    const r = a => Math.floor(Math.random() * a.length);
    return { bg: r(H.AV.bg), skin: r(H.AV.skin), hair: r(H.AV.hair), hc: r(H.AV.hairColor), eyes: r(H.AV.eyes), mouth: r(H.AV.mouth), acc: Math.random() < .5 ? 0 : r(H.AV.acc) };
  };
  H.avatar = (a) => {
    a = a || {};
    const n = (k, arr) => Math.max(0, Math.min(arr.length - 1, +a[k] || 0));
    const bg = H.AV.bg[n('bg', H.AV.bg)], sk = H.AV.skin[n('skin', H.AV.skin)], hc = H.AV.hairColor[n('hc', H.AV.hairColor)];
    const hair = n('hair', H.AV.hair), eyes = n('eyes', H.AV.eyes), mouth = n('mouth', H.AV.mouth), acc = n('acc', H.AV.acc);
    let back = '', front = '';
    if (hair === 0) front = `<path d="M26 46c0-17 11-26 24-26s24 9 24 26c-6-7-14-11-24-11s-18 4-24 11z" fill="${hc}"/>`;
    if (hair === 1) { back = `<path d="M22 50c0-20 12-31 28-31s28 11 28 31v30H22z" fill="${hc}"/>`; front = `<path d="M27 46c2-15 11-23 23-23s21 8 23 23c-8-8-15-10-23-10s-15 2-23 10z" fill="${hc}"/>`; }
    if (hair === 2) front = `<circle cx="50" cy="16" r="10" fill="${hc}"/><path d="M26 46c0-17 11-25 24-25s24 8 24 25c-6-6-14-10-24-10s-18 4-24 10z" fill="${hc}"/>`;
    if (hair === 3) front = [28, 38, 50, 62, 72].map((x, i) => `<circle cx="${x}" cy="${i % 2 ? 26 : 32}" r="9" fill="${hc}"/>`).join('');
    if (hair === 4) front = `<path d="M29 40c2-11 10-17 21-17s19 6 21 17c-6-4-13-6-21-6s-15 2-21 6z" fill="${hc}"/>`;
    if (hair === 5) front = `<path d="M24 42c0-15 11-24 26-24s26 9 26 24z" fill="${hc}"/><rect x="18" y="38" width="64" height="7" rx="3.5" fill="${hc}"/>`;
    const E = [
      `<path d="M38 52q4-5 8 0M54 52q4-5 8 0" stroke="#222" stroke-width="2.6" fill="none" stroke-linecap="round"/>`,
      `<circle cx="42" cy="52" r="3.4" fill="#222"/><circle cx="58" cy="52" r="3.4" fill="#222"/><circle cx="43" cy="51" r="1" fill="#fff"/><circle cx="59" cy="51" r="1" fill="#fff"/>`,
      `<circle cx="42" cy="52" r="3.4" fill="#222"/><path d="M54 52h8" stroke="#222" stroke-width="2.6" stroke-linecap="round"/>`,
      `<path d="M38 52q4 4 8 0M54 52q4 4 8 0" stroke="#222" stroke-width="2.6" fill="none" stroke-linecap="round"/>`
    ][eyes];
    const M = [
      `<path d="M43 63q7 6 14 0" stroke="#222" stroke-width="2.6" fill="none" stroke-linecap="round"/>`,
      `<path d="M41 61q9 12 18 0z" fill="#7a1f2b"/>`,
      `<circle cx="50" cy="64" r="3" fill="#c2405e"/>`,
      `<ellipse cx="50" cy="64" rx="4" ry="5" fill="#7a1f2b"/>`
    ][mouth];
    const A = [
      '',
      `<g stroke="#222" stroke-width="2" fill="none"><circle cx="42" cy="52" r="7"/><circle cx="58" cy="52" r="7"/><path d="M49 52h2"/></g>`,
      `<path d="M24 54c0-18 11-30 26-30s26 12 26 30" stroke="#222" stroke-width="4" fill="none"/><rect x="18" y="48" width="9" height="16" rx="4" fill="#222"/><rect x="73" y="48" width="9" height="16" rx="4" fill="#222"/>`,
      `<g transform="translate(70 30)"><circle r="4" cx="0" cy="-5" fill="#fff"/><circle r="4" cx="5" cy="0" fill="#fff"/><circle r="4" cx="0" cy="5" fill="#fff"/><circle r="4" cx="-5" cy="0" fill="#fff"/><circle r="3" fill="#ffb000"/></g>`,
      `<ellipse cx="36" cy="60" rx="5" ry="3" fill="#ff7a9a" opacity=".6"/><ellipse cx="64" cy="60" rx="5" ry="3" fill="#ff7a9a" opacity=".6"/>`
    ][acc];
    return `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><rect width="100" height="100" rx="50" fill="${bg}"/>${back}<path d="M30 86c4-10 11-14 20-14s16 4 20 14v14H30z" fill="${sk}" opacity=".9"/><circle cx="50" cy="52" r="22" fill="${sk}"/>${front}${E}${M}${A}</svg>`;
  };

  H.ago = t => {
    const d = (Date.now() - t) / 1000;
    if (d < 60) return '刚刚';
    if (d < 3600) return Math.floor(d / 60) + ' 分钟前';
    if (d < 86400) return Math.floor(d / 3600) + ' 小时前';
    return new Date(t).toLocaleDateString('zh-CN');
  };
  H.joinUrl = id => new URL('join.html?id=' + encodeURIComponent(id), location.href).href;
  H.qr = (el, text, size) => {
    if (!window.qrcode) return;
    const q = qrcode(0, 'M'); q.addData(text); q.make();
    el.innerHTML = q.createSvgTag({ cellSize: 4, margin: 2, scalable: true });
    const s = el.querySelector('svg'); if (s) { s.style.width = s.style.height = (size || 180) + 'px'; }
  };
  H.toast = (msg) => {
    let t = document.getElementById('toast');
    if (!t) { t = document.createElement('div'); t.id = 'toast'; document.body.appendChild(t); }
    t.textContent = msg; t.className = 'show';
    clearTimeout(H._tt); H._tt = setTimeout(() => t.className = '', 2200);
  };
})();
