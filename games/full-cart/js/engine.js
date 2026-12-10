/* FULL CART《满单！》引擎 v1.0
 * 纯逻辑 + 确定性物理，无 DOM / 无 rAF / 无 Date / 无 Math.random。
 * UMD: 浏览器 window.FullCartEngine，Node module.exports。
 *
 * 规则：
 *  - 点击果箱内位置投放队列水果；
 *  - 两颗同级水果接触即合并升级，合并产物若被订单需要，立即被订单收割（不进入物理世界）；
 *  - 投放出来的水果永远不会被订单收走；
 *  - 完成订单 +1 投放（上限 +3 总额外奖励）；
 *  - 溢出（顶部越危险线且低速持续 0.7s）或投放耗尽（安静 0.6s 仍未交完）判负。
 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.FullCartEngine = factory();
  }
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  var STEP = 1 / 120;          // 固定步长（秒）
  var STEP_MS = STEP * 1000;
  var GRAVITY = 2000;
  var MAX_TIER = 6;
  var RADII = [0, 21, 26, 32, 39, 48, 58];
  var DANGER_Y = 100;          // 危险线（相对果箱内腔左上角）
  var MERGE_SLOP = 2;
  var DANGER_HOLD = 0.7;       // 越线且低速持续判定
  var EMPTY_HOLD = 0.6;        // 投放耗尽后的安静缓冲
  var MAX_BONUS_DROPS = 3;
  var MAX_FRUITS = 120;

  function clamp(v, a, b) { return v < a ? a : (v > b ? b : v); }
  function radius(tier) { return RADII[tier] || RADII[1]; }
  function r2(tier) { var r = radius(tier); return r * r; }

  function allOrdersDone(state) {
    var o = state.orders;
    if (!o.length) return false;
    for (var i = 0; i < o.length; i++) if (!o[i].done) return false;
    return true;
  }

  function findOrder(state, tier) {
    for (var i = 0; i < state.orders.length; i++) {
      var o = state.orders[i];
      if (!o.done && o.tier === tier && o.delivered < o.n) return i;
    }
    return -1;
  }

  function emptyFruit(tier, x, y, id) {
    return { id: id, tier: tier, x: x, y: y, vx: 0, vy: 0, prevVy: 0, landCd: 0, spawn: 0, squash: 0 };
  }

  function create(level) {
    var crate = level.crate || {};
    var w = crate.w || 600;
    var h = crate.h || 620;
    var dangerY = (typeof crate.dangerY === 'number') ? crate.dangerY : DANGER_Y;
    var baffles = (crate.baffles || []).map(function (b) {
      return { x1: +b.x1, y1: +b.y1, x2: +b.x2, y2: +b.y2 };
    });
    var state = {
      levelId: level.id || 0,
      name: level.name || '',
      par: level.par ? { three: level.par.three, two: level.par.two } : { three: 3, two: 1 },
      w: w, h: h, dangerY: dangerY, baffles: baffles,
      fruits: [],
      queue: (level.queue || [1]).slice(),
      queuePtr: 0,
      dropsLeft: level.drops || 0,
      dropsTotal: level.drops || 0,
      bonusDrops: 0,
      orders: (level.orders || []).map(function (o) {
        return { tier: o.tier, n: o.n, delivered: 0, done: false, justDone: 0 };
      }),
      score: 0,
      status: 'playing',
      reason: null,
      chainCount: 0,
      chainMax: 0,
      chainTimer: 0,
      dangerTimer: 0,
      emptyTimer: 0,
      time: 0,
      acc: 0,
      nextId: 1,
      events: [],
      deliveryCount: 0,
      mergeCount: 0,
      dropsUsed: 0
    };
    (level.start || []).forEach(function (s) {
      var r = radius(s.tier);
      var f = emptyFruit(s.tier, clamp(s.x, r, w - r), clamp(s.y, r, h - r), state.nextId++);
      state.fruits.push(f);
    });
    if (state.fruits.length > MAX_FRUITS) state.fruits.length = MAX_FRUITS;
    return state;
  }

  function drop(state, x) {
    if (!state || state.status !== 'playing') return false;
    if (state.dropsLeft <= 0) return false;
    var q = state.queue;
    var ptr = clamp(state.queuePtr, 0, Math.max(0, q.length - 1));
    var tier = q[ptr] || 1;
    if (tier < 1 || tier > MAX_TIER) tier = 1;
    state.queuePtr++;
    state.dropsUsed++;
    var r = radius(tier);
    var px = clamp(typeof x === 'number' && isFinite(x) ? x : state.w / 2, r + 1, state.w - r - 1);
    var f = emptyFruit(tier, px, 2 - r, state.nextId++);
    f.spawn = state.time;
    state.fruits.push(f);
    state.dropsLeft--;
    state.chainCount = 0;
    state.chainTimer = 0;
    state.events.push({ type: 'drop', x: px, y: f.y, tier: tier, dropsLeft: state.dropsLeft, dropsTotal: state.dropsTotal });
    return true;
  }

  function collidePair(a, b) {
    var ra = radius(a.tier), rb = radius(b.tier);
    var dx = b.x - a.x, dy = b.y - a.y;
    var minD = ra + rb;
    var d2 = dx * dx + dy * dy;
    if (d2 >= minD * minD) return;
    var d = Math.sqrt(d2);
    var nx, ny;
    if (d < 0.0001) { nx = 1; ny = 0; d = 0.0001; }
    else { nx = dx / d; ny = dy / d; }
    var overlap = minD - d;
    var ma = ra * ra, mb = rb * rb;
    var invA = 1 / ma, invB = 1 / mb, invSum = invA + invB;
    var ka = invA / invSum, kb = invB / invSum;
    a.x -= nx * overlap * ka; a.y -= ny * overlap * ka;
    b.x += nx * overlap * kb; b.y += ny * overlap * kb;
    var vn = (b.vx - a.vx) * nx + (b.vy - a.vy) * ny;
    if (vn < 0) {
      var jn = -(1 + 0.08) * vn / invSum;
      a.vx -= nx * jn * invA; a.vy -= ny * jn * invA;
      b.vx += nx * jn * invB; b.vy += ny * jn * invB;
      var tx = -ny, ty = nx;
      var vt = (b.vx - a.vx) * tx + (b.vy - a.vy) * ty;
      var jt = -vt * 0.25 / invSum;
      a.vx -= tx * jt * invA; a.vy -= ty * jt * invA;
      b.vx += tx * jt * invB; b.vy += ty * jt * invB;
    }
  }

  function collideBaffle(f, b, r) {
    var ax = b.x1, ay = b.y1, bx = b.x2, by = b.y2;
    var abx = bx - ax, aby = by - ay;
    var len2 = abx * abx + aby * aby;
    var t = len2 > 0 ? ((f.x - ax) * abx + (f.y - ay) * aby) / len2 : 0;
    t = clamp(t, 0, 1);
    var qx = ax + abx * t, qy = ay + aby * t;
    var dx = f.x - qx, dy = f.y - qy;
    var d2 = dx * dx + dy * dy;
    if (d2 >= r * r) return;
    var d = Math.sqrt(d2);
    var nx, ny;
    if (d < 0.0001) {
      var l = Math.sqrt(len2) || 1;
      nx = -aby / l; ny = abx / l;
      d = 0.0001;
    } else { nx = dx / d; ny = dy / d; }
    var push = r - d;
    f.x += nx * push; f.y += ny * push;
    var vn = f.vx * nx + f.vy * ny;
    if (vn < 0) {
      f.vx -= nx * vn * (1 + 0.05);
      f.vy -= ny * vn * (1 + 0.05);
      var tx = -ny, ty = nx;
      var vt = f.vx * tx + f.vy * ty;
      f.vx -= tx * vt * 0.25; f.vy -= ty * vt * 0.25;
    }
  }

  function collideScene(f, state) {
    var r = radius(f.tier);
    if (f.x - r < 0) { f.x = r; if (f.vx < 0) f.vx = -f.vx * 0.05; }
    if (f.x + r > state.w) { f.x = state.w - r; if (f.vx > 0) f.vx = -f.vx * 0.05; }
    if (f.y + r > state.h) { f.y = state.h - r; if (f.vy > 0) f.vy = -f.vy * 0.05; f.vx *= 0.9; }
    var bs = state.baffles;
    for (var i = 0; i < bs.length; i++) collideBaffle(f, bs[i], r);
  }

  function mergeLoop(state) {
    var guard = 0;
    while (guard++ < 60) {
      if (state.status !== 'playing') return;
      var fs = state.fruits;
      var n = fs.length;
      var fi = -1, fj = -1;
      for (var i = 0; i < n && fi < 0; i++) {
        var a = fs[i];
        for (var j = i + 1; j < n; j++) {
          var b = fs[j];
          if (a.tier !== b.tier) continue;
          var rr = radius(a.tier) + radius(b.tier) + MERGE_SLOP;
          var dx = b.x - a.x, dy = b.y - a.y;
          if (dx * dx + dy * dy <= rr * rr) { fi = i; fj = j; break; }
        }
      }
      if (fi < 0) return;
      mergeFruits(state, fi, fj);
    }
  }

  // 严格结算顺序（红队约束）：合并 -> 立即从物理世界移除被收割水果/订单+1 -> 越线判定
  // -> 订单完成 +1 投放（上限 +3）-> 胜利 -> 投放耗尽失败判定
  function mergeFruits(state, i, j) {
    var fs = state.fruits;
    var a = fs[i], b = fs[j];
    var t = a.tier;
    var mx = (a.x + b.x) * 0.5, my = (a.y + b.y) * 0.5;
    var vx = (a.vx + b.vx) * 0.5, vy = (a.vy + b.vy) * 0.5;
    fs.splice(j, 1); fs.splice(i, 1);
    state.chainCount++;
    if (state.chainCount > state.chainMax) state.chainMax = state.chainCount;
    state.chainTimer = 0.45;
    state.mergeCount++;

    var ev = { type: 'merge', x: mx, y: my, tier: t, chain: state.chainCount, resultTier: t + 1, score: 0 };
    state.events.push(ev);
    if (state.chainCount >= 2) state.events.push({ type: 'chain', n: state.chainCount, x: mx, y: my });

    if (t >= MAX_TIER) {
      // 满级：两颗西瓜合并 -> 双双消失 + 300 分
      state.score += 300;
      ev.score = 300;
      state.events.push({ type: 'burst', x: mx, y: my, tier: t, score: 300 });
      return;
    }
    var gain = t * 50;
    state.score += gain;
    ev.score = gain;
    var nt = t + 1;
    var r = radius(nt);
    var oi = findOrder(state, nt);
    if (oi >= 0) {
      var o = state.orders[oi];
      o.delivered++;
      state.deliveryCount++;
      if (o.delivered >= o.n) o.done = true;
      // 收割：产物立即从物理世界移除（本来就没加入），订单状态已 +1；动画由表现层播放
      state.events.push({
        type: 'deliver', x: mx, y: my, tier: nt, orderIndex: oi,
        delivered: o.delivered, need: o.n, done: o.done
      });
      return;
    }
    // 未被收割：进入物理世界，位置取中点向下压一点，并修正到箱内
    var px = clamp(mx, r + 1, state.w - r - 1);
    var py = clamp(my + Math.min(10, r * 0.3), r + 1, state.h - r - 1);
    var nf = emptyFruit(nt, px, py, state.nextId++);
    nf.vx = vx; nf.vy = vy; nf.prevVy = vy; nf.spawn = state.time;
    state.fruits.push(nf);
  }

  function updateOverflow(state) {
    var fs = state.fruits;
    var danger = false;
    for (var i = 0; i < fs.length; i++) {
      var f = fs[i];
      if (f.y - radius(f.tier) < state.dangerY) {
        var sp2 = f.vx * f.vx + f.vy * f.vy;
        if (sp2 < 3600) { danger = true; break; }
      }
    }
    if (danger) state.dangerTimer += STEP; else state.dangerTimer = 0;
    if (state.dangerTimer >= DANGER_HOLD) {
      state.status = 'lost';
      state.reason = 'overflow';
      state.events.push({ type: 'lose', reason: 'overflow' });
      return true;
    }
    return false;
  }

  function applyOrderRewards(state) {
    var all = allOrdersDone(state);
    for (var i = 0; i < state.orders.length; i++) {
      var o = state.orders[i];
      if (!o.done) continue;
      if (!o.rewarded) {
        o.rewarded = true;
        if (state.bonusDrops < MAX_BONUS_DROPS) {
          state.bonusDrops++;
          state.dropsLeft++;
          state.dropsTotal++;
          state.events.push({ type: 'orderDone', orderIndex: i, reward: 1, dropsLeft: state.dropsLeft, dropsTotal: state.dropsTotal });
        } else {
          state.events.push({ type: 'orderDone', orderIndex: i, reward: 0, dropsLeft: state.dropsLeft, dropsTotal: state.dropsTotal });
        }
      }
    }
    if (all && state.status === 'playing') {
      state.status = 'won';
      state.reason = null;
      state.events.push({ type: 'win' });
      return true;
    }
    return false;
  }

  function updateDropsEmpty(state) {
    if (state.status !== 'playing') return false;
    var fs = state.fruits;
    var alert = false;
    for (var i = 0; i < fs.length; i++) {
      var f = fs[i];
      if (f.vx * f.vx + f.vy * f.vy > 62500) { alert = true; break; }
    }
    if (state.dropsLeft <= 0 && !allOrdersDone(state)) {
      if (alert) state.emptyTimer = 0; else state.emptyTimer += STEP;
      if (state.emptyTimer >= EMPTY_HOLD) {
        state.status = 'lost';
        state.reason = 'dropsEmpty';
        state.events.push({ type: 'lose', reason: 'dropsEmpty' });
        return true;
      }
    } else {
      state.emptyTimer = 0;
    }
    return false;
  }

  function step(state) {
    if (!state || state.status !== 'playing') return state;
    state.time += STEP;
    var fs = state.fruits;
    var i, f, r;
    for (i = 0; i < fs.length; i++) {
      f = fs[i];
      f.vy += GRAVITY * STEP;
      f.prevVy = f.vy;
      f.vx *= 0.999; f.vy *= 0.999;
      f.x += f.vx * STEP;
      f.y += f.vy * STEP;
      if (f.landCd > 0) f.landCd -= STEP;
    }
    for (var it = 0; it < 4; it++) {
      for (i = 0; i < fs.length; i++) {
        for (var j = i + 1; j < fs.length; j++) collidePair(fs[i], fs[j]);
      }
      for (i = 0; i < fs.length; i++) collideScene(fs[i], state);
    }
    // 落地反馈事件
    for (i = 0; i < fs.length; i++) {
      f = fs[i]; r = radius(f.tier);
      if (f.prevVy > 360 && f.vy < 200 && f.landCd <= 0) {
        f.landCd = 0.1;
        state.events.push({ type: 'land', x: f.x, y: f.y + r, tier: f.tier, power: f.prevVy });
      }
    }
    mergeLoop(state);
    var overflowLost = updateOverflow(state);
    if (!overflowLost) applyOrderRewards(state);
    updateDropsEmpty(state);
    // 数值保护
    for (i = 0; i < fs.length; i++) {
      f = fs[i]; r = radius(f.tier);
      if (!isFinite(f.x) || !isFinite(f.y) || !isFinite(f.vx) || !isFinite(f.vy)) {
        f.x = state.w / 2; f.y = state.h - r; f.vx = 0; f.vy = 0;
      }
      if (f.x < -200 || f.x > state.w + 200) f.x = clamp(f.x, -200, state.w + 200);
      if (f.y < -200 || f.y > state.h + 200) f.y = clamp(f.y, -200, state.h + 200);
    }
    if (state.chainTimer > 0) {
      state.chainTimer -= STEP;
      if (state.chainTimer <= 0) { state.chainTimer = 0; state.chainCount = 0; }
    }
    if (state.events.length > 240) state.events.splice(0, state.events.length - 240);
    return state;
  }

  function run(state, ms) {
    if (!state) return state;
    if (state.status !== 'playing') return state;
    if (typeof ms !== 'number' || !isFinite(ms) || ms <= 0) return state;
    state.acc = (state.acc || 0) + ms;
    var guard = 0;
    while (state.acc >= STEP_MS - 1e-9 && guard++ < 2000) {
      step(state);
      state.acc -= STEP_MS;
      if (state.status !== 'playing') break;
    }
    if (guard >= 2000) state.acc = 0;
    return state;
  }

  function snapshot(state) {
    return {
      levelId: state.levelId, name: state.name,
      par: { three: state.par.three, two: state.par.two },
      w: state.w, h: state.h, dangerY: state.dangerY,
      baffles: state.baffles.map(function (b) { return { x1: b.x1, y1: b.y1, x2: b.x2, y2: b.y2 }; }),
      fruits: state.fruits.map(function (f) {
        return { id: f.id, tier: f.tier, x: f.x, y: f.y, vx: f.vx, vy: f.vy, prevVy: f.prevVy, landCd: f.landCd, spawn: f.spawn };
      }),
      queue: state.queue.slice(), queuePtr: state.queuePtr,
      dropsLeft: state.dropsLeft, dropsTotal: state.dropsTotal, bonusDrops: state.bonusDrops,
      orders: state.orders.map(function (o) {
        return { tier: o.tier, n: o.n, delivered: o.delivered, done: o.done, rewarded: !!o.rewarded };
      }),
      score: state.score, status: state.status, reason: state.reason,
      chainCount: state.chainCount, chainMax: state.chainMax, chainTimer: state.chainTimer,
      dangerTimer: state.dangerTimer, emptyTimer: state.emptyTimer,
      time: state.time, acc: state.acc, nextId: state.nextId,
      deliveryCount: state.deliveryCount, mergeCount: state.mergeCount, dropsUsed: state.dropsUsed
    };
  }

  function restore(state, snap) {
    state.levelId = snap.levelId; state.name = snap.name;
    state.par = { three: snap.par.three, two: snap.par.two };
    state.w = snap.w; state.h = snap.h; state.dangerY = snap.dangerY;
    state.baffles = snap.baffles.map(function (b) { return { x1: b.x1, y1: b.y1, x2: b.x2, y2: b.y2 }; });
    state.fruits = snap.fruits.map(function (f) {
      return { id: f.id, tier: f.tier, x: f.x, y: f.y, vx: f.vx, vy: f.vy, prevVy: f.prevVy, landCd: f.landCd, spawn: f.spawn, squash: 0 };
    });
    state.queue = snap.queue.slice();
    state.queuePtr = snap.queuePtr;
    state.dropsLeft = snap.dropsLeft; state.dropsTotal = snap.dropsTotal;
    state.bonusDrops = snap.bonusDrops;
    state.orders = snap.orders.map(function (o) {
      return { tier: o.tier, n: o.n, delivered: o.delivered, done: o.done, rewarded: !!o.rewarded };
    });
    state.score = snap.score; state.status = snap.status; state.reason = snap.reason;
    state.chainCount = snap.chainCount; state.chainMax = snap.chainMax; state.chainTimer = snap.chainTimer;
    state.dangerTimer = snap.dangerTimer; state.emptyTimer = snap.emptyTimer;
    state.time = snap.time; state.acc = snap.acc; state.nextId = snap.nextId;
    state.deliveryCount = snap.deliveryCount; state.mergeCount = snap.mergeCount;
    state.dropsUsed = snap.dropsUsed;
    state.events = [];
    return state;
  }

  function stateSummary(state) {
    var next = [];
    for (var k = 0; k < 3; k++) {
      var idx = state.queuePtr + k;
      if (idx < state.queue.length) next.push(state.queue[idx]);
    }
    return {
      levelId: state.levelId, name: state.name,
      status: state.status, reason: state.reason,
      dropsLeft: state.dropsLeft, dropsTotal: state.dropsTotal, bonusDrops: state.bonusDrops,
      dropsUsed: state.dropsUsed,
      score: state.score, chainMax: state.chainMax, chain: state.chainCount,
      dangerTimer: +state.dangerTimer.toFixed(3), emptyTimer: +state.emptyTimer.toFixed(3),
      queuePtr: state.queuePtr, queueLen: state.queue.length, next: next,
      orders: state.orders.map(function (o) {
        return { tier: o.tier, n: o.n, delivered: o.delivered, done: o.done };
      }),
      fruits: state.fruits.map(function (f) {
        return { id: f.id, tier: f.tier, x: +f.x.toFixed(2), y: +f.y.toFixed(2), vx: +f.vx.toFixed(2), vy: +f.vy.toFixed(2) };
      }),
      fruitCount: state.fruits.length,
      time: +state.time.toFixed(3),
      deliveryCount: state.deliveryCount, mergeCount: state.mergeCount,
      version: 1
    };
  }

  function forceWin(state) {
    for (var i = 0; i < state.orders.length; i++) {
      state.orders[i].delivered = state.orders[i].n;
      state.orders[i].done = true;
      state.orders[i].rewarded = true;
    }
    state.dropsLeft = Math.max(state.dropsLeft, state.par.three);
    state.status = 'won';
    state.reason = null;
    state.events.push({ type: 'win', forced: true });
    return state;
  }

  function forceLose(state, reason) {
    state.status = 'lost';
    state.reason = reason === 'dropsEmpty' ? 'dropsEmpty' : 'overflow';
    state.events.push({ type: 'lose', reason: state.reason, forced: true });
    return state;
  }

  // 可见的材料缺口（失败面板用）
  function materialGap(state) {
    var out = [];
    for (var i = 0; i < state.orders.length; i++) {
      var o = state.orders[i];
      if (o.done) continue;
      out.push({
        orderIndex: i, tier: o.tier, need: o.n, delivered: o.delivered,
        missing: o.n - o.delivered,
        hint: '还缺 ' + (o.n - o.delivered) + ' 个 Lv' + o.tier + ' 合成水果'
      });
    }
    return out;
  }

  return {
    STEP: STEP, STEP_MS: STEP_MS, GRAVITY: GRAVITY, RADII: RADII, MAX_TIER: MAX_TIER,
    DANGER_Y: DANGER_Y, MERGE_SLOP: MERGE_SLOP, MAX_BONUS_DROPS: MAX_BONUS_DROPS,
    create: create, drop: drop, step: step, run: run,
    snapshot: snapshot, restore: restore, stateSummary: stateSummary,
    forceWin: forceWin, forceLose: forceLose,
    materialGap: materialGap, allOrdersDone: allOrdersDone, findOrder: findOrder,
    radius: radius
  };
});
