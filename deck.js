/* 读取一站的 slide：数据库里有主持人改过的版本就用它，没有就用默认 */
(function () {
  const keyed = (d) => d.map((s, i) => Object.assign({ k: s.k || ('d' + i) }, s));
  H.defaultDeck = id => keyed((window.DEFAULT_DECKS || {})[id] || []);
  H.watchDeck = (id, cb) => {
    const def = H.defaultDeck(id);
    if (!H.ready) { cb(def, false); return; }
    H.ref(`stations/${id}/deck`).on('value', snap => {
      const v = snap.val();
      cb(Array.isArray(v) && v.length ? keyed(v) : def, !!v);
    }, () => cb(def, false));
  };
  H.slideLabel = s => ({
    cover: '封面', photo: '照片', song: '歌名', lyric: '歌词', talk: '分享', question: '问答', wall: '留言墙', feedback: '心得', end: '结尾'
  }[s.type] || s.type);
  H.slideTitle = s => s.type === 'lyric' ? `${s.song} · ${s.sec}` : s.type === 'photo' ? (s.caption || '照片') : (s.song || s.title || s.q || '');
  H.songsOf = deck => {
    const out = []; let cur = null;
    deck.forEach(s => {
      if (s.type === 'song') { cur = { song: s.song, by: s.by, color: s.color, parts: [] }; out.push(cur); }
      else if (s.type === 'photo' && s.song && (!cur || cur.song !== s.song)) {
        cur = { song: s.song, by: '', color: '', parts: ((window.SONG_LYRICS || {})[s.song] || []).map(([sec, text]) => ({ sec, text })) }; out.push(cur);
      }
      else if (s.type === 'lyric' && cur) {
        if (!cur.parts.some(p => p.text === s.text)) cur.parts.push({ sec: s.sec, text: s.text });
      }
    });
    return out;
  };
  H.REACT = { heart: '❤️', clap: '👏', pray: '🙏', star: '✨' };
  H.REACT_NAME = { heart: '爱心', clap: '掌声', pray: '随喜', star: '加油' };
})();
