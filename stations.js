/* 热爱佛曲这条路 · 每一站的资料
   新增一站：在 STATIONS 里复制一段，改 id / 名称 / 日期 / 地点 / 经纬度即可。 */

window.JOURNEY = {
  title: '热爱佛曲这条路',
  subtitle: '一站一站，把佛曲唱到马来西亚的每个角落',
  band: '乐团 · 海杰 · 乙铭 · 愉恩 · 佳涌',
  ig: '' // 乐团 IG 链接，例如 https://instagram.com/xxxx
};

window.STATIONS = [
  {
    id: 'ukm-2026',
    no: 1,
    name: 'UKM与三宝相遇',
    short: 'UKM · Kajang',
    series: '聚缘小站 最终站 · 这不是普通的 Music Night',
    date: '2026-12-15',
    dateText: '2026年12月15日（星期二）',
    time: '7:30pm – 10:00pm',
    venue: '37 Degree Cafe Kajang',
    city: 'Kajang, Selangor',
    lat: 2.993, lng: 101.787,
    organizer: 'UKM 国大佛学联谊会（BFUKM）',
    organizerIG: 'https://instagram.com/ukmbf_1981',
    organizerIGText: '@ukmbf_1981',
    shareIG: '', // 这一站要大家追踪的 IG，迟些补上
    theme: { a: '#ff5c8a', b: '#ffd6e2', ink: '#4a0f24' },
    poster: 'ukm-2026-poster.jpg',
    flowImg: 'ukm-2026-flow.jpg',
    team: [
      { name: '赖乙铭', en: 'Yikming', role: '主持 · 吉他 · 分享', ig: 'lyeyikming' },
      { name: '曾海杰', en: 'Ryan', role: '主唱 · 分享', ig: 'ryanlionryanlion89' },
      { name: '黄愉恩', en: 'Yu En', role: '键盘 · 主唱 · 分享', ig: 'ngyuen729' },
      { name: '张佳涌', en: 'Chiayeung', role: '吉他', ig: 'chiayeung_teoh' }
    ],
    contacts: '家维 017-572 7570 · 挺献 018-258 5113',
    perks: '参与者免费 Chagee 25 杯 · 提供免费交通',
    flow: [
      { t: '8:00', title: '开场与破冰', note: '温暖欢迎', songs: '《微笑》+《生命中的朋友》Remix', who: 'Yikming 主持：欢迎大家，扫码进入互动墙' },
      { t: '8:10', title: '第一阶段 · 初遇三宝', note: '', songs: '《Ehipassiko》', who: 'Yikming：中学时被朋友“骗”去皈依的趣事，来亲身体验、来看' },
      { t: '8:22', title: '第一阶段 · 初遇三宝', note: '', songs: '《聆听》', who: 'Yikming / 海杰：在忙碌生活中聆听内心的声音' },
      { t: '8:32', title: '第二阶段 · 在这曲弘的路上', note: '', songs: '《我苦我乐我转转念》', who: '“四他”：面对它、接受它、处理它、放下它' },
      { t: '8:45', title: '第三阶段 · 最受用/难忘', note: '觉察与平静', songs: '《平静》', who: '海杰：面对职场压力，观照“呼吸”找回安定' },
      { t: '8:55', title: '小组讨论', note: '互动交流', songs: '轻柔纯音乐', who: '辅导员引导分组交流，金句发到互动屏幕' },
      { t: '9:15', title: '第三阶段 · 信仰与生活连接', note: '明心与初心', songs: '《明白》+《初心》', who: 'Yikming：回应互动墙留言，信仰让我们更加明白' },
      { t: '9:27', title: '第三阶段 · 信仰与生活连接', note: '法侣与承担', songs: '《与法同行》', who: 'Yu En：在佛学会承担理事的心路历程' },
      { t: '9:40', title: '总结与回向', note: '平静与祝福', songs: '《稻、树林和风》· Metta 慈心回向', who: 'Yikming：总结今晚，平静-静坐，9:50 圆满' }
    ]
  }
];

/* ---------- 歌词（只放歌词，一段一张 slide） ---------- */
const S = (song, sec, text, extra) => Object.assign({ type: 'lyric', song, sec, text }, extra || {});
const T = (song, by, extra) => Object.assign({ type: 'song', song, by: by || '' }, extra || {});

