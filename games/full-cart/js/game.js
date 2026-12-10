/* FULL CART《满单！》表现层 v2.0
 * 渲染 / 输入 / UI / 粒子 / 存档 / 动画。只在浏览器执行。
 * 依赖：engine.js（FullCartEngine）、levels.js（LEVELS）、audio.js（FullCartAudio）
 * 逻辑全部在 engine.js，本文件不得改动规则判定。
 */
(function () {
  'use strict';
  if (typeof window === 'undefined' || typeof document === 'undefined') return;

  var E = window.FullCartEngine;
  var LEVELS = window.LEVELS;
  var A = window.FullCartAudio;
  var W = 720, H = 1280;
  var SAVE_KEY = 'fullcart.save.v1';
  var TIER_NAMES = ['', '樱桃', '葡萄', '柠檬', '桃子', '椰子', '西瓜'];
  var TIER_COLORS = [
    null,
    { base: '#d92e4d', light: '#f5687e', dark: '#9e1933', pat: '#fff5f4' },
    { base: '#7652c8', light: '#ae8aee', dark: '#503193', pat: '#f7efff' },
    { base: '#efc52f', light: '#ffe78b', dark: '#bc8d14', pat: '#6c4d08' },
    { base: '#f7977d', light: '#ffe0ac', dark: '#ce5e62', pat: '#fff7e9' },
    { base: '#a57447', light: '#d8b17d', dark: '#603c28', pat: '#f8e7cf' },
    { base: '#279968', light: '#6ed29c', dark: '#146141', pat: '#edfff3' }
  ];

  // ── DOM / 基础工具 ─────────────────────────────────────────────────────
  function $(id) { return document.getElementById(id); }
  function clamp(v, a, b) { return v < a ? a : (v > b ? b : v); }
  function lerp(a, b, t) { return a + (b - a) * t; }
  function easeOutCubic(t) { return 1 - Math.pow(1 - t, 3); }
  function easeInCubic(t) { return t * t * t; }
  function easeOutBack(t) { var c = 1.7; return 1 + (c + 1) * Math.pow(t - 1, 3) + c * Math.pow(t - 1, 2); }
  function rand(a, b) { return a + Math.random() * (b - a); }
  function pick(arr) { return arr[(Math.random() * arr.length) | 0]; }
  function nowMs() { return (window.performance && performance.now) ? performance.now() : Date.now(); }

  var canvas = $('scene');
  var ctx = canvas.getContext('2d');
  var view = { scale: 1, w: 0, h: 0, ox: 0, oy: 0, dpr: 1 };
  var layout = { w: 600, h: 620, ix: 60, iy: 458, frame: 24, dangerY: 100 };

  // ── 存档 ───────────────────────────────────────────────────────────────
  function defaultSave() {
    // v1.1：默认全关解锁，自由跳关；lastLevel 用于 PLAY · 继续
    return { stars: {}, unlocked: LEVELS.length, lastLevel: 1, chapterPage: 0, settings: { sound: true, haptics: true }, seenTutorial: false };
  }
  function loadSave() {
    var s = defaultSave();
    try {
      var raw = window.localStorage.getItem(SAVE_KEY);
      if (!raw) return s;
      var d = JSON.parse(raw);
      if (d && typeof d === 'object') {
        if (d.stars && typeof d.stars === 'object') {
          for (var k in d.stars) {
            var v = d.stars[k] | 0;
            if (v >= 1 && v <= 3) s.stars[k] = v;
          }
        }
        if (typeof d.chapterPage === 'number') s.chapterPage = clamp(d.chapterPage | 0, 0, Math.ceil(LEVELS.length / 10) - 1);
        if (typeof d.lastLevel === 'number') s.lastLevel = clamp(d.lastLevel | 0, 1, LEVELS.length);
        if (typeof d.chapterPage !== 'number') s.chapterPage = Math.floor((s.lastLevel - 1) / 10);
        if (d.settings) {
          if (typeof d.settings.sound === 'boolean') s.settings.sound = d.settings.sound;
          if (typeof d.settings.haptics === 'boolean') s.settings.haptics = d.settings.haptics;
        }
        if (typeof d.seenTutorial === 'boolean') s.seenTutorial = d.seenTutorial;
      }
    } catch (e) { /* 静默降级 */ }
    // v1.1：无论旧存档如何，全部关卡解锁
    s.unlocked = LEVELS.length;
    return s;
  }
  function writeSave() {
    try { window.localStorage.setItem(SAVE_KEY, JSON.stringify(G.save)); } catch (e) { /* 静默降级 */ }
  }

  // ── 全局状态 ───────────────────────────────────────────────────────────
  var G = {
    screen: 'title',
    phase: 'idle',            // idle | playing | victory | loseAnim | over
    levelIndex: 1,
    level: null,
    state: null,
    last: 0,
    elapsed: 0,
    undoStack: [],
    undoLeft: Infinity,       // v1.1：无限撤销
    pointerX: W / 2,
    pointerInsideCrate: false,
    orderEls: [],
    deliveries: [],
    particles: [],
    texts: [],
    squash: {},
    dispenserPulse: 0,
    shake: { x: 0, y: 0, amp: 0, t: 0 },
    dangerPulse: 0,
    whiteFlash: 0,
    redFlash: 0,
    victory: null,
    pendingWin: false,
    lostTimer: 0,
    panelShown: false,
    tutorialBubbles: [],
    idleT: 0,
    idleFruits: [],
    lastDropAt: 0,
    save: loadSave(),
    qa: false,
    winInfo: null,
    selectedX: W / 2,
    tutorialShown: false,
    atlasOpen: false,
    atlasReturnFocus: null
  };
  window.__fullcart = G;

  // ── 尺寸 / 布局 ────────────────────────────────────────────────────────
  function resize() {
    var pf = $('playfield');
    var rect = pf.getBoundingClientRect();
    var vw = Math.max(1, rect.width), vh = Math.max(1, rect.height);
    var dpr = Math.min(window.devicePixelRatio || 1, 2.5);
    view.dpr = dpr;
    view.w = vw; view.h = vh;
    var scale = Math.min(vw / W, vh / H);
    view.scale = scale;
    view.ox = (vw - W * scale) / 2;
    view.oy = (vh - H * scale) / 2;
    canvas.width = Math.round(vw * dpr);
    canvas.height = Math.round(vh * dpr);
    canvas.style.width = vw + 'px';
    canvas.style.height = vh + 'px';
    document.documentElement.style.setProperty('--u', scale + 'px');
    layoutOverlays();
    resizeOrderCanvases();
    buildAtlas();
  }

  // 把 DOM 覆盖层（订单区 / 教学气泡）对齐到逻辑坐标
  function layoutOverlays() {
    var s = view.scale, ox = view.ox, oy = view.oy;
    var orders = $('orders');
    if (orders) { orders.style.top = (oy + 144 * s) + 'px'; orders.style.left = ox + 'px'; orders.style.width = (W * s) + 'px'; }
    var atlasButton = $('btn-atlas');
    if (atlasButton) atlasButton.style.top = (oy + 76 * s) + 'px';
    var t1 = $('tut-1');
    if (t1) {
      t1.style.left = (ox + 26 * s) + 'px';
      t1.style.top = (oy + 448 * s) + 'px';
      t1.style.width = (352 * s) + 'px';
    }
    var t2 = $('tut-2');
    if (t2) {
      t2.style.left = (ox + (720 - 24 - 352) * s) + 'px';
      t2.style.top = (oy + 636 * s) + 'px';
      t2.style.width = (352 * s) + 'px';
    }
  }

  function computeLayout(level) {
    var w = level.crate.w, h = level.crate.h;
    layout = {
      w: w, h: h,
      ix: Math.round((W - w) / 2),
      iy: 458,
      frame: 26,
      dangerY: (level.crate.dangerY == null ? E.DANGER_Y : level.crate.dangerY)
    };
  }

  function logicalFromEvent(e) {
    var rect = $('playfield').getBoundingClientRect();
    return {
      x: (e.clientX - rect.left - view.ox) / view.scale,
      y: (e.clientY - rect.top - view.oy) / view.scale
    };
  }
  function logicalToCss(p) {
    return { x: p.x * view.scale + view.ox, y: p.y * view.scale + view.oy };
  }

  // ── 显示 / 隐藏 ────────────────────────────────────────────────────────
  function setHidden(el, hidden) {
    if (!el) return;
    el.classList.toggle('hidden', !!hidden);
  }
  function showScreenUI(name) {
    G.screen = name;
    var inGame = (name === 'game' || name === 'win' || name === 'lose' || name === 'allclear');
    setHidden($('screen-title'), name !== 'title');
    setHidden($('screen-levels'), name !== 'levels');
    setHidden($('panel-win'), name !== 'win');
    setHidden($('panel-lose'), name !== 'lose');
    setHidden($('panel-allclear'), name !== 'allclear');
    setHidden($('hud'), !(name === 'game'));
    setHidden($('bottombar'), !(name === 'game'));
    if (name === 'levels') buildLevelGrid();
  }

  // ── 关卡生命周期 ───────────────────────────────────────────────────────
  function levelById(id) {
    for (var i = 0; i < LEVELS.length; i++) if (LEVELS[i].id === id) return LEVELS[i];
    return LEVELS[0];
  }

  function startLevel(id, opts) {
    opts = opts || {};
    id = clamp(id || 1, 1, LEVELS.length);
    var lv = levelById(id);
    G.levelIndex = id;
    G.level = lv;
    G.state = E.create(lv);
    G.phase = 'playing';
    G.undoStack = [];
    G.undoLeft = Infinity;    // v1.1：无限撤销
    // v1.1：记住当前关，PLAY · 继续 用它
    G.save.lastLevel = id;
    G.save.chapterPage = Math.floor((id - 1) / 10);
    writeSave();
    G.deliveries = [];
    G.particles = [];
    G.texts = [];
    G.squash = {};
    G.dispenserPulse = 0;
    G.shake.amp = 0;
    G.whiteFlash = 0;
    G.redFlash = 0;
    G.victory = null;
    G.pendingWin = false;
    G.lostTimer = 0;
    G.panelShown = false;
    G.winInfo = null;
    computeLayout(lv);
    buildOrdersDOM();
    showScreenUI('game');
    updateHud();
    resetTutorial();
    dismissPanel();
    G.last = nowMs();
  }

  function retryLevel() {
    if (!G.level) return;
    startLevel(G.levelIndex);
  }

  function nextLevel() {
    if (G.levelIndex >= LEVELS.length) { showAllClear(); return; }
    startLevel(G.levelIndex + 1);
  }

  // ── 订单 DOM ───────────────────────────────────────────────────────────
  function buildOrdersDOM() {
    var wrap = $('orders');
    wrap.innerHTML = '';
    G.orderEls = [];
    var orders = G.state.orders;
    for (var i = 0; i < orders.length; i++) {
      (function (idx) {
        var o = orders[idx];
        var card = document.createElement('div');
        card.className = 'order-card';
        card.setAttribute('data-order', idx);
        var glow = document.createElement('div'); glow.className = 'oc-glow';
        var title = document.createElement('div'); title.className = 'oc-title'; title.textContent = 'ORDER ' + (idx + 1);
        var icons = document.createElement('div'); icons.className = 'oc-icons';
        var c = document.createElement('canvas');
        c.className = 'oc-fruit';
        c.setAttribute('aria-label', TIER_NAMES[o.tier] + '（与场内实物等大）');
        var x = document.createElement('span'); x.className = 'oc-x'; x.textContent = '需要 ×' + o.n;
        icons.appendChild(c);
        var prog = document.createElement('div'); prog.className = 'oc-progress';
        var b = document.createElement('b'); b.textContent = '0';
        var sep = document.createElement('span'); sep.textContent = '/' + o.n;
        prog.appendChild(document.createTextNode('已交 ')); prog.appendChild(b); prog.appendChild(sep);
        var stamp = document.createElement('div'); stamp.className = 'oc-stamp'; stamp.textContent = '已装箱';
        card.appendChild(glow); card.appendChild(title); card.appendChild(icons); card.appendChild(x); card.appendChild(prog); card.appendChild(stamp);
        wrap.appendChild(card);
        G.orderEls.push({ card: card, prog: b, done: false, icons: icons, stamp: stamp, delivered: 0, need: o.n, canvas: c, tier: o.tier });
      })(i);
    }
    resizeOrderCanvases();
    syncOrderCards(true);
  }

  function syncOrderCards(silent) {
    if (!G.state) return;
    for (var i = 0; i < G.orderEls.length; i++) {
      var el = G.orderEls[i], o = G.state.orders[i];
      if (!el || !o) continue;
      el.delivered = o.delivered;
      el.prog.textContent = String(o.delivered);
      el.prog.classList.toggle('full', o.delivered >= o.n);
      if (o.done && !el.done) {
        el.done = true;
        el.card.classList.add('done');
      } else if (!o.done && el.done) {
        el.done = false;
        el.card.classList.remove('done');
      }
    }
  }

  function orderLogicalCenter(idx) {
    var el = G.orderEls[idx] && G.orderEls[idx].canvas;
    if (!el) return { x: W / 2, y: 220 };
    var pf = $('playfield').getBoundingClientRect();
    var r = el.getBoundingClientRect();
    return {
      x: (r.left + r.width / 2 - pf.left - view.ox) / view.scale,
      y: (r.top + r.height / 2 - pf.top - view.oy) / view.scale
    };
  }

  // ── HUD ────────────────────────────────────────────────────────────────
  function updateHud() {
    var st = G.state;
    if (!st || !G.level) return;
    $('hud-level-num').textContent = 'LEVEL ' + G.levelIndex;
    $('hud-level-name').textContent = G.level.name;
    $('drops-text').textContent = '投放 ' + st.dropsLeft + '/' + st.dropsTotal;
    $('drops-pill').classList.toggle('low', st.status === 'playing' && st.dropsLeft <= 3);
    $('undo-count').textContent = '∞';    // v1.1：无限撤销
    var canUndo = G.undoStack.length > 0 && G.phase === 'playing';
    $('btn-undo').classList.toggle('disabled', !canUndo);
    $('btn-current-level').textContent = G.levelIndex + ' / ' + LEVELS.length + ' · 选关';
    $('btn-prev-level').disabled = G.levelIndex <= 1;
    $('btn-next-level').disabled = G.levelIndex >= LEVELS.length;
  }

  function flashPlusHint() {
    var el = $('drops-hint');
    if (!el) return;
    el.classList.remove('hidden');
    el.classList.remove('show');
    void el.offsetWidth;
    el.classList.add('show');
    setTimeout(function () { el.classList.remove('show'); el.classList.add('hidden'); }, 950);
  }

  // ── 音效开关 ───────────────────────────────────────────────────────────
  function applySettings() {
    var on = G.save.settings.sound !== false;
    A.setMuted(!on);
    A.setHaptics(G.save.settings.haptics !== false);
    $('btn-sound').textContent = on ? '♪' : '✕';
    $('btn-sound').classList.toggle('off', !on);
    $('btn-sound-title').textContent = '音效：' + (on ? '开' : '关');
    $('btn-sound-title').classList.toggle('off', false);
  }
  function toggleSound() {
    G.save.settings.sound = !(G.save.settings.sound !== false);
    writeSave();
    applySettings();
    A.init();
    if (G.save.settings.sound) A.ui();
  }

  // ── 输入 ───────────────────────────────────────────────────────────────
  function canPlay() {
    return !G.atlasOpen && G.screen === 'game' && G.phase === 'playing' && G.state && G.state.status === 'playing';
  }

  function doDrop(x) {
    if (!canPlay()) return false;
    var st = G.state;
    if (st.dropsLeft <= 0) { A.error(); return false; }
    var snap = E.snapshot(st);
    if (G.undoStack.length >= 64) G.undoStack.shift();   // v1.1：撤销栈上限 64
    G.undoStack.push(snap);
    var ok = E.drop(st, x);
    if (!ok) { G.undoStack.pop(); A.error(); return false; }
    G.lastDropAt = nowMs();
    G.dispenserPulse = 1;
    spawnDust(x, layout.iy + 6, 6, '#e8d3ab');
    updateHud();
    // 第一次操作后自动收起第一枚教学气泡
    var tut1 = $('tut-1');
    if (tut1 && !tut1.classList.contains('hidden')) dismissTutorialBubble(tut1);
    return true;
  }

  function undo() {
    if (!G.state) return;
    if (G.screen === 'lose' && G.state.status === 'lost') {
      // 允许在失败面板里无限撤销（只要栈非空）
    } else if (!canPlay()) return;
    if (!G.undoStack.length) { A.error(); return; }
    var snap = G.undoStack.pop();
    E.restore(G.state, snap);
    // v1.1：无限撤销，不扣次数
    G.phase = 'playing';
    G.panelShown = false;   // 修复：撤销后必须复位，否则再次失败时 updateLose() 永远不会弹失败面板
    G.pendingWin = false;
    G.lostTimer = 0;
    G.deliveries = [];
    G.particles.length = 0;
    G.texts.length = 0;
    G.whiteFlash = 0;
    G.redFlash = 0;
    G.victory = null;
    G.shake.amp = 0;
    A.undo();
    syncOrderCards(true);
    updateHud();
    dismissPanel();
    showScreenUI('game');
  }

  function dismissPanel() {
    setHidden($('panel-win'), true);
    setHidden($('panel-lose'), true);
    setHidden($('panel-allclear'), true);
  }

  function onPointerDown(e) {
    A.init();
    var t = e.target;
    if (t && t.closest && t.closest('button, .tut-bubble, .screen, .panel, .order-card')) return;
    if (G.screen !== 'game') return;
    if (G.phase === 'victory') { skipVictory(); return; }
    if (G.phase !== 'playing') return;
    var p = logicalFromEvent(e);
    G.pointerX = p.x;
    var inCrateX = p.x >= layout.ix - 6 && p.x <= layout.ix + layout.w + 6;
    var inCrateY = p.y >= layout.iy - 70 && p.y <= layout.iy + layout.h + 40;
    if (!inCrateX || !inCrateY) return;
    e.preventDefault();
    G.selectedX = clamp(p.x - layout.ix, 0, layout.w);
    doDrop(p.x - layout.ix);
  }

  function onPointerMove(e) {
    if (G.screen !== 'game') return;
    var p = logicalFromEvent(e);
    G.pointerX = p.x;
    G.pointerInsideCrate = (p.x >= layout.ix - 10 && p.x <= layout.ix + layout.w + 10 &&
      p.y >= layout.iy - 90 && p.y <= layout.iy + layout.h + 30);
  }

  // ── 粒子 / 文本 ────────────────────────────────────────────────────────
  function addParticle(p) {
    if (G.particles.length > 300) G.particles.shift();
    G.particles.push(p);
  }
  function addText(t) {
    if (G.texts.length > 24) G.texts.shift();
    t.life = 0;
    G.texts.push(t);
  }
  function spawnJuice(x, y, tier, n, power) {
    var col = TIER_COLORS[tier] || TIER_COLORS[1];
    for (var i = 0; i < n; i++) {
      var a = rand(-Math.PI, Math.PI);
      var sp = rand(60, 260) * (power || 1);
      addParticle({
        kind: 'juice', x: x, y: y,
        vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - rand(40, 160),
        r: rand(3, 8), life: 0, dur: rand(0.35, 0.7),
        color: Math.random() < 0.35 ? col.light : col.base, grav: 900
      });
    }
  }
  function spawnDust(x, y, n, color) {
    for (var i = 0; i < n; i++) {
      addParticle({
        kind: 'dust', x: x + rand(-20, 20), y: y,
        vx: rand(-70, 70), vy: rand(-90, -20),
        r: rand(4, 10), life: 0, dur: rand(0.3, 0.6),
        color: color || '#e2cda6', grav: -40
      });
    }
  }
  function spawnConfetti(x, y, n) {
    var cols = ['#ff4d6d', '#ffd93d', '#4ecb71', '#a06bff', '#ff9f68', '#5ec8f0'];
    for (var i = 0; i < n; i++) {
      addParticle({
        kind: 'confetti', x: x + rand(-30, 30), y: y + rand(-20, 20),
        vx: rand(-260, 260), vy: rand(-420, -80),
        rot: rand(0, 6.28), vr: rand(-9, 9), w: rand(7, 14), h: rand(10, 20),
        life: 0, dur: rand(0.7, 1.3), color: pick(cols), grav: 1100
      });
    }
  }
  function spawnRing(x, y, color, r1, width) {
    addParticle({ kind: 'ring', x: x, y: y, r0: 8, r1: r1 || 70, width: width || 4, life: 0, dur: 0.34, color: color || 'rgba(255,255,255,0.85)' });
  }
  function spawnSpark(x, y, n, color) {
    for (var i = 0; i < n; i++) {
      var a = rand(-Math.PI, Math.PI), sp = rand(80, 300);
      addParticle({
        kind: 'spark', x: x, y: y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp,
        r: rand(2, 5), life: 0, dur: rand(0.25, 0.5), color: color || '#fff6c8', grav: 200
      });
    }
  }
  function addShake(amp) {
    G.shake.amp = Math.max(G.shake.amp, amp);
    G.shake.t = 0;
  }
  function squashFruitNear(x, y, power) {
    if (!G.state) return;
    var best = null, bd = 60 * 60;
    for (var i = 0; i < G.state.fruits.length; i++) {
      var f = G.state.fruits[i];
      var dx = (layout.ix + f.x) - x, dy = (layout.iy + f.y) - (y - 10);
      var d = dx * dx + dy * dy;
      if (d < bd) { bd = d; best = f; }
    }
    if (best) G.squash[best.id] = { t: 0, power: clamp((power || 400) / 900, 0.25, 1) };
  }

  // ── 引擎事件消费 ───────────────────────────────────────────────────────
  function consumeEvents() {
    var st = G.state;
    if (!st || !st.events.length) return;
    var evs = st.events.splice(0, st.events.length);
    for (var i = 0; i < evs.length; i++) handleEvent(evs[i]);
    updateHud();
  }

  function handleEvent(ev) {
    var st = G.state;
    switch (ev.type) {
      case 'drop':
        A.drop();
        break;
      case 'land': {
        var lx = layout.ix + ev.x, ly = layout.iy + ev.y;
        squashFruitNear(lx, ly, ev.power);
        var pw = clamp((ev.power || 400) / 900, 0.3, 1.2);
        spawnDust(lx, ly - 4, 3, '#e8d6b0');
        spawnJuice(lx, ly - 6, ev.tier, 2 + Math.round(pw * 2), 0.6);
        A.land(ev.power);
        addShake(2 * pw);
        break;
      }
      case 'merge': {
        var mx = layout.ix + ev.x, my = layout.iy + ev.y;
        var nt = Math.min(6, ev.tier + 1);
        var col = TIER_COLORS[nt] || TIER_COLORS[1];
        G.whiteFlash = Math.max(G.whiteFlash, 0.22);
        spawnRing(mx, my, 'rgba(255,255,255,0.92)', 46 + 16 * ev.chain, 4);
        spawnRing(mx, my, col.light, 70 + 22 * ev.chain, 3);
        spawnSpark(mx, my, 6 + 2 * Math.min(ev.chain, 4), '#fffbe6');
        spawnJuice(mx, my, Math.min(6, ev.tier + 1), 6 + 2 * Math.min(ev.chain, 3), 1.1);
        addShake(3 + Math.min(8, ev.chain * 1.5));
        A.merge(ev.chain, nt);
        if (ev.score) {
          addText({ text: ev.tier < 6 ? TIER_NAMES[nt] + '合成！' : '西瓜满单！', x: mx, y: my - 34, vy: -46, size: 26, color: '#fff6c8', outline: '#8a5520', dur: 0.75 });
        }
        // 第一次合并后收起第二枚教学气泡
        var tut2 = $('tut-2');
        if (tut2 && !tut2.classList.contains('hidden')) dismissTutorialBubble(tut2);
        break;
      }
      case 'chain': {
        var cxx = layout.ix + ev.x, cyy = layout.iy + ev.y;
        addText({
          text: 'CHAIN x' + ev.n, x: cxx, y: cyy - 84, vy: -26, size: 40 + Math.min(16, ev.n * 3),
          color: '#ffe066', outline: '#a33a12', dur: 1.0, pop: true
        });
        G.whiteFlash = Math.max(G.whiteFlash, 0.16);
        spawnSpark(cxx, cyy, 10 + ev.n * 3, '#ffd93d');
        A.chain(ev.n);
        addShake(5 + Math.min(10, ev.n * 2));
        break;
      }
      case 'deliver': {
        var tgt = orderLogicalCenter(ev.orderIndex);
        var fromX = layout.ix + ev.x, fromY = layout.iy + ev.y;
        G.deliveries.push({
          x0: fromX, y0: fromY,
          x1: tgt.x, y1: tgt.y,
          cx: (fromX + tgt.x) / 2, cy: Math.min(fromY, tgt.y) - 190,
          tier: ev.tier, orderIndex: ev.orderIndex, done: ev.done,
          delivered: ev.delivered, need: ev.need,
          t: 0, delay: 0.08, dur: 0.26, arrived: false
        });
        var el = G.orderEls[ev.orderIndex];
        if (el) {
          el.card.classList.add('incoming');
          el.card.classList.add('flash');
        }
        A.deliver(ev.delivered / Math.max(1, ev.need));
        spawnSpark(fromX, fromY, 4, '#fff2b0');
        break;
      }
      case 'burst': {
        var bx = layout.ix + ev.x, by = layout.iy + ev.y;
        spawnConfetti(bx, by, 26);
        spawnRing(bx, by, 'rgba(255,255,255,0.95)', 130, 6);
        A.merge(6, 6);
        A.win();
        addShake(12);
        addText({ text: '+300', x: bx, y: by - 40, vy: -70, size: 34, color: '#ffe066', outline: '#8a3d10', dur: 1.0 });
        break;
      }
      case 'orderDone': {
        // 奖励视觉效果在飞行到达时播放；这里提前让投放数字弹一下
        flashPlusHint();
        break;
      }
      case 'win': {
        G.pendingWin = true;
        break;
      }
      case 'lose': {
        enterLose(ev.reason);
        break;
      }
    }
  }

  // ── 投放飞行动画 ───────────────────────────────────────────────────────
  function updateDeliveries(dt) {
    var sec = dt / 1000;
    for (var i = G.deliveries.length - 1; i >= 0; i--) {
      var d = G.deliveries[i];
      d.t += sec;
      if (d.t >= d.delay + d.dur) {
        onDeliveryArrive(d);
        G.deliveries.splice(i, 1);
      }
    }
  }
  function deliveryPoint(d) {
    var t = clamp((d.t - d.delay) / d.dur, 0, 1);
    var et = easeInCubic(t * 0.55 + t * 0.45) * 0.5 + t * 0.5;
    // 二次贝塞尔
    var u = 1 - et;
    return {
      x: u * u * d.x0 + 2 * u * et * d.cx + et * et * d.x1,
      y: u * u * d.y0 + 2 * u * et * d.cy + et * et * d.y1,
      t: t
    };
  }
  function onDeliveryArrive(d) {
    var el = G.orderEls[d.orderIndex];
    var tgt = orderLogicalCenter(d.orderIndex);
    spawnSpark(tgt.x, tgt.y, 8, '#ffe9a8');
    spawnRing(tgt.x, tgt.y, 'rgba(255,240,180,0.9)', 52, 3);
    if (el) {
      el.card.classList.remove('incoming');
      el.card.classList.remove('flash');
      el.card.classList.remove('bump');
      void el.card.offsetWidth;
      el.card.classList.add('bump');
      el.prog.textContent = String(d.delivered);
      el.prog.classList.toggle('full', d.delivered >= d.need);
    }
    A.deliver(1);
    if (d.done) {
      if (el) {
        el.done = true;
        el.card.classList.add('done');
      }
      A.orderDone();
      A.reward();
      flashPlusHint();
      addText({ text: '+1 投放', x: tgt.x, y: tgt.y - 52, vy: -60, size: 30, color: '#4ecb71', outline: '#1d5c33', dur: 1.1, pop: true });
      spawnConfetti(tgt.x, tgt.y, 14);
      addShake(4);
    }
    updateHud();
  }

  // ── 胜利 / 失败流程 ────────────────────────────────────────────────────
  function starsFor(state) {
    var three = (state.par && state.par.three) || 3;
    var two = (state.par && state.par.two) || 1;
    if (state.dropsLeft >= three) return 3;
    if (state.dropsLeft >= two) return 2;
    return 1;
  }

  function startVictory() {
    if (!G.state || G.state.status !== 'won') return;
    G.phase = 'victory';
    hideTutorials();
    var items = [];
    for (var i = 0; i < G.state.fruits.length; i++) {
      var f = G.state.fruits[i];
      items.push({
        tier: f.tier, sx: layout.ix + f.x, sy: layout.iy + f.y,
        delay: 0.06 + i * 0.055, t: 0, done: false
      });
    }
    G.victory = { t: 0, items: items, pops: 0, gift: { x: W / 2, y: 930 }, doneAll: false };
    A.win();
    spawnConfetti(W / 2, 780, 30);
  }

  function updateVictory(dt) {
    var sec = dt / 1000;
    var v = G.victory;
    if (!v) { showWinPanel(); return; }
    v.t += sec;
    for (var i = 0; i < v.items.length; i++) {
      var it = v.items[i];
      var tt = v.t - it.delay;
      if (tt < 0) continue;
      it.t = clamp(tt / 0.42, 0, 1);
      if (it.t >= 1 && !it.done) {
        it.done = true;
        v.pops++;
        A.pop(v.pops);
        spawnSpark(v.gift.x + rand(-36, 36), v.gift.y - 18, 5, '#ffe9a8');
        spawnConfetti(v.gift.x, v.gift.y - 30, 5);
        flashPlusHint();
      }
    }
    if (v.t > 0.9 + v.items.length * 0.055 + 0.45) showWinPanel();
  }

  function skipVictory() {
    if (!G.victory) { showWinPanel(); return; }
    G.victory.skipped = true;
    showWinPanel();
  }

  function enterLose(reason) {
    if (G.phase === 'loseAnim' || G.phase === 'over') return;
    G.phase = 'loseAnim';
    G.lostTimer = 0;
    G.loseReason = reason;
    G.redFlash = 0.5;
    addShake(14);
    A.lose();
    spawnConfetti(W / 2, 700, 0);
  }

  function updateLose(dt) {
    G.lostTimer += dt;
    if (G.lostTimer >= 450 && !G.panelShown) showLosePanel();
  }

  function fillStars(container, stars, animate) {
    container.innerHTML = '';
    for (var i = 0; i < 3; i++) {
      var s = document.createElement('span');
      s.className = 'star' + (i < stars ? ' on' : '');
      s.textContent = '★';
      if (animate) s.style.animationDelay = (0.08 + i * 0.12) + 's';
      container.appendChild(s);
    }
  }

  function showWinPanel() {
    if (!G.state) return;
    G.phase = 'over';
    G.panelShown = true;
    hideTutorials();
    var state = G.state;
    var stars = starsFor(state);
    G.winInfo = {
      stars: stars, dropsLeft: state.dropsLeft, dropsTotal: state.dropsTotal,
      chainMax: state.chainMax, score: state.score, levelId: G.levelIndex
    };
    // 存档
    var id = G.levelIndex;
    G.save.stars[id] = Math.max(G.save.stars[id] || 0, stars);
    G.save.unlocked = LEVELS.length;   // v1.1：始终全解锁
    G.save.lastLevel = id;
    writeSave();
    if (id === LEVELS.length) { showAllClear(); return; }
    setHidden($('panel-win'), false);
    showScreenUI('win');
    fillStars($('win-stars'), stars, true);
    $('win-drops').textContent = String(state.dropsLeft);
    $('win-chain').textContent = 'x' + state.chainMax;
    $('win-score').textContent = String(state.score);
    var msg = stars === 3 ? 'PERFECT' : (stars === 2 ? 'GREAT' : 'CLEAR');
    $('win-msg').textContent = msg;
    A.win();
    spawnConfetti(W / 2, 420, 26);
    updateHud();
  }

  function showLosePanel() {
    if (!G.state) return;
    G.phase = 'over';
    G.panelShown = true;
    hideTutorials();
    showScreenUI('lose');
    setHidden($('panel-lose'), false);
    var st = G.state;
    var overflow = st.reason === 'overflow';
    $('lose-title').textContent = overflow ? '箱子满了!' : '投放用完了!';
    var doneCount = 0;
    for (var i = 0; i < st.orders.length; i++) if (st.orders[i].done) doneCount++;
    var remain = st.orders.length - doneCount;
    $('lose-desc').textContent = overflow
      ? '水果顶出危险线超过 0.7 秒。还有 ' + remain + ' 张订单没交完 —— 把大水果丢在中间最容易堆太高。'
      : '投放次数用完了，还有 ' + remain + ' 张订单没交完 —— 合成出来的水果才会被订单收走。';
    // 材料缺口
    var gaps = E.materialGap(st);
    var box = $('lose-gaps');
    box.innerHTML = '';
    for (var g = 0; g < gaps.length; g++) {
      var gap = gaps[g];
      var row = document.createElement('div');
      row.className = 'gap-row';
      var c = document.createElement('canvas'); c.width = 100; c.height = 100;
      drawFruitIcon(c, gap.tier);
      var txt = document.createElement('div'); txt.className = 'gap-text';
      txt.innerHTML = '订单 ' + (gap.orderIndex + 1) + '：' + TIER_NAMES[gap.tier] + ' ×' + gap.need +
        '<small>已交 ' + gap.delivered + ' / ' + gap.need + ' · 还缺 ' + gap.missing + ' 个 Lv' + gap.tier +
        '（' + TIER_NAMES[gap.tier] + '）合成水果</small>';
      row.appendChild(c); row.appendChild(txt);
      box.appendChild(row);
    }
    var canUndo = G.undoStack.length > 0;   // v1.1：无限撤销
    $('btn-lose-undo').textContent = '撤销 ∞';
    $('btn-lose-undo').classList.toggle('disabled', !canUndo);
    updateHud();
  }

  function showAllClear() {
    G.phase = 'over';
    G.panelShown = true;
    showScreenUI('allclear');
    setHidden($('panel-allclear'), false);
    var box = $('allclear-stars');
    box.innerHTML = '';
    var total = 0;
    for (var page = 0; page < Math.ceil(LEVELS.length / 10); page++) {
      var subtotal = 0, cleared = 0, count = Math.min(10, LEVELS.length - page * 10);
      for (var i = page * 10 + 1; i <= page * 10 + count; i++) {
        var stars = G.save.stars[i] || 0; subtotal += stars; if (stars) cleared++;
      }
      total += subtotal;
      var row = document.createElement('div'); row.className = 'all-row';
      var nm = document.createElement('span'); nm.textContent = chapterTitle(page);
      var st = document.createElement('span'); st.className = 's';
      st.textContent = cleared + '/' + count + '关 · ' + subtotal + '/' + (count * 3) + ' ★';
      row.appendChild(nm); row.appendChild(st); box.appendChild(row);
    }
    var sum = document.createElement('div');
    sum.className = 'all-row';
    sum.innerHTML = '<span>合计</span><span class="s">' + total + ' / ' + (LEVELS.length * 3) + ' ★</span>';
    box.appendChild(sum);
    A.win();
    spawnConfetti(W / 2, 500, 40);
  }

  // ── 教学气泡 ───────────────────────────────────────────────────────────
  function resetTutorial() {
    var wrap = $('tutorials');
    wrap.classList.add('hidden');
    $('tut-1').classList.remove('hidden');
    $('tut-2').classList.remove('hidden');
    if (G.save.seenTutorial || G.levelIndex !== 1 || G.tutorialShown || G.qa) return;
    G.tutorialShown = true;
    wrap.classList.remove('hidden');
  }
  function dismissTutorialBubble(el) {
    if (!el) return;
    el.classList.add('hidden');
    var remaining = 0;
    if (!$('tut-1').classList.contains('hidden')) remaining++;
    if (!$('tut-2').classList.contains('hidden')) remaining++;
    if (remaining === 0) {
      $('tutorials').classList.add('hidden');
      G.save.seenTutorial = true;
      writeSave();
    }
  }
  function hideTutorials() {
    $('tutorials').classList.add('hidden');
    $('tut-1').classList.add('hidden');
    $('tut-2').classList.add('hidden');
  }

  // ── 主循环 ─────────────────────────────────────────────────────────────
  function update(dt) {
    G.elapsed += dt;
    if (G.atlasOpen) return;
    if (G.screen === 'title' || G.screen === 'levels') {
      updateIdle(dt);
      return;
    }
    updateGame(dt);
  }

  function updateIdle(dt) {
    G.idleT += dt / 1000;
    if (!G.idleFruits.length) {
      for (var i = 0; i < 8; i++) {
        G.idleFruits.push({
          tier: 1 + (i % 6), x: 60 + i * 82 + rand(-18, 18), y: rand(1064, 1176),
          vy: rand(-5, -2), ph: rand(0, 6.28), r: E.RADII[1 + (i % 6)] * rand(0.62, 0.92)
        });
      }
    }
    for (var k = 0; k < G.idleFruits.length; k++) {
      var f = G.idleFruits[k];
      f.y += f.vy * dt / 1000;
      if (f.y < 1040) { f.y = rand(1140, 1200); }
    }
  }

  function updateGame(dt) {
    var st = G.state;
    if (!st) return;
    if (st.status === 'playing' && G.phase === 'playing') {
      E.run(st, dt);
      consumeEvents();
    }
    // 事件（引擎可能在一帧内多次状态变化）
    consumeEvents();
    // 视觉计时器
    var sec = dt / 1000;
    G.dispenserPulse = Math.max(0, G.dispenserPulse - sec * 7);
    G.whiteFlash = Math.max(0, G.whiteFlash - sec * 3.2);
    G.redFlash = Math.max(0, G.redFlash - sec * 1.4);
    if (G.shake.amp > 0) {
      G.shake.t += dt;
      if (G.shake.t > 260) G.shake.amp = 0;
      var k = G.shake.amp * (1 - G.shake.t / 260);
      G.shake.x = rand(-k, k);
      G.shake.y = rand(-k, k);
    } else { G.shake.x = 0; G.shake.y = 0; }
    // 压扁动画
    for (var id in G.squash) {
      if (!Object.prototype.hasOwnProperty.call(G.squash, id)) continue;
      G.squash[id].t += sec;
      if (G.squash[id].t > 0.36) delete G.squash[id];
    }
    // 粒子
    for (var i = G.particles.length - 1; i >= 0; i--) {
      var p = G.particles[i];
      p.life += sec;
      if (p.life >= p.dur) { G.particles.splice(i, 1); continue; }
      if (p.kind === 'ring') continue;
      p.vy += (p.grav || 0) * sec;
      p.x += p.vx * sec;
      p.y += p.vy * sec;
      if (p.rot != null) p.rot += p.vr * sec;
      if (p.kind === 'confetti') { p.vx *= 0.985; p.vy *= 0.99; }
    }
    // 飘字
    for (var j = G.texts.length - 1; j >= 0; j--) {
      var t = G.texts[j];
      t.life += sec;
      t.y += (t.vy || -40) * sec;
      if (t.life >= (t.dur || 0.9)) G.texts.splice(j, 1);
    }
    updateDeliveries(dt);
    if (G.phase === 'victory') updateVictory(dt);
    else if (G.phase === 'loseAnim') updateLose(dt);
    if (G.pendingWin && G.phase === 'playing' && G.deliveries.length === 0 && st.status === 'won') {
      G.pendingWin = false;
      startVictory();
    }
    // 危险线脉冲
    if (st) {
      var danger = st.status === 'playing' && (st.dangerTimer > 0 || anyAboveLine(st));
      G.dangerPulse = clamp(G.dangerPulse + (danger ? sec * 3 : -sec * 2), 0, 1);
    }
  }

  function anyAboveLine(st) {
    for (var i = 0; i < st.fruits.length; i++) {
      var f = st.fruits[i];
      var sp = f.vx * f.vx + f.vy * f.vy;
      if (f.y - E.RADII[f.tier] < st.dangerY && sp < 3600) return true;
    }
    return false;
  }

  // ── 渲染：公共绘制 ─────────────────────────────────────────────────────
  function beginFrame() {
    var dpr = view.dpr;
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    // 整屏奶油底（含手机上下留白），不再出现画布接缝
    var vw = view.w, vh = view.h;
    var g = ctx.createLinearGradient(0, 0, 0, vh);
    g.addColorStop(0, '#fdf6e6');
    g.addColorStop(0.55, '#f9ecd2');
    g.addColorStop(1, '#f2ddb6');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, vw, vh);
    // 背景细点纹理（整屏）
    ctx.save();
    ctx.globalAlpha = 0.025;
    ctx.fillStyle = '#b98a54';
    var seed = 777;
    for (var i = 0; i < 120; i++) {
      seed = (seed * 1103515245 + 12345) & 0x7fffffff;
      var x = (seed % Math.max(1, vw));
      seed = (seed * 1103515245 + 12345) & 0x7fffffff;
      var y = (seed % Math.max(1, vh));
      ctx.beginPath(); ctx.arc(x, y, 2.2, 0, 6.283); ctx.fill();
    }
    ctx.restore();
    // 进入逻辑坐标
    ctx.translate(view.ox, view.oy);
    ctx.scale(view.scale, view.scale);
  }

  function drawBackground() {
    // 柔光
    var rg = ctx.createRadialGradient(W / 2, 640, 60, W / 2, 640, 640);
    rg.addColorStop(0, 'rgba(255, 250, 232, 0.8)');
    rg.addColorStop(1, 'rgba(255, 250, 232, 0)');
    ctx.fillStyle = rg;
    ctx.fillRect(0, 0, W, H);
    // 顶部挂绳装饰
    ctx.save();
    ctx.strokeStyle = 'rgba(150, 108, 62, 0.35)';
    ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(90, -10); ctx.lineTo(80, 98); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(W - 72, -10); ctx.lineTo(W - 60, 86); ctx.stroke();
    drawTag(80, 118, -0.12);
    drawTag(W - 60, 104, 0.1);
    ctx.restore();
    // 底部桌面
    var tb = ctx.createLinearGradient(0, 1040, 0, H + 200);
    tb.addColorStop(0, '#f0d9ae');
    tb.addColorStop(1, '#e2c28f');
    ctx.fillStyle = tb;
    roundRect(-20, 1052, W + 40, H - 960, 26);
    ctx.fill();
    ctx.strokeStyle = 'rgba(150, 108, 62, 0.22)';
    ctx.lineWidth = 3;
    for (var k = 0; k < 5; k++) {
      ctx.beginPath();
      ctx.moveTo(0, 1090 + k * 38);
      ctx.lineTo(W, 1090 + k * 38 + 4);
      ctx.stroke();
    }
  }

  function drawTag(x, y, rot) {
    // 无文字的纸箱标签装饰：牛皮纸小标签 + 胶带十字
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rot);
    ctx.fillStyle = '#f4e4c2';
    ctx.strokeStyle = 'rgba(140, 96, 52, 0.45)';
    ctx.lineWidth = 3;
    roundRect(-34, -24, 68, 48, 8);
    ctx.fill(); ctx.stroke();
    // 胶带十字
    ctx.fillStyle = 'rgba(255, 250, 232, 0.85)';
    ctx.fillRect(-7, -24, 14, 48);
    ctx.fillRect(-34, -6, 68, 12);
    ctx.strokeStyle = 'rgba(150, 105, 56, 0.3)';
    ctx.lineWidth = 2;
    ctx.strokeRect(-7, -24, 14, 48);
    ctx.strokeRect(-34, -6, 68, 12);
    // 小圆孔（挂绳）
    ctx.fillStyle = 'rgba(120, 80, 40, 0.5)';
    ctx.beginPath();
    ctx.arc(0, -15, 3.4, 0, 6.2832);
    ctx.fill();
    ctx.restore();
  }

  var FONT = '-apple-system, BlinkMacSystemFont, "PingFang SC", "Microsoft YaHei", "Segoe UI", sans-serif';

  function roundRect(x, y, w, h, r) {
    r = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  function circle(x, y, r) {
    ctx.beginPath();
    ctx.arc(x, y, r, 0, 6.2832);
  }

  // 水果绘制
  function drawFruit(x, y, tier, r, opts) {
    // Fruit identity comes from its illustration, never a numbered badge.
    window.FullCartFruitArt.draw(ctx, x, y, tier, r, opts);
  }

  function starPath(cx, cy, R, r, n) {
    ctx.beginPath();
    for (var i = 0; i < n * 2; i++) {
      var ang = -Math.PI / 2 + i * Math.PI / n;
      var rr = (i % 2 === 0) ? R : r;
      var px = cx + Math.cos(ang) * rr, py = cy + Math.sin(ang) * rr;
      if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
    }
    ctx.closePath();
  }

  function drawFruitIcon(canvasEl, tier, logicalSize, radius, cssScale) {
    logicalSize = logicalSize || 100;
    radius = radius || logicalSize * 0.4;
    cssScale = cssScale == null ? view.scale : cssScale;
    var size = logicalSize * cssScale, dpr = view.dpr;
    canvasEl.style.width = size + 'px'; canvasEl.style.height = size + 'px';
    canvasEl.width = Math.max(1, Math.ceil(size * dpr));
    canvasEl.height = Math.max(1, Math.ceil(size * dpr));
    var c = canvasEl.getContext('2d'), prev = ctx;
    c.setTransform(1, 0, 0, 1, 0, 0);
    c.clearRect(0, 0, canvasEl.width, canvasEl.height);
    // Compensate browser 1/64px CSS rounding: sphere diameter remains exactly 2*r*scale.
    var rect = canvasEl.getBoundingClientRect();
    var renderedWidth = rect.width || size, renderedHeight = rect.height || size;
    c.setTransform(canvasEl.width * cssScale / renderedWidth, 0, 0, canvasEl.height * cssScale / renderedHeight, canvasEl.width / 2, canvasEl.height / 2);
    ctx = c;
    try { drawFruit(0, 0, tier, radius, { shadow: false }); }
    finally { ctx = prev; }
  }

  function resizeOrderCanvases() {
    if (!G || !G.orderEls) return;
    G.orderEls.forEach(function (el) {
      // Equal logical padding, not equal-sized icons. Entity diameter = 2*r*scale.
      drawFruitIcon(el.canvas, el.tier, 2 * E.RADII[el.tier] + 8, E.RADII[el.tier]);
    });
    // Update endpoints too if the viewport changes during a delivery.
    G.deliveries.forEach(function (d) { var p = orderLogicalCenter(d.orderIndex); d.x1 = p.x; d.y1 = p.y; });
  }

  function buildAtlas() {
    var chain = $('atlas-chain');
    if (!chain) return;
    chain.innerHTML = '';
    for (var t = 1; t <= 6; t++) {
      if (t > 1) { var arrow = document.createElement('span'); arrow.className = 'atlas-arrow'; arrow.textContent = '→'; chain.appendChild(arrow); }
      var item = document.createElement('div'); item.className = 'atlas-item';
      var c = document.createElement('canvas'); c.setAttribute('aria-label', TIER_NAMES[t]);
      drawFruitIcon(c, t, E.RADII[t] * 2 + 8, E.RADII[t], view.scale * 0.86);
      var label = document.createElement('small'); label.textContent = TIER_NAMES[t];
      item.appendChild(c); item.appendChild(label); chain.appendChild(item);
    }
  }

  function toggleAtlas(open) {
    G.atlasOpen = open;
    setHidden($('panel-atlas'), !open);
    $('btn-atlas').setAttribute('aria-expanded', String(open));
    if (open) { G.atlasReturnFocus = document.activeElement; $('btn-atlas-close').focus(); }
    else if (G.atlasReturnFocus && G.atlasReturnFocus.focus) G.atlasReturnFocus.focus();
    G.last = nowMs();
  }

  // ── 渲染：游戏场景 ─────────────────────────────────────────────────────
  function render() {
    beginFrame();
    if (G.screen === 'title' || G.screen === 'levels') {
      drawBackground();
      drawIdleScene();
      return;
    }
    drawBackground();
    ctx.save();
    ctx.translate(G.shake.x, G.shake.y);
    drawDispenser();
    drawCrate();
    drawFruits();
    drawGuide();
    drawParticlesBelow();
    drawDeliveries();
    drawVictoryGift();
    drawParticlesAbove();
    drawTexts();
    drawCrateFrame();
    drawDangerVignette();
    ctx.restore();
    drawScreenFlash();
  }

  function drawIdleScene() {
    var t = G.idleT;
    ctx.save();
    // 底部打包台（与标题界面融合的装饰）
    var tableG = ctx.createLinearGradient(0, 1010, 0, H);
    tableG.addColorStop(0, 'rgba(240, 217, 174, 0.75)');
    tableG.addColorStop(1, 'rgba(226, 194, 143, 0.95)');
    ctx.fillStyle = tableG;
    roundRect(-20, 1020, W + 40, H - 960, 26);
    ctx.fill();
    // 台面上的水果
    for (var k = 0; k < G.idleFruits.length; k++) {
      var f = G.idleFruits[k];
      var bob = Math.sin(t * 1.2 + f.ph) * 10;
      drawFruit(f.x, f.y + bob, f.tier, f.r, { alpha: 0.88, shadow: true });
    }
    ctx.restore();
  }

  function drawDispenser() {
    var st = G.state;
    if (!st) return;
    var tier = st.queue[Math.min(st.queuePtr, st.queue.length - 1)] || 1;
    var nextTier = Math.min(6, tier + 1), cy = 396;
    ctx.save();
    ctx.fillStyle = '#fff8e9'; roundRect(180, 344, 360, 88, 24); ctx.fill();
    ctx.strokeStyle = '#d7b98e'; ctx.lineWidth = 2; ctx.stroke();
    drawFruit(278, cy, tier, Math.min(E.RADII[tier], 32), { shadow: false });
    drawFruit(448, cy, nextTier, Math.min(E.RADII[nextTier], 32), { shadow: false });
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = '#624c38';
    ctx.font = '700 18px ' + FONT;
    ctx.fillText('本次 · ' + TIER_NAMES[tier], 278, 356);
    ctx.fillText(tier < 6 ? '合成 · ' + TIER_NAMES[nextTier] : '满级消除', 448, 356);
    ctx.font = '800 23px ' + FONT; ctx.fillText('×2 →', 360, cy);
    var qt = st.queue[st.queuePtr + 1];
    if (qt != null) {
      drawFruit(620, cy, qt, E.RADII[qt] * 0.55, { shadow: false });
      ctx.font = '600 17px ' + FONT; ctx.fillText('下次投放', 620, 356);
    }
    ctx.restore();
  }

  function drawCrate() {
    var ix = layout.ix, iy = layout.iy, w = layout.w, h = layout.h;
    // 外部木箱底
    ctx.save();
    ctx.fillStyle = 'rgba(108, 68, 34, 0.28)';
    roundRect(ix - 34, iy + 6, w + 68, h + 40, 30);
    ctx.fill();
    // 内腔
    var g = ctx.createLinearGradient(0, iy, 0, iy + h);
    g.addColorStop(0, '#e7cfa5');
    g.addColorStop(0.4, '#efd9b1');
    g.addColorStop(1, '#dfc092');
    ctx.fillStyle = g;
    roundRect(ix, iy, w, h, 22);
    ctx.fill();
    // 内阴影
    var sh = ctx.createLinearGradient(0, iy, 0, iy + 90);
    sh.addColorStop(0, 'rgba(90, 53, 28, 0.28)');
    sh.addColorStop(1, 'rgba(90, 53, 28, 0)');
    ctx.fillStyle = sh;
    ctx.fillRect(ix, iy, w, 90);
    // 稻草垫
    ctx.save();
    roundRect(ix, iy, w, h, 22);
    ctx.clip();
    ctx.strokeStyle = 'rgba(160, 115, 64, 0.065)';
    ctx.lineWidth = 2;
    var seed = 1234;
    for (var i = 0; i < Math.floor(w * h / 15000); i++) {
      seed = (seed * 1664525 + 1013904223) & 0x7fffffff;
      var sx = ix + (seed % w);
      seed = (seed * 1664525 + 1013904223) & 0x7fffffff;
      var sy = iy + (seed % h);
      var a = (seed % 628) / 100;
      ctx.beginPath();
      ctx.moveTo(sx, sy);
      ctx.quadraticCurveTo(sx + Math.cos(a) * 14, sy + 4, sx + Math.cos(a) * 24, sy + Math.sin(a) * 6 + 8);
      ctx.stroke();
    }
    ctx.restore();
    // 危险线
    var dy = iy + layout.dangerY;
    var dp = G.dangerPulse;
    ctx.save();
    ctx.setLineDash([16, 11]);
    ctx.lineWidth = 3.5 + dp * 1.6;
    ctx.strokeStyle = dp > 0 ? 'rgba(224, 62, 42, ' + (0.5 + dp * 0.45) + ')' : 'rgba(200, 82, 52, 0.42)';
    ctx.shadowColor = dp > 0 ? 'rgba(255, 60, 30, 0.65)' : 'transparent';
    ctx.shadowBlur = dp > 0 ? 14 * dp : 0;
    ctx.beginPath();
    ctx.moveTo(ix + 8, dy);
    ctx.lineTo(ix + w - 8, dy);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.shadowBlur = 0;
    ctx.fillStyle = 'rgba(200, 82, 52, ' + (0.45 + dp * 0.5) + ')';
    ctx.font = '900 16px ' + FONT;
    ctx.textAlign = 'right';
    ctx.textBaseline = 'bottom';
    ctx.fillText('危险线', ix + w - 12, dy - 6);
    ctx.restore();
    // 挡板
    for (var b = 0; b < G.state.baffles.length; b++) {
      drawBaffle(G.state.baffles[b]);
    }
  }

  function drawBaffle(b) {
    var x1 = layout.ix + b.x1, y1 = layout.iy + b.y1;
    var x2 = layout.ix + b.x2, y2 = layout.iy + b.y2;
    ctx.save();
    ctx.lineCap = 'round';
    ctx.strokeStyle = 'rgba(70, 44, 22, 0.38)';
    ctx.lineWidth = 18;
    ctx.beginPath(); ctx.moveTo(x1 + 3, y1 + 5); ctx.lineTo(x2 + 3, y2 + 5); ctx.stroke();
    var g = ctx.createLinearGradient(x1 - 20, y1, x2 + 20, y2);
    g.addColorStop(0, '#8d5a30');
    g.addColorStop(0.35, '#c08a52');
    g.addColorStop(0.7, '#9a6636');
    g.addColorStop(1, '#6f4522');
    ctx.strokeStyle = g;
    ctx.lineWidth = 14;
    ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
    ctx.strokeStyle = 'rgba(255, 238, 200, 0.35)';
    ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(x1 - 2, y1 - 4); ctx.lineTo(x2 - 2, y2 - 4); ctx.stroke();
    // 铆钉
    ctx.fillStyle = 'rgba(60, 36, 16, 0.6)';
    for (var t = 0.06; t < 1; t += 0.12) {
      ctx.beginPath();
      ctx.arc(lerp(x1, x2, t), lerp(y1, y2, t), 2.4, 0, 6.2832);
      ctx.fill();
    }
    ctx.restore();
  }

  function drawFruits() {
    if (!G.state) return;
    var fs = G.state.fruits;
    // 简单按 y 排序绘制（下层的先画）
    var arr = fs.slice(0).sort(function (a, b) { return a.y - b.y; });
    for (var i = 0; i < arr.length; i++) {
      var f = arr[i];
      var sq = G.squash[f.id];
      var squash = 0;
      if (sq) {
        var p = sq.t / 0.36;
        squash = (1 - p) * (1 - p) * 0.85 * sq.power;
      }
      drawFruit(layout.ix + f.x, layout.iy + f.y, f.tier, E.RADII[f.tier], { squash: squash });
    }
  }

  function drawCrateFrame() {
    var ix = layout.ix, iy = layout.iy, w = layout.w, h = layout.h, fr = layout.frame;
    ctx.save();
    // 左右 + 底边框（木条）
    var wood = ctx.createLinearGradient(0, iy, 0, iy + h);
    wood.addColorStop(0, '#8c5a32');
    wood.addColorStop(0.15, '#b57e49');
    wood.addColorStop(0.85, '#a9743f');
    wood.addColorStop(1, '#7e4e28');
    ctx.fillStyle = wood;
    // 左
    roundRect(ix - fr - 6, iy - 12, fr + 6, h + 34, 12); ctx.fill();
    // 右
    roundRect(ix + w, iy - 12, fr + 6, h + 34, 12); ctx.fill();
    // 底
    roundRect(ix - fr - 6, iy + h, w + fr * 2 + 12, fr + 16, 12); ctx.fill();
    // 顶口沿
    var rim = ctx.createLinearGradient(0, iy - 26, 0, iy + 6);
    rim.addColorStop(0, '#cfa06a');
    rim.addColorStop(0.5, '#a9743f');
    rim.addColorStop(1, '#7e4e28');
    ctx.fillStyle = rim;
    roundRect(ix - fr - 8, iy - 26, w + fr * 2 + 16, 36, 14);
    ctx.fill();
    ctx.strokeStyle = 'rgba(70, 42, 18, 0.5)';
    ctx.lineWidth = 3;
    ctx.stroke();
    // 木纹
    ctx.strokeStyle = 'rgba(70, 42, 18, 0.28)';
    ctx.lineWidth = 2;
    for (var i = 0; i < 8; i++) {
      var yy = iy + 24 + i * (h / 9);
      ctx.beginPath();
      ctx.moveTo(ix - fr - 2, yy);
      ctx.quadraticCurveTo(ix - fr / 2, yy + 4, ix, yy);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(ix + w, yy);
      ctx.quadraticCurveTo(ix + w + fr / 2, yy + 4, ix + w + fr + 2, yy);
      ctx.stroke();
    }
    // 钉子
    ctx.fillStyle = 'rgba(60, 36, 16, 0.55)';
    var nailYs = [iy + 28, iy + h * 0.4, iy + h * 0.72, iy + h + 4];
    for (var n = 0; n < nailYs.length; n++) {
      ctx.beginPath(); ctx.arc(ix - fr / 2 - 2, nailYs[n], 3.4, 0, 6.2832); ctx.fill();
      ctx.beginPath(); ctx.arc(ix + w + fr / 2 + 2, nailYs[n], 3.4, 0, 6.2832); ctx.fill();
    }
    // 贴纸标签
    ctx.save();
    ctx.translate(ix + w / 2, iy + h + 18);
    ctx.rotate(-0.015);
    ctx.fillStyle = '#fff8e4';
    ctx.strokeStyle = 'rgba(150, 100, 50, 0.45)';
    ctx.lineWidth = 2.5;
    roundRect(-96, -18, 192, 36, 9); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#a06a3f';
    ctx.font = '900 19px ' + FONT;
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText('FULL CART · 满单！', 0, 1);
    ctx.restore();
    ctx.restore();
  }

  function drawGuide() {
    if (!G.state || G.phase !== 'playing') return;
    var st = G.state;
    if (st.dropsLeft <= 0) return;
    var tier = st.queue[Math.min(st.queuePtr, st.queue.length - 1)] || 1;
    var r = E.RADII[tier];
    var lx = clamp((G.pointerInsideCrate ? G.pointerX : W / 2) - layout.ix, r, layout.w - r);
    var x = layout.ix + lx;
    ctx.save();
    ctx.setLineDash([8, 12]);
    ctx.lineWidth = 3;
    ctx.strokeStyle = 'rgba(200, 120, 60, 0.34)';
    ctx.beginPath();
    ctx.moveTo(x, layout.iy + layout.dangerY + 12);
    ctx.lineTo(x, layout.iy + layout.h - 10);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.globalAlpha = 0.5;
    circle(x, layout.iy + layout.h - 12, r * 0.5);
    ctx.strokeStyle = 'rgba(200, 120, 60, 0.5)';
    ctx.lineWidth = 2.5;
    ctx.stroke();
    ctx.restore();
  }

  function drawParticlesBelow() {
    for (var i = 0; i < G.particles.length; i++) {
      var p = G.particles[i];
      if (p.kind === 'ring') drawRing(p);
    }
  }
  function drawParticlesAbove() {
    for (var i = 0; i < G.particles.length; i++) {
      var p = G.particles[i];
      if (p.kind === 'ring') continue;
      var k = 1 - p.life / p.dur;
      ctx.save();
      ctx.globalAlpha = clamp(k * 1.4, 0, 1);
      if (p.kind === 'juice' || p.kind === 'spark' || p.kind === 'dust') {
        ctx.fillStyle = p.color;
        circle(p.x, p.y, p.r * (p.kind === 'spark' ? k : 1));
        ctx.fill();
      } else if (p.kind === 'confetti') {
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot || 0);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
      }
      ctx.restore();
    }
  }
  function drawRing(p) {
    var t = p.life / p.dur;
    var r = lerp(p.r0, p.r1, easeOutCubic(t));
    ctx.save();
    ctx.globalAlpha = (1 - t) * 0.9;
    ctx.strokeStyle = p.color;
    ctx.lineWidth = p.width * (1 - t * 0.6);
    circle(p.x, p.y, r);
    ctx.stroke();
    ctx.restore();
  }

  function drawDeliveries() {
    for (var i = 0; i < G.deliveries.length; i++) {
      var d = G.deliveries[i];
      if (d.t < d.delay) {
        // 收割前的闪光
        var f = d.t / d.delay;
        ctx.save();
        ctx.globalAlpha = 0.8 * (1 - f);
        ctx.fillStyle = '#fffbe8';
        circle(d.x0, d.y0, 20 + f * 26);
        ctx.fill();
        ctx.restore();
        continue;
      }
      var pt = deliveryPoint(d);
      var rr = E.RADII[d.tier] * (1 - 0.18 * Math.sin(Math.PI * pt.t));
      ctx.save();
      // 拖尾
      for (var k = 3; k >= 1; k--) {
        var tp = deliveryPoint({ t: d.t - k * 0.02, delay: d.delay, dur: d.dur, x0: d.x0, y0: d.y0, cx: d.cx, cy: d.cy, x1: d.x1, y1: d.y1 });
        ctx.globalAlpha = 0.12 * (4 - k);
        var col = TIER_COLORS[d.tier] || TIER_COLORS[1];
        ctx.fillStyle = col.light;
        circle(tp.x, tp.y, rr * (0.7 + k * 0.1));
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      drawFruit(pt.x, pt.y, d.tier, rr, { shadow: false });
      ctx.restore();
    }
  }

  function drawTexts() {
    for (var i = 0; i < G.texts.length; i++) {
      var t = G.texts[i];
      var k = t.life / (t.dur || 0.9);
      var alpha = k < 0.15 ? k / 0.15 : (k > 0.65 ? 1 - (k - 0.65) / 0.35 : 1);
      var sc = 1;
      if (t.pop) {
        if (k < 0.2) sc = easeOutBack(k / 0.2);
        else sc = 1 + Math.sin(k * Math.PI) * 0.04;
      }
      ctx.save();
      ctx.globalAlpha = clamp(alpha, 0, 1);
      ctx.translate(t.x, t.y);
      ctx.scale(sc, sc);
      ctx.font = '900 ' + (t.size || 28) + 'px ' + FONT;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.lineJoin = 'round';
      ctx.lineWidth = 7;
      ctx.strokeStyle = t.outline || 'rgba(80, 45, 15, 0.85)';
      ctx.strokeText(t.text, 0, 0);
      ctx.fillStyle = t.color || '#fff';
      ctx.fillText(t.text, 0, 0);
      ctx.restore();
    }
  }

  function drawVictoryGift() {
    var v = G.victory;
    if (!v) return;
    var gx = v.gift.x, gy = v.gift.y;
    // 飞行中的剩余水果
    for (var i = 0; i < v.items.length; i++) {
      var it = v.items[i];
      if (it.done || it.t <= 0) continue;
      var t = easeOutCubic(it.t);
      var u = 1 - t;
      var x = u * u * it.sx + 2 * u * t * (it.sx + (gx - it.sx) * 0.4) + t * t * gx;
      var y = u * u * it.sy + 2 * u * t * Math.min(it.sy, gy - 120) + t * t * (gy - 26);
      drawFruit(x, y, it.tier, E.RADII[it.tier] * (0.9 - 0.4 * t), { shadow: false });
    }
    // 礼盒
    var pop = clamp(v.t / 0.25, 0, 1);
    ctx.save();
    ctx.translate(gx, gy);
    ctx.scale(easeOutBack(pop), easeOutBack(pop));
    ctx.fillStyle = 'rgba(90, 53, 28, 0.25)';
    roundRect(-96, 44, 192, 20, 10); ctx.fill();
    var bg = ctx.createLinearGradient(0, -40, 0, 60);
    bg.addColorStop(0, '#f0b14c');
    bg.addColorStop(1, '#cf8326');
    ctx.fillStyle = bg;
    roundRect(-104, -8, 208, 78, 14); ctx.fill();
    ctx.strokeStyle = 'rgba(110, 60, 20, 0.55)';
    ctx.lineWidth = 3; ctx.stroke();
    var lid = ctx.createLinearGradient(0, -62, 0, -14);
    lid.addColorStop(0, '#ffd166');
    lid.addColorStop(1, '#e59c33');
    ctx.fillStyle = lid;
    roundRect(-116, -56, 232, 52, 16); ctx.fill();
    ctx.strokeStyle = 'rgba(110, 60, 20, 0.55)'; ctx.stroke();
    // 缎带
    ctx.fillStyle = '#e8503a';
    ctx.fillRect(-16, -56, 32, 126);
    ctx.fillRect(-116, -14, 232, 22);
    ctx.fillStyle = 'rgba(255,255,255,0.28)';
    ctx.fillRect(-16, -56, 10, 126);
    // 蝴蝶结
    ctx.fillStyle = '#e8503a';
    ctx.beginPath(); ctx.ellipse(-34, -62, 30, 17, -0.5, 0, 6.2832); ctx.fill();
    ctx.beginPath(); ctx.ellipse(34, -62, 30, 17, 0.5, 0, 6.2832); ctx.fill();
    ctx.fillStyle = '#b8321f';
    circle(0, -62, 13); ctx.fill();
    ctx.fillStyle = '#fff8e4';
    ctx.font = '900 24px ' + FONT;
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText('打包完成!', 0, 22);
    ctx.restore();
  }

  function drawDangerVignette() {
    var st = G.state;
    if (!st) return;
    if (G.dangerPulse > 0.01) {
      var a = 0.18 + 0.22 * G.dangerPulse * (0.6 + 0.4 * Math.sin(G.elapsed / 90));
      var g = ctx.createLinearGradient(0, 0, 0, H);
      g.addColorStop(0, 'rgba(220, 50, 30, ' + a * 0.7 + ')');
      g.addColorStop(0.35, 'rgba(220, 50, 30, ' + a * 0.12 + ')');
      g.addColorStop(1, 'rgba(220, 50, 30, 0)');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, W, H);
    }
    if (G.phase === 'loseAnim' || (G.state && G.state.status === 'lost' && !G.panelShown)) {
      var k = clamp(G.lostTimer / 450, 0, 1);
      var vg = ctx.createRadialGradient(W / 2, H / 2, H * 0.25, W / 2, H / 2, H * 0.72);
      vg.addColorStop(0, 'rgba(150, 20, 10, 0)');
      vg.addColorStop(1, 'rgba(150, 20, 10, ' + (0.28 + k * 0.2) + ')');
      ctx.fillStyle = vg;
      ctx.fillRect(0, 0, W, H);
    }
  }

  function drawScreenFlash() {
    if (G.whiteFlash > 0.01) {
      ctx.fillStyle = 'rgba(255, 253, 240, ' + clamp(G.whiteFlash, 0, 0.5) + ')';
      ctx.fillRect(0, 0, W, H);
    }
    if (G.redFlash > 0.01) {
      ctx.fillStyle = 'rgba(220, 40, 24, ' + clamp(G.redFlash * 0.5, 0, 0.4) + ')';
      ctx.fillRect(0, 0, W, H);
    }
  }

  // ── Logo（标题页）──────────────────────────────────────────────────────
  function drawLogo() {
    var c = $('logo-canvas');
    if (!c) return;
    var g = c.getContext('2d');
    var prev = ctx;
    ctx = g;
    g.setTransform(1, 0, 0, 1, 0, 0);
    g.clearRect(0, 0, c.width, c.height);
    var cx = c.width / 2, cy = c.height * 0.66;
    // 身后柔光
    var halo = g.createRadialGradient(cx, cy - 90, 30, cx, cy - 60, 300);
    halo.addColorStop(0, 'rgba(255, 232, 160, 0.55)');
    halo.addColorStop(1, 'rgba(255, 232, 160, 0)');
    g.fillStyle = halo;
    g.fillRect(0, 0, c.width, c.height);
    g.save();
    g.translate(cx, cy);
    g.rotate(-0.025);
    // 地面阴影
    g.fillStyle = 'rgba(120, 74, 34, 0.22)';
    g.beginPath();
    g.ellipse(0, 128, 220, 24, 0, 0, 6.2832);
    g.fill();
    // 箱体
    var wg = g.createLinearGradient(0, -100, 0, 120);
    wg.addColorStop(0, '#e0b177');
    wg.addColorStop(0.42, '#c08a52');
    wg.addColorStop(1, '#8c5a32');
    g.fillStyle = wg;
    roundRect(-205, -104, 410, 226, 20); g.fill();
    g.strokeStyle = 'rgba(80, 46, 20, 0.55)';
    g.lineWidth = 5; g.stroke();
    // 箱盖翻边（打开状态）
    g.fillStyle = '#c99460';
    roundRect(-226, -142, 452, 48, 16); g.fill();
    g.strokeStyle = 'rgba(80, 46, 20, 0.5)'; g.stroke();
    // 箱体竖条木纹
    g.strokeStyle = 'rgba(80, 46, 20, 0.18)';
    g.lineWidth = 3;
    for (var i = -3; i <= 3; i++) {
      g.beginPath();
      g.moveTo(i * 58, -96);
      g.lineTo(i * 58 + 4, 114);
      g.stroke();
    }
    // 箱面标签
    g.fillStyle = 'rgba(255, 250, 236, 0.94)';
    roundRect(-150, -64, 300, 132, 16); g.fill();
    g.strokeStyle = 'rgba(150, 100, 50, 0.5)';
    g.lineWidth = 3; g.stroke();
    // 水果们（从箱口探出）
    drawFruit(-138, -178, 6, 60, { shadow: false });
    drawFruit(-18, -196, 5, 48, { shadow: false });
    drawFruit(100, -170, 4, 40, { shadow: false });
    drawFruit(-58, -238, 3, 32, { shadow: false });
    drawFruit(62, -242, 2, 25, { shadow: false });
    // 标签文字
    var tg = g.createLinearGradient(0, -50, 0, 50);
    tg.addColorStop(0, '#ffd166');
    tg.addColorStop(0.5, '#f0a63c');
    tg.addColorStop(1, '#d9741f');
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.lineJoin = 'round';
    g.font = '900 62px ' + FONT;
    g.lineWidth = 10;
    g.strokeStyle = '#8a4a1e';
    g.strokeText('满单！', 0, -22);
    g.fillStyle = tg;
    g.fillText('满单！', 0, -22);
    g.fillStyle = '#8a5a2e';
    g.font = '900 26px ' + FONT;
    g.fillText('FULL CART', 0, 34);
    // 缎带
    g.fillStyle = '#e8503a';
    g.fillRect(-205, 96, 410, 26);
    g.fillStyle = 'rgba(255,255,255,0.25)';
    g.fillRect(-205, 96, 410, 8);
    g.restore();
    ctx = prev;
  }

  // ── 界面构建 ───────────────────────────────────────────────────────────
  function chapterTitle(page) {
    var lv = LEVELS[page * 10] || {};
    var chapter = lv.chapter;
    var label = lv.theme || (typeof chapter === 'object' && chapter ? (chapter.name || chapter.title) : chapter);
    return '第' + (page + 1) + '章' + (label && String(label) !== String(page + 1) ? ' · ' + label : '');
  }

  function difficultyLabel(lv) {
    if (typeof lv.difficulty === 'string') {
      var labels = { easy: '轻松', normal: '适中', medium: '适中', hard: '挑战', expert: '高难' };
      return labels[lv.difficulty.toLowerCase()] || lv.difficulty;
    }
    if (typeof lv.difficulty === 'object' && lv.difficulty) return lv.difficulty.label || lv.difficulty.name || '挑战';
    var rank = lv.difficultyRank || lv.difficulty;
    return rank ? (['', '轻松', '适中', '挑战', '高难', '极限'][Math.min(5, rank)] || '挑战') : (lv.id % 2 ? '轻松' : '挑战');
  }

  function buildLevelGrid() {
    var pages = Math.ceil(LEVELS.length / 10);
    var page = clamp(G.save.chapterPage || 0, 0, pages - 1);
    var tabs = $('chapter-tabs'); tabs.innerHTML = '';
    for (var j = 0; j < pages; j++) {
      (function (p) {
        var tab = document.createElement('button'); tab.textContent = '第' + (p + 1) + '章';
        tab.setAttribute('aria-current', p === page ? 'page' : 'false');
        tab.className = p === page ? 'selected' : '';
        tab.addEventListener('click', function () { G.save.chapterPage = p; writeSave(); buildLevelGrid(); });
        tabs.appendChild(tab);
      })(j);
    }
    $('chapter-label').textContent = chapterTitle(page) + ' · ' + (page * 10 + 1) + '–' + Math.min(LEVELS.length, (page + 1) * 10) + '关';
    var grid = $('level-grid'); grid.innerHTML = '';
    for (var i = page * 10; i < Math.min(LEVELS.length, (page + 1) * 10); i++) {
      (function (idx) {
        var lv = LEVELS[idx], stars = G.save.stars[lv.id] || 0;
        var b = document.createElement('button');
        b.className = 'level-btn' + (lv.id === G.save.lastLevel ? ' current' : '');
        b.setAttribute('aria-label', '第 ' + lv.id + ' 关 ' + lv.name + '，' + difficultyLabel(lv) + '，已获' + stars + '星');
        var num = document.createElement('div'); num.className = 'lv-num'; num.textContent = String(lv.id);
        var nm = document.createElement('div'); nm.className = 'lv-name'; nm.textContent = lv.name;
        var diff = document.createElement('div'); diff.className = 'lv-difficulty'; diff.textContent = difficultyLabel(lv);
        var st = document.createElement('div'); st.className = 'lv-stars';
        for (var k = 0; k < 3; k++) {
          var star = document.createElement('span'); star.textContent = '★';
          if (k < stars) star.className = 'on'; st.appendChild(star);
        }
        b.appendChild(num); b.appendChild(nm); b.appendChild(diff); b.appendChild(st);
        b.addEventListener('click', function () { A.init(); A.ui(); startLevel(lv.id); });
        grid.appendChild(b);
      })(i);
    }
  }

  function initUI() {
    $('btn-play').addEventListener('click', function () {
      A.init(); A.ui();
      // v1.1：从上次所在关继续（可跳关续玩）
      startLevel(clamp(G.save.lastLevel || 1, 1, LEVELS.length));
    });
    $('btn-levels').addEventListener('click', function () { A.init(); A.ui(); showScreenUI('levels'); });
    $('btn-levels-back').addEventListener('click', function () { A.ui(); showScreenUI('title'); });
    $('btn-hud-levels').addEventListener('click', function (e) {
      e.stopPropagation(); A.init(); A.ui(); showScreenUI('levels');
    });
    $('btn-sound').addEventListener('click', function (e) { e.stopPropagation(); toggleSound(); });
    $('btn-sound-title').addEventListener('click', function (e) { e.stopPropagation(); toggleSound(); });
    $('btn-back').addEventListener('click', function (e) { e.stopPropagation(); A.ui(); leaveToTitle(); });
    $('btn-retry').addEventListener('click', function (e) { e.stopPropagation(); A.init(); retryLevel(); });
    $('btn-undo').addEventListener('click', function (e) { e.stopPropagation(); A.init(); undo(); });
    $('btn-next').addEventListener('click', function (e) { e.stopPropagation(); A.ui(); nextLevel(); });
    $('btn-win-replay').addEventListener('click', function (e) { e.stopPropagation(); A.ui(); retryLevel(); });
    $('btn-win-levels').addEventListener('click', function (e) { e.stopPropagation(); A.ui(); showScreenUI('levels'); });
    $('btn-lose-retry').addEventListener('click', function (e) { e.stopPropagation(); A.init(); retryLevel(); });
    $('btn-lose-undo').addEventListener('click', function (e) { e.stopPropagation(); A.init(); undo(); });
    $('btn-lose-levels').addEventListener('click', function (e) { e.stopPropagation(); A.ui(); showScreenUI('levels'); });
    $('btn-again').addEventListener('click', function (e) { e.stopPropagation(); A.ui(); startLevel(1); });
    $('btn-allclear-levels').addEventListener('click', function (e) { e.stopPropagation(); A.ui(); showScreenUI('levels'); });
    $('tut-1').addEventListener('click', function () { dismissTutorialBubble($('tut-1')); });
    $('tut-2').addEventListener('click', function () { dismissTutorialBubble($('tut-2')); });

    $('btn-prev-level').addEventListener('click', function () { A.init(); startLevel(G.levelIndex - 1); });
    $('btn-next-level').addEventListener('click', function () { A.init(); startLevel(G.levelIndex + 1); });
    $('btn-current-level').addEventListener('click', function () { A.ui(); showScreenUI('levels'); });
    $('btn-atlas').addEventListener('click', function () { toggleAtlas(true); });
    $('btn-atlas-close').addEventListener('click', function () { toggleAtlas(false); });
    $('panel-atlas').addEventListener('click', function (e) { if (e.target === this) toggleAtlas(false); });

    var stage = $('stage');
    stage.addEventListener('pointerdown', onPointerDown, { passive: false });
    stage.addEventListener('pointermove', onPointerMove, { passive: true });
    stage.addEventListener('contextmenu', function (e) { e.preventDefault(); });
    window.addEventListener('resize', onResize);
    window.addEventListener('orientationchange', function () { setTimeout(onResize, 120); });
    window.addEventListener('keydown', onKeyDown);
    document.addEventListener('visibilitychange', function () {
      if (document.hidden) { A.suspend(); }
      else { G.last = nowMs(); }
    });
  }

  // v1.1：桌面键盘快捷键（[ ] 切关 / Esc 回标题 / Z、U 撤销 / R 重开 / Enter 下一关）
  function onKeyDown(e) {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    var key = e.key;
    if (G.atlasOpen) {
      if (key === 'Escape') { e.preventDefault(); toggleAtlas(false); }
      if (key === 'Tab') { e.preventDefault(); $('btn-atlas-close').focus(); }
      return;
    }
    var inGameUI = (G.screen === 'game' || G.screen === 'win' || G.screen === 'lose' || G.screen === 'allclear');
    if (key === '[' || key === ']') {
      if (!G.level) return;
      e.preventDefault();
      A.init();
      var nid = clamp(G.levelIndex + (key === ']' ? 1 : -1), 1, LEVELS.length);
      startLevel(nid);
      return;
    }
    if (key === 'Escape') {
      e.preventDefault();
      if (G.screen === 'win' || G.screen === 'lose' || G.screen === 'allclear') { leaveToTitle(); return; }
      if (G.screen === 'levels') { showScreenUI('title'); return; }
      if (G.screen === 'game') { leaveToTitle(); return; }
      return;
    }
    if (key === 'z' || key === 'Z' || key === 'u' || key === 'U') {
      if (G.screen === 'game' || G.screen === 'lose') { e.preventDefault(); A.init(); undo(); }
      return;
    }
    if (key === 'r' || key === 'R') {
      if (inGameUI && G.level) { e.preventDefault(); A.init(); retryLevel(); }
      return;
    }
    if (key === 'Enter') {
      if (G.screen === 'win') { e.preventDefault(); A.init(); A.ui(); nextLevel(); }
      else if (G.screen === 'lose') { e.preventDefault(); A.init(); retryLevel(); }
      else if (G.screen === 'allclear') { e.preventDefault(); A.ui(); startLevel(1); }
    }
  }

  function leaveToTitle() {
    G.phase = 'idle';
    showScreenUI('title');
  }

  function onResize() {
    resize();
    if (G.level) computeLayout(G.level);
    if (G.screen === 'title') drawLogo();
  }

  // ── QA 钩子 ────────────────────────────────────────────────────────────
  function setupQA() {
    window.__qa = {
      goto: function (n) { startLevel(clamp(n | 0, 1, LEVELS.length)); return G.levelIndex; },
      state: function () {
        if (!G.state) return { screen: G.screen, phase: G.phase, level: null };
        var s = E.stateSummary(G.state);
        s.screen = G.screen;
        s.phase = G.phase;
        s.levelId = G.levelIndex;
        s.undoLeft = G.undoLeft;
        s.stars = G.save.stars;
        return s;
      },
      dropAt: function (x) {
        if (!G.state) return false;
        var lx = Number(x) - layout.ix;
        return doDrop(lx);
      },
      retry: function () { retryLevel(); return true; },
      undo: function () { undo(); return G.undoLeft; },
      win: function () {
        if (!G.state) return false;
        E.forceWin(G.state);
        G.state.events.length = 0;
        G.deliveries.length = 0;
        showWinPanel();
        return true;
      },
      lose: function () {
        if (!G.state) return false;
        E.forceLose(G.state, 'overflow');
        G.state.events.length = 0;
        showLosePanel();
        return true;
      },
      screen: function () { return G.screen; },
      skipAnim: function () {
        skipVictory();
        dismissTutorialBubble($('tut-1'));
        dismissTutorialBubble($('tut-2'));
        return true;
      },
      solutions: function () { return G.level ? (G.level.solutions || [G.level.solution]) : null; },
      level: function () { return G.levelIndex; },
      audio: function () { return { muted: A.isMuted() }; },
      visualMetrics: function () {
        return {
          scale: view.scale, dpr: view.dpr, radii: E.RADII.slice(1),
          orders: G.orderEls.map(function (el) {
            var rect = el.canvas.getBoundingClientRect();
            return { tier: el.tier, radius: E.RADII[el.tier], canvasCssWidth: rect.width,
              cssDiameter: rect.width / el.canvas.width * el.canvas.getContext('2d').getTransform().a * 2 * E.RADII[el.tier],
              expectedDiameter: 2 * E.RADII[el.tier] * view.scale,
              backingWidth: el.canvas.width, cardWidth: el.card.getBoundingClientRect().width };
          }),
          atlas: { open: G.atlasOpen, accessible: !$('btn-atlas').classList.contains('hidden'), chain: [1, 2, 3, 4, 5, 6] },
          pagination: { page: G.save.chapterPage || 0, pageSize: 10, pages: Math.ceil(LEVELS.length / 10),
            total: LEVELS.length, visibleLevels: Array.prototype.map.call($('level-grid').children, function (b) { return Number(b.querySelector('.lv-num').textContent); }) },
          currentLevel: G.levelIndex, lastLevel: G.save.lastLevel, deliveryEndScale: 1
        };
      }
    };
  }

  // ── 启动 ───────────────────────────────────────────────────────────────
  function boot() {
    var params = new URLSearchParams(window.location.search || '');
    var qa = params.get('qa') === '1';
    var mute = params.get('mute') === '1';
    var lvl = parseInt(params.get('level'), 10);
    // v1.1：默认全部 5 关解锁（旧存档也强制解锁），并补全 lastLevel
    G.save.unlocked = LEVELS.length;
    if (!G.save.lastLevel) G.save.lastLevel = 1;
    writeSave();
    if (mute) G.save.settings.sound = false;
    G.qa = qa;
    if (qa) setupQA();
    resize();
    drawLogo();
    initUI();
    applySettings();
    // 空闲标题背景种子
    updateIdle(16);
    showScreenUI('title');
    if (qa || lvl) {
      startLevel(isFinite(lvl) ? clamp(lvl, 1, LEVELS.length) : 1);
      if (qa) {
        // 进入关卡后隐藏教学气泡，便于截图
        $('tutorials').classList.add('hidden');
      }
    }
    G.last = nowMs();
    requestAnimationFrame(frame);
  }

  function frame(now) {
    requestAnimationFrame(frame);
    var dt = now - (G.last || now);
    if (dt < 0) dt = 0;
    if (dt > 60) dt = 60;
    G.last = now;
    update(dt);
    render();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
