/* FULL CART《满单！》程序化音效 v1.0
 * 全部用 WebAudio 实时合成，无任何外部音频资源。
 * 首次用户手势后由 game.js 调用 init()/unlock() 启动。
 * 暴露 window.FullCartAudio。
 */
(function (root) {
  'use strict';

  var ctx = null;
  var master = null;
  var muted = false;
  var haptics = true;
  var noiseBuf = null;
  var lastDropAt = 0;
  var rapids = 0;

  function now() {
    return (typeof performance !== 'undefined' && performance.now) ? performance.now() : Date.now();
  }

  function makeNoise() {
    var len = Math.floor(ctx.sampleRate * 0.5);
    var buf = ctx.createBuffer(1, len, ctx.sampleRate);
    var d = buf.getChannelData(0);
    var seed = 0x2F6E2B1;
    for (var i = 0; i < len; i++) {
      seed = (seed * 1664525 + 1013904223) >>> 0;
      d[i] = (seed / 4294967296) * 2 - 1;
    }
    return buf;
  }

  function init() {
    if (ctx) {
      if (ctx.state === 'suspended') { try { ctx.resume(); } catch (e) {} }
      return ctx;
    }
    var AC = root.AudioContext || root.webkitAudioContext;
    if (!AC) return null;
    try {
      ctx = new AC();
      master = ctx.createGain();
      master.gain.value = muted ? 0 : 0.55;
      var comp = ctx.createDynamicsCompressor();
      comp.threshold.value = -18;
      comp.knee.value = 20;
      comp.ratio.value = 4;
      master.connect(comp);
      comp.connect(ctx.destination);
      noiseBuf = makeNoise();
    } catch (e) { ctx = null; }
    return ctx;
  }

  function unlocked() {
    if (!ctx) return false;
    if (ctx.state === 'suspended') { try { ctx.resume(); } catch (e) {} }
    return ctx.state === 'running';
  }

  function env(gainNode, t0, a, d, peak) {
    var g = gainNode.gain;
    g.cancelScheduledValues(t0);
    g.setValueAtTime(0.0001, t0);
    g.exponentialRampToValueAtTime(Math.max(0.0002, peak), t0 + a);
    g.exponentialRampToValueAtTime(0.0001, t0 + a + d);
  }

  // 单音：osc + 包络
  function tone(opt) {
    if (!unlocked()) return;
    var t0 = ctx.currentTime + (opt.delay || 0);
    var osc = ctx.createOscillator();
    var g = ctx.createGain();
    osc.type = opt.type || 'sine';
    osc.frequency.setValueAtTime(opt.freq, t0);
    if (opt.to) osc.frequency.exponentialRampToValueAtTime(Math.max(20, opt.to), t0 + (opt.slide || opt.dur));
    var peak = (opt.gain == null ? 0.2 : opt.gain);
    env(g, t0, opt.attack == null ? 0.004 : opt.attack, (opt.dur || 0.15), peak);
    var dest = g;
    if (opt.filter) {
      var f = ctx.createBiquadFilter();
      f.type = opt.filter;
      f.frequency.value = opt.freqCut || 1200;
      f.Q.value = opt.q || 0.8;
      g.connect(f); f.connect(master);
    } else {
      g.connect(master);
    }
    osc.connect(g);
    osc.start(t0);
    osc.stop(t0 + (opt.dur || 0.15) + 0.05);
  }

  // 噪声爆发
  function noise(opt) {
    if (!unlocked()) return;
    var t0 = ctx.currentTime + (opt.delay || 0);
    var src = ctx.createBufferSource();
    src.buffer = noiseBuf;
    var filt = ctx.createBiquadFilter();
    filt.type = opt.filter || 'bandpass';
    filt.frequency.setValueAtTime(opt.freq || 1200, t0);
    if (opt.to) filt.frequency.exponentialRampToValueAtTime(Math.max(40, opt.to), t0 + (opt.dur || 0.12));
    filt.Q.value = opt.q || 0.7;
    var g = ctx.createGain();
    env(g, t0, opt.attack == null ? 0.003 : opt.attack, opt.dur || 0.12, opt.gain == null ? 0.18 : opt.gain);
    src.connect(filt); filt.connect(g); g.connect(master);
    src.start(t0);
    src.stop(t0 + (opt.dur || 0.12) + 0.1);
  }

  // C 大调五声音阶（上行用）
  var SCALE = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5, 1174.66, 1318.51, 1567.98, 1760.0, 2093.0];
  function note(i) { return SCALE[Math.max(0, Math.min(SCALE.length - 1, i))]; }

  function haptic(ms) {
    if (!haptics) return;
    try {
      if (root.navigator && root.navigator.vibrate) root.navigator.vibrate(ms);
    } catch (e) {}
  }

  var api = {
    init: init,
    unlock: unlocked,
    isMuted: function () { return muted; },
    setMuted: function (m) {
      muted = !!m;
      if (master) master.gain.value = muted ? 0 : 0.55;
    },
    toggleMuted: function () { api.setMuted(!muted); return muted; },
    setHaptics: function (h) { haptics = !!h; },
    getHaptics: function () { return haptics; },

    /* —— 交互音效 —— */
    ui: function () {
      tone({ freq: 660, to: 880, dur: 0.07, type: 'triangle', gain: 0.09, slide: 0.06 });
    },
    drop: function () {
      // 连点递减音量 + 噪声防噪
      var t = now();
      if (t - lastDropAt < 240) rapids = Math.min(rapids + 1, 6); else rapids = 0;
      lastDropAt = t;
      var g = 0.16 / (1 + rapids * 0.45);
      noise({ freq: 2400, to: 700, dur: 0.09, q: 1.2, gain: g });
      tone({ freq: 520 - rapids * 20, to: 260, dur: 0.1, type: 'sine', gain: g * 0.7, slide: 0.09 });
      haptic(6);
    },
    land: function (power) {
      var p = Math.max(0.3, Math.min(1.6, (power || 500) / 700));
      tone({ freq: 140 * p, to: 62, dur: 0.13, type: 'sine', gain: 0.16 * p, slide: 0.12 });
      noise({ filter: 'lowpass', freq: 500, to: 160, dur: 0.1, gain: 0.1 * p });
      haptic(4);
    },
    merge: function (chain, tier) {
      var idx = (tier || 1) - 1 + (chain >= 2 ? (chain - 1) * 2 : 0);
      var f = note(idx);
      tone({ freq: f, to: f * 1.02, dur: 0.16, type: 'triangle', gain: 0.16, attack: 0.002 });
      tone({ freq: f * 2, dur: 0.2, type: 'sine', gain: 0.07, delay: 0.01 });
      noise({ filter: 'highpass', freq: 2600, dur: 0.06, gain: 0.05 });
      haptic(chain >= 2 ? 15 : 10);
    },
    chain: function (n) {
      var base = Math.min(8, (n || 2) * 2);
      for (var i = 0; i < 4; i++) {
        tone({ freq: note(base + i), dur: 0.14, type: 'triangle', gain: 0.1, delay: i * 0.055 });
      }
    },
    deliver: function (progress) {
      noise({ filter: 'bandpass', freq: 700, to: 2600, dur: 0.16, q: 0.9, gain: 0.09 });
      var f = note(2 + Math.floor((progress || 0) * 4));
      tone({ freq: f, dur: 0.18, type: 'sine', gain: 0.13, delay: 0.1 });
    },
    orderDone: function () {
      var seq = [2, 4, 7];
      for (var i = 0; i < seq.length; i++) {
        tone({ freq: note(seq[i]), dur: 0.22, type: 'triangle', gain: 0.13, delay: i * 0.07 });
      }
      noise({ filter: 'lowpass', freq: 900, dur: 0.14, gain: 0.1, delay: 0.02 });
      haptic(18);
    },
    reward: function () {
      tone({ freq: 1318.5, to: 1760, dur: 0.16, type: 'triangle', gain: 0.12, slide: 0.14 });
      tone({ freq: 2093, dur: 0.2, type: 'sine', gain: 0.07, delay: 0.08 });
    },
    pop: function (i) {
      var f = note(3 + (i || 0) % 8);
      tone({ freq: f, to: f * 1.5, dur: 0.11, type: 'sine', gain: 0.1, slide: 0.09 });
    },
    win: function () {
      var chord = [0, 4, 7, 9, 12, 16];
      for (var i = 0; i < chord.length; i++) {
        tone({ freq: note(chord[i]), dur: 0.5, type: 'triangle', gain: 0.1, delay: i * 0.09 });
      }
      noise({ filter: 'highpass', freq: 1500, dur: 0.5, gain: 0.06, delay: 0.1 });
    },
    lose: function () {
      var seq = [7, 5, 3, 1];
      for (var i = 0; i < seq.length; i++) {
        tone({ freq: note(seq[i]) / 2, dur: 0.34, type: 'sawtooth', gain: 0.07, delay: i * 0.12, filter: 'lowpass', freqCut: 900 });
      }
      tone({ freq: 84, to: 44, dur: 0.5, type: 'sine', gain: 0.16, slide: 0.45 });
      noise({ filter: 'lowpass', freq: 400, dur: 0.3, gain: 0.08 });
      haptic(30);
    },
    undo: function () {
      tone({ freq: 440, to: 220, dur: 0.14, type: 'triangle', gain: 0.1, slide: 0.12 });
      noise({ filter: 'bandpass', freq: 900, to: 300, dur: 0.12, gain: 0.06 });
    },
    error: function () {
      tone({ freq: 180, to: 140, dur: 0.12, type: 'square', gain: 0.05 });
    },
    suspend: function () {
      if (ctx && ctx.state === 'running') { try { ctx.suspend(); } catch (e) {} }
    }
  };

  root.FullCartAudio = api;
  if (typeof module === 'object' && module.exports) module.exports = api;
})(typeof self !== 'undefined' ? self : this);