const L = {
  smile_v1: '微笑 让一切变得更美好\n让你我的心中没有烦恼\n它是沙漠中的绿岛',
  smile_v2: '烦躁 头上冒着烟咆哮\n（嘴巴冒着火牢骚）\n走向前给他一个拥抱\n给他一个微笑',
  smile_pc: '来来来 来 来来来来来 来来来\n让我来给你个微笑\n来来来 来 来来来来来 来来来\n你也送给我个微笑',
  smile_c1: '不要小看小小的微笑\n维护世界和平很重要\n放开自己 绽放你的微笑和我的微笑\n把正能量推到最高',
  smile_c2: '将你我最真的微笑（就这么小小的微笑）\n挂在脸上像雨后太阳暖暖的照\n（胜过千言万语有魔法般的奇妙）\n如果你感受到 如果你办得到\n就笑一笑',
  friend_v: '一个善意的微笑 一个温暖的问候\n我已能够感受到有你的幸福\n虽然我们来自各方 彼此都不相熟\n但是真诚的心 拉近了你和我',
  friend_c1: '你是我生命中的朋友\n你的祝福驱走心中的寒冷\n你的关怀让生命\n充满希望',
  friend_c2: '你是我生命中的朋友\n你的祝福驱走心中的寒冷\n哦 生命中的朋友\n让我们 勇敢面对未来',
  friend_end: '哦 生命中的朋友\n让我们 勇敢面对未来',
  ehi_v: 'Ehipassiko, come and see you’ll know\nThe teaching of peace, the teaching of love\nThe teaching of the Buddha is for all\nWho wants to be free forever more',
  ehi_c1: 'But don’t just believe, investigate\nDo not simply accept what you hear or you see\nNot even if it uttered by me',
  ehi_c2: 'So don’t just agree, you’ve got to verify\nWhen you know that it’s good and it’s praised by the wise\nThen live up to it, the rest of your life',
  ku_v1: '头痛牙痛胃痛脚痛\n身痛心痛浑身在痛（浑身在痛）\n压力费力无力没力\n生活节奏脱了规律',
  ku_v2: '奔腾身心到处游惑\n不安情绪泛滥成祸\n身苦 心也哭\n到底何时才能了脱？',
  ku_pc: '在古印度佛陀初转法轮\n四谛法门离苦得乐\n你还在那里犹豫什么？\n快来和我转动快乐！',
  ku_c1: '我苦 我乐 我转转念\n简单的心 简化心灵\n洞察生命 真相大明\n苦既是谛 我看懂原因',
  ku_c2: '我苦 我乐 我转转念\n单纯的心 洗涤心灵\n学习正道 迈向光明\n灭苦之谛 yeah 快乐无比',
  ku_b: '四谛真理 感恩有你\n我知苦 我转念 所以我快乐',
  ping_v1: '谁还留恋在路口 等待蜕变的理由\n却又拼命抓着过去回忆 不愿放开手',
  ping_v2: '时间会让你更懂 圆满残缺都是空\n就算错过美好春夏秋冬\n生命中还有能领悟的时候',
  ping_c1: '世界还会有感动 就等你睁开了双眼看见彩虹\n海阔天空退一步就看透 难道不是你要的自由\n哪怕选择对或错 也要勇于接受生命的起落\n平静的让心感受 未知宇宙',
  ping_c2: '世界还会有感动 就等你睁开了双眼看见彩虹\n海阔天空退一步就看透 难道不是你要的自由\n学着对自己承诺 每个明天都要过得很洒脱\n平静的让心感受 未知宇宙\n平静的心会拥有 自由',
  mb_v1: '我知道天空偶尔晴空偶尔雨\n我了解大海偶尔翻腾偶尔平伏\n我明白人生 也是偶尔顺利偶有不平\n只是该 如何去说服自己',
  mb_v2: '生命的转折是有原有因\n生命的历程是 有低沉 有高起\n生命本无常 所以有忧愁有欢喜\n只是要 选择往哪去',
  mb_c: '感恩 他 告诉我 感恩 他 指引我\n让我明白人生的过程是什么\n珍惜当下每一刻 活出生命的彩虹\n人生走一回不留空',
  cx_v1: '这世界很大 你被什么给捆绑\n心若摇晃 心若绝望\n心若被披上一层一层的伪装',
  cx_v2: '在高空翱翔 却丢失了信仰\n你若彷徨 你若迷惘\n你若在尘世间迷失了方向',
  cx_pc: '人生总有些跌跌撞撞\n黑暗中星星才能够发亮\n别让初衷遗失在路上\n随心而动做自己的太阳',
  cx_c1: '不要忘记你最初的模样\n若有梦就要把它唱得最响\n就算沿途风景多漂亮\n初心永远莫忘',
  cx_c2: '不要失去你内心的善良\n付出真心 就能感受快乐的能量\n喔 行你所行 爱你所爱\n没有翅膀 也可以飞翔',
  cx_end: '行你所行 爱你所爱\n没有翅膀 也可以飞翔',
  yf_v: '翻山越岭 只为了\n心中有一份喜悦 分享\n一路感谢有你的 陪伴 Ohh\n即使累了 迷失了\n你总是不离不弃 为我加油\n不知觉的路越坚定 Ohh',
  yf_c: '来自不同地方的我们唱着同样的歌\n用心去体会 佛法多美 最真的快乐\n就让与法同行的我们 大声你唱我和\n学佛的路途 不管多远\n感恩有你 陪我唱着',
  yf_fc: '来自不同地方的我们唱着同样的歌\n用心去体会 佛法多美 最真的快乐\n就让与法同行的我们 大声你唱我和\n学佛的路途 不管多远\n学佛的路途 即使再远\n感恩有你 陪我唱着',
  dao_v1: '风吹过稻田和树林\n以优美的姿态随风起舞\n就这样生命欢喜地延续着\n风吹过来 风无影无踪来去',
  dao_v2: '稻与树也都知道\n什么时候低头说声谢谢\n一阵风吹来清净和清新\n随风弯腰 然后肃立静止',
  dao_c: '生命就是这样 应该感恩所有的因缘\n真心付出 尽我们的责任奉献\n没有任何执着 付出以后欢喜地离去\n清安自在 让我们拥有醒觉的生命',
  dao_o: '我是树 我是风\n所以我从来不曾执着\n我是树 我是风\n所以我从来不曾 执着',
  m1: 'Aham avero homi\nAbyapajjho homi\nAnigha homi\nSukhi - attanam Pariharami',
  m2: 'Mama matapitu Acariya ca\nNatimitta ca Sabrahma - carino ca',
  m3: 'Avera hontu Abyapajjha hontu\nAnigha hontu Sukhi - attanam\nPariharantu',
  m4: 'Sabbe satta Sabbe pana\nSabbe bhutta Sabbe puggala\nSabbe attabhava – pariyapanna\nSabbe itthoyo Sabbe purisa',
  m5: 'Sabbe ariya Sabbe anariya\nSabbe deva Sabbe manussa\nSabbe vinipatika'
};

window.DEFAULT_DECKS = {
  'ukm-2026': [
    { type: 'cover', title: 'UKM与三宝相遇', sub: '热爱佛曲这条路 · 第一站', note: '扫码加入，做你的专属小头像，给我们爱心和掌声' },

    T('微笑 + 生命中的朋友', 'Remix · 全员大合唱', { color: '#ff8a3d' }),
    S('微笑', 'Verse 1', L.smile_v1), S('微笑', 'Verse 2', L.smile_v2), S('微笑', 'Pre-Chorus', L.smile_pc),
    S('微笑', 'Chorus', L.smile_c1), S('微笑', 'Chorus', L.smile_c2), S('微笑', 'Pre-Chorus', L.smile_pc),
    S('生命中的朋友', 'Verse', L.friend_v), S('生命中的朋友', 'Chorus', L.friend_c1), S('生命中的朋友', 'Chorus', L.friend_c2),
    S('生命中的朋友', 'Chorus', L.friend_c1), S('生命中的朋友', 'Chorus', L.friend_c2), S('生命中的朋友', 'Ending', L.friend_end),

    { type: 'talk', title: 'Ehipassiko', sub: '来亲身体验 · 来看', speaker: 'Yikming', body: '中学时被朋友“骗”去皈依的那一天……' },
    T('Ehipassiko', '全员大合唱', { color: '#2bb3a3' }),
    S('Ehipassiko', 'Verse 1', L.ehi_v), S('Ehipassiko', 'Verse 2', L.ehi_v),
    S('Ehipassiko', 'Chorus', L.ehi_c1), S('Ehipassiko', 'Chorus', L.ehi_c2),
    S('Ehipassiko', 'Chorus', L.ehi_c1), S('Ehipassiko', 'Chorus', L.ehi_c2),
    S('Ehipassiko', 'Verse 1', L.ehi_v), S('Ehipassiko', 'Verse 2', L.ehi_v),

    T('聆听', '海杰 独唱', { color: '#6b7cff' }),
    S('聆听', 'Verse 1', '（歌词待补：按右上角 ✎ 编辑这一张）'),

    { type: 'talk', title: '四他', sub: '面对它 · 接受它 · 处理它 · 放下它', speaker: '海杰 + Yikming', body: '转化生活中的苦与乐' },
    T('我苦 我乐 我转转念', '海杰 + Yikming · 词：柔蓉 曲：觉铭、海杰', { color: '#ffb000' }),
    S('我苦我乐我转转念', 'Verse 1', L.ku_v1), S('我苦我乐我转转念', 'Verse 2', L.ku_v2),
    S('我苦我乐我转转念', 'Pre-Chorus', L.ku_pc), S('我苦我乐我转转念', 'Chorus', L.ku_c1),
    S('我苦我乐我转转念', 'Chorus', L.ku_c2), S('我苦我乐我转转念', 'Bridge', L.ku_b),
    S('我苦我乐我转转念', 'Chorus', L.ku_c1), S('我苦我乐我转转念', 'Chorus', L.ku_c2),

    { type: 'talk', title: '呼吸', sub: '在压力里，找回安定与平静', speaker: '海杰', body: '观照一呼一吸' },
    T('平静', '海杰 + Yu En', { color: '#4aa3ff' }),
    S('平静', 'Verse 1', L.ping_v1), S('平静', 'Verse 2', L.ping_v2), S('平静', 'Chorus', L.ping_c1),
    S('平静', 'Verse 2', L.ping_v2), S('平静', 'Chorus', L.ping_c2),

    { type: 'question', id: 'q1', kind: 'text', q: '你第一次接触佛教或“三宝”，是什么契机？有什么印象？' },
    { type: 'question', id: 'q2', kind: 'poll', q: '刚才的歌曲或概念，哪一点最贴近你现在的生活？', options: ['面对它', '接受它', '处理它', '放下它', '呼吸'] },
    { type: 'wall', title: '小组金句墙', sub: '把小组的提问或金句发到屏幕上' },

    T('明白', '全员大合唱', { color: '#8c5cff' }),
    S('明白', 'Verse 1', L.mb_v1), S('明白', 'Verse 2', L.mb_v2), S('明白', 'Chorus', L.mb_c),
    S('明白', 'Verse 2', L.mb_v2), S('明白', 'Chorus', L.mb_c), S('明白', 'Chorus', L.mb_c),
    T('初心', '海杰 + Yu En', { color: '#ff6f61' }),
    S('初心', 'Verse 1', L.cx_v1), S('初心', 'Verse 2', L.cx_v2), S('初心', 'Pre-Chorus', L.cx_pc),
    S('初心', 'Chorus', L.cx_c1), S('初心', 'Chorus', L.cx_c2),
    S('初心', 'Chorus', L.cx_c1), S('初心', 'Chorus', L.cx_c2), S('初心', 'Ending', L.cx_end),

    { type: 'talk', title: '法侣与承担', sub: '理事 to 法侣', speaker: 'Yu En', body: '从服务中的挑战、成长，到与法侣们携手同行' },
    T('与法同行', '全员大合唱', { color: '#00a86b' }),
    S('与法同行', 'Verse', L.yf_v), S('与法同行', 'Chorus', L.yf_c),
    S('与法同行', 'Verse', L.yf_v), S('与法同行', 'Chorus', L.yf_c), S('与法同行', 'Final Chorus', L.yf_fc),

    T('稻、树林和风', '全员大合唱 · 词：张迦美 曲：许振利', { color: '#7aa63b' }),
    S('稻、树林和风', 'Verse 1', L.dao_v1), S('稻、树林和风', 'Verse 2', L.dao_v2),
    S('稻、树林和风', 'Chorus', L.dao_c), S('稻、树林和风', 'Chorus', L.dao_c), S('稻、树林和风', 'Outro', L.dao_o),

    T('The Chant of Metta', '慈心回向 · 全员大合唱', { color: '#e8a33d' }),
    S('Metta', '1', L.m1), S('Metta', '2', L.m2), S('Metta', '3', L.m3),
    S('Metta', '4', L.m4), S('Metta', '5', L.m5), S('Metta', '6', L.m3),

    { type: 'feedback', title: '今晚的小句点', sub: '写下一句心得，留给今晚，也留给以后的自己' },
    { type: 'end', title: '谢谢你来', sub: '我们下一站见' }
  ]
};
