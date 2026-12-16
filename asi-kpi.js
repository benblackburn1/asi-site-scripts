/*!
 * ASI live KPI dashboards (Automation Services, Inc.), by Origin.
 * Loaded by asi-experience.js (v1.16.0+) from the same pinned commit, only on pages that carry a
 * [data-asi-kpi="<view>"] mount. The mount holds a still of the finished view; this file draws the live view in
 * its place. Views: full, tph, tons, dumps, speed (light HMI screens) and home, week (dark glass cards).
 * Every figure comes from DATA below. The data is illustrative: it is not any customer's.
 *
 * API (window.ASIKPI):
 *   mount(el)       draw the view named by el's data-asi-kpi into el; returns its controller (also el.__asiKpi)
 *   mountAll(root)  mount every [data-asi-kpi] under root (default document)
 *   replay(target)  replay a mount (element, controller or view name; a name replays every mount of that view)
 *   controller      { el, view, play(), replay(), finish(), destroy() }
 * Each mount plays once when it scrolls into view (a mount inside a hidden .asi-pane-off pane waits, finished,
 * until replayed). Reduced motion draws the finished view and nothing moves.
 *
 * CHANGELOG (newest first)
 * v1.0.1  2026-12-16  Review fixes. Panes lay out by shape (16:9, about 4:3, square): the 4:3 panes at 992-1279 and 480-767
 *                     get their own arrangements, and "Speed today" keeps at least 110 px of plot. On 16:9 panes under 430 px
 *                     tall the feeder gauge leads with C11 and C36 as figures. The tablet screen gets a square layout at
 *                     480-767. No text is cut short: one label per figure ("C2 average", "C3 average"), captions wrap.
 *                     Every non-zero hour bar shows its value and "12 PM" always keeps its label; weekday values stay in
 *                     full. "72%" in one style. The live reading stays within 709-721 and its unit no longer slides.
 *                     Muted text is 5.0:1 on white.
 * v1.0.0  2026-12-16  First release: seven views, gauges, 24-hour trends that stop at now, weekday and hourly bars,
 *                     the hourly dump list and the big total. Plays in about 1.4 s, then the tons-per-hour reading
 *                     drifts. Trend scatter comes from a fixed seed, so every load draws the same day.
 */
(function () {
  'use strict';
  if (window.ASIKPI) return;

  /* ---------- the one data set (PLAN.md). Wednesday, plant time 10:45 AM. ---------- */
  var DATA = {
    day: 'Wednesday', dayShort: 'Wed', time: '10:45 AM', now: 645,            /* minutes after midnight */
    days: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'], today: 3,
    dumps: {
      total: 58, tonsEach: 40, current: 4,                                    /* hours[4] is 10-11 AM, in progress */
      hours: [['6–7 AM', 0], ['7–8 AM', 12], ['8–9 AM', 16], ['9–10 AM', 17], ['10–11 AM', 13],
        ['11 AM–12 PM', 0], ['12–1 PM', 0], ['1–2 PM', 0], ['2–3 PM', 0], ['3–4 PM', 0], ['4–5 PM', 0], ['5–6 PM', 0]],
      axis: ['6 AM', '7', '8', '9', '10', '11', '12 PM', '1', '2', '3', '4', '5']
    },
    c2: {
      tph: 715, totalTons: 2320, start: 425,                                  /* 7:05 AM */
      gauge: { min: 0, max: 1000, red: 400, green: 600 },
      avgTph: [0, 690, 705, 632, 0, 0, 0],                                    /* Sun..Sat, while primary feeder running */
      dailyTons: [0, 6180, 6420, 2320, 0, 0, 0]
    },
    c3: { avgTph: [0, 790, 812, 745, 0, 0, 0] },                              /* while secondary feeder running */
    speed: { gauge: { min: 0, max: 100, red: 25, green: 65 }, feeder: 72, c11: 78, c36: 0 },
    /* trend shapes: drawn once from this seed, then fitted so the C2 average while running is exactly 632 TPH */
    seed: 20261216,
    trend: {
      tph: { avg: 632, ramp: 25, lo: 550, hi: 850, step: 2 },
      feeder: { on: 420, steps: [[420, 30], [424, 50], [430, 64], [437, 72]], band: [70, 78], dip: [570, 4, 35], end: 72 },
      c11: { on: 428, steps: [[428, 50], [433, 66], [440, 75]], band: [74, 80], end: 78 }
    },
    drift: 6                                                                  /* the live TPH wanders 709..721 */
  };

  var RM = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var SVGNS = 'http://www.w3.org/2000/svg';
  var FONT = '"FK Grotesk Neue","Helvetica Neue",Arial,sans-serif';
  var C = {
    slate: '#171d22', green: '#8ae14d', deep: '#5b8a1f',
    red: '#e5543d', amber: '#f2b632', band: '#8ae14d',
    redTxt: '#c23b26', amberTxt: '#9a6400', greenTxt: '#4c7a16'
  };
  var uid = 0;

  /* ---------- styles (all scoped to .ak, the view root) ---------- */
  var css = [
    '[data-asi-kpi]>img{position:absolute;left:0;top:0;width:100%;height:100%;object-fit:cover;display:block}',
    '[data-asi-kpi="full"]{aspect-ratio:16/9;height:auto}',
    '@media (min-width:480px) and (max-width:767px){[data-asi-kpi="full"]{aspect-ratio:1/1}}',
    '@media (max-width:479px){[data-asi-kpi="full"]{aspect-ratio:9/16}}',
    '.ak{position:absolute;left:0;top:0;width:100%;height:100%;overflow:hidden;border-radius:inherit;font-family:' + FONT + ';font-weight:400;line-height:1.2;text-align:left;letter-spacing:0;color:' + C.slate + ';-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;-webkit-user-select:none;user-select:none}',
    '.ak *{box-sizing:border-box;margin:0}',
    '.ak svg{display:block;overflow:visible}',
    '.ak svg text{font-family:' + FONT + '}',
    '.ak-light{background:#e8e9e5}',
    '.ak-dark{color:#fff}',
    /* header strip, like the HMI the stills came from */
    '.ak-hd{position:absolute;left:0;right:0;top:0;display:flex;align-items:center;background:' + C.slate + ';color:#fff;white-space:nowrap}',
    '.ak-mark{display:block;fill:#fff;flex:none}',
    '.ak-hd-t{font-weight:500;margin-left:10px}',
    '.ak-hd-r{margin-left:auto;display:flex;align-items:center;color:rgba(255,255,255,.66);flex:none}',
    '.ak-live{display:inline-flex;align-items:center;color:' + C.green + ';font-weight:500}',
    '.ak-dot{display:inline-block;width:6px;height:6px;border-radius:50%;background:' + C.green + ';margin-right:6px;box-shadow:0 0 0 3px rgba(138,225,77,.18)}',
    '.ak-grid{position:absolute;left:0;right:0;bottom:0;display:grid}',
    '.ak-k{position:relative;display:flex;flex-direction:column;min-width:0;min-height:0;background:#fff;border-radius:7px;box-shadow:0 0 0 1px rgba(23,29,34,.06),0 1px 2px rgba(23,29,34,.04)}',
    '.ak-dark .ak-k{background:none;box-shadow:none;border-radius:0}',
    '.ak-t{font-size:12px;font-weight:500;color:#4d555b;line-height:1.25;flex:none}',
    '.ak-dark .ak-t{color:#fff}',
    '.ak-b{position:relative;flex:1 1 auto;min-height:0}',
    '.ak-b>svg{position:absolute;left:0;top:0}',
    '.ak-n{display:inline-block;text-align:left;white-space:nowrap}',
    '.ak-li .ak-n{text-align:right}',
    '.ak-u{font-weight:500;color:#687075;white-space:nowrap}',
    '.ak-dark .ak-u{color:rgba(255,255,255,.62)}',
    '.ak-cap{font-size:12px;color:#687075;line-height:1.35}',
    '.ak-dark .ak-cap{color:rgba(255,255,255,.62)}',
    /* dump list */
    '.ak-list{position:absolute;left:0;top:0;width:100%;height:100%;display:flex;flex-direction:column}',
    '.ak-li{display:flex;align-items:center;justify-content:space-between;flex:1 1 0;min-height:0;font-size:12px;border-top:1px solid #eceeea;white-space:nowrap}',
    '.ak-li:first-child{border-top:0}',
    '.ak-li b{font-weight:500}',
    '.ak-li.is-zero b{color:#687075;font-weight:400}',
    '.ak-li.is-now span{color:' + C.slate + ';font-weight:500}',
    '.ak-li .ak-dot{width:5px;height:5px;margin:0 0 0 6px;vertical-align:1px}',
    '.ak-li-tot{font-weight:500;border-top:0;border-bottom:1px solid ' + C.slate + '}',
    '.ak-li-tot b{font-weight:700}',
    /* figures */
    '.ak-fig{display:flex;align-items:baseline;white-space:nowrap;line-height:1}',
    '.ak-fig .ak-n{font-weight:500;letter-spacing:-.01em}',
    '.ak-stats{display:flex;flex-direction:column;justify-content:center}',
    '.ak-stat+.ak-stat{margin-top:10px;padding-top:10px;border-top:1px solid #eceeea}',
    '.ak-dark .ak-stat+.ak-stat{border-top-color:rgba(255,255,255,.14)}',
    '.ak-legend{display:flex;flex-wrap:wrap;font-size:12px;color:#4d555b;white-space:nowrap;flex:none}',
    '.ak-legend span{display:inline-flex;align-items:center;margin-right:12px}',
    '.ak-legend i{display:inline-block;width:10px;height:2px;border-radius:1px;margin-right:5px}',
    '.ak-legend b{font-weight:500;color:' + C.slate + ';margin-left:4px}'
  ];
  function injectCss() {
    if (document.getElementById('asi-kpi-css')) return;
    var st = document.createElement('style'); st.id = 'asi-kpi-css';
    st.appendChild(document.createTextNode(css.join('\n')));
    (document.head || document.documentElement).appendChild(st);
  }

  /* ---------- helpers ---------- */
  function h(tag, cls, parent, text) {
    var e = document.createElement(tag); if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    if (parent) parent.appendChild(e); return e;
  }
  function s(tag, attrs, parent) {
    var e = document.createElementNS(SVGNS, tag);
    for (var k in attrs) if (attrs.hasOwnProperty(k) && attrs[k] != null) e.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(e); return e;
  }
  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
  function easeOut(t) { return 1 - Math.pow(1 - t, 3); }
  function easeInOut(t) { return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; }
  function fmt(v) { return Math.round(v).toLocaleString('en-US'); }
  function f1(v) { return Math.round(v * 10) / 10; }
  var cv = null;
  function textW(str, size, weight) {
    if (!cv) cv = document.createElement('canvas').getContext('2d');
    cv.font = (weight || 400) + ' ' + size + 'px ' + FONT;
    return cv.measureText(str).width;
  }
  /* left side bearing: how far a glyph's ink starts right of its origin */
  function bearing(ch, size, weight) {
    textW(ch, size, weight);
    var m = cv.measureText(ch);
    return m.actualBoundingBoxLeft != null ? -m.actualBoundingBoxLeft : 0;
  }
  /* size a figure's number box to its final value and align its first digit's ink with the label's ink */
  function fitNum(num, final, size, labelEl) {
    num.style.minWidth = '0'; num.textContent = final;
    num.style.minWidth = (num.offsetWidth + 1) + 'px';
    var lb = 0;
    if (labelEl && labelEl.textContent) { var cs = getComputedStyle(labelEl); lb = bearing(labelEl.textContent.charAt(0), parseFloat(cs.fontSize) || 12, cs.fontWeight || 400); }
    num.style.marginLeft = f1(lb - bearing(final.charAt(0), size, 500)) + 'px';
  }
  /* mulberry32: the same day on every load */
  function rng(seed) { return function () { seed |= 0; seed = seed + 0x6D2B79F5 | 0; var t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  function thin(ticks, span) { var t = ticks.slice(); while (t.length > 2 && span / (t.length - 1) < 22) t = t.filter(function (v, i) { return i % 2 === 0; }); return t; }
  function clockLabel(hr) { var hh = hr % 24, ap = hh < 12 ? 'AM' : 'PM', d = hh % 12 === 0 ? 12 : hh % 12; return d + ' ' + ap; }

  /* ---------- the trend series, generated once ---------- */
  var SERIES = (function () {
    var r = rng(DATA.seed), T = DATA.trend, now = DATA.now, start = DATA.c2.start, i, t;
    /* C2 TPH: flat zero until 7:05, a 25-minute climb, then normal belt-scale scatter, ending on the live reading */
    var p = T.tph, pts = [[0, 0], [start - p.step, 0]], n = 0, run = [];
    for (t = start; t <= now; t += p.step) {
      n = 0.45 * n + (r() - 0.5) * 1.15;                   /* correlated noise, like a real scale */
      var spike = r() < 0.08 ? (r() - 0.5) * 1.6 : 0;
      run.push({ t: t, ramp: t < start + p.ramp, k: (t - start) / p.ramp, n: n + spike });
    }
    var base = 660, amp = 185;
    function build() { return run.map(function (o) { var v = o.ramp ? Math.pow(o.k, 0.75) * (base + amp * o.n) * (0.85 + 0.15 * o.k) : base + amp * o.n; return [o.t, v]; }); }
    var out;
    for (i = 0; i < 6; i++) {                               /* fit: time-average while running == 632, end == 715 */
      out = build(); out[out.length - 1][1] = DATA.c2.tph;
      var sum = 0; out.forEach(function (q) { sum += q[1]; });
      base += (p.avg - sum / out.length) * out.length / run.filter(function (o) { return !o.ramp; }).length;
    }
    out = build();
    out.forEach(function (q) { if (q[0] >= start + p.ramp) q[1] = clamp(q[1], p.lo - 40, p.hi + 20); q[1] = Math.max(0, q[1]); });
    out[out.length - 1][1] = DATA.c2.tph;
    var tph = pts.concat(out);
    /* speeds: stepped lines in the 70s from 7:00, one short feeder dip at 9:30 */
    function speed(o) {
      var arr = [[0, 0], [o.on, 0]], last = 0;
      o.steps.forEach(function (st) { arr.push([st[0], last]); arr.push([st[0], st[1]]); last = st[1]; });
      t = o.steps[o.steps.length - 1][0];
      while (true) {
        t += 9 + Math.floor(r() * 22);
        if (t >= now - 6) break;
        if (o.dip && t >= o.dip[0] && t < o.dip[0] + 30 && !o.dipped) {
          o.dipped = true; t = o.dip[0];
          arr.push([t, last]); arr.push([t, o.dip[2]]); arr.push([t + o.dip[1], o.dip[2]]);
          var back = o.band[0] + Math.round(r() * (o.band[1] - o.band[0])); arr.push([t + o.dip[1], back]); last = back; t += o.dip[1]; continue;
        }
        var v = o.band[0] + Math.round(r() * (o.band[1] - o.band[0]));
        arr.push([t, last]); arr.push([t, v]); last = v;
      }
      arr.push([now - 6, last]); arr.push([now - 6, o.end]); arr.push([now, o.end]);
      return arr;
    }
    return { tph: tph, feeder: speed(T.feeder), c11: speed(T.c11), c36: [[0, 0], [now, 0]] };
  })();

  /* ---------- components. Each: { el, draw(w,h) (after layout), set(p) (0..1 entry progress), live() } ---------- */
  function card(title, theme) {
    var el = h('div', 'ak-k');
    if (title) h('p', 'ak-t', el, title);
    var body = h('div', 'ak-b', el);
    return { el: el, body: body };
  }
  function bodySize(c) { return { w: c.body.clientWidth, h: c.body.clientHeight }; }
  function newSvg(body, w, hh) { body.innerHTML = ''; return s('svg', { width: w, height: hh, viewBox: '0 0 ' + w + ' ' + hh, 'aria-hidden': 'true' }, body); }

  /* gauge: red / amber / green arc, needle from 0, value under the hub */
  function gauge(o) {
    /* o: title, g {min,max,red,green}, value() , unit, dark, fmt, pad */
    var c = card(o.title), needle, valT, R, cx, cy, cur = 0, P = 0;
    var g = o.g, dark = o.dark, tk = o.tick || function (t) { return t >= 1000 ? (t / 1000) + "K" : String(t); };
    function ang(v) { return (-120 + 240 * (clamp(v, g.min, g.max) - g.min) / (g.max - g.min)) * Math.PI / 180; }
    function pt(a, rad) { return [cx + rad * Math.sin(a), cy - rad * Math.cos(a)]; }
    function arc(a1, a2, rad) { var p1 = pt(a1, rad), p2 = pt(a2, rad); return 'M' + f1(p1[0]) + ' ' + f1(p1[1]) + 'A' + f1(rad) + ' ' + f1(rad) + ' 0 ' + (a2 - a1 > Math.PI ? 1 : 0) + ' 1 ' + f1(p2[0]) + ' ' + f1(p2[1]); }
    function zone(v) { return v < g.red ? 0 : v < g.green ? 1 : 2; }
    function labR(r, b, a, tw) { return r + b / 2 + 7 + (tw / 2) * Math.abs(Math.sin(a)) + 5 * Math.abs(Math.cos(a)); }
    c.draw = function () {
      var z = bodySize(c), w = z.w, hh = z.h; if (w < 10 || hh < 10) return;
      var lab = o.small ? 12 : 12;
      /* fit: height ~ R*1.69 + label room, width ~ 2.24R */
      var vs = fmt(o.value()), below = false, fs, us, tiny = false, B, M = 1, ex;
      /* the box of the whole gauge (arc, scale labels, value) around a hub at 0,0, for a given radius */
      function ext(r) {
        var b = clamp(r * 0.2, 5, 18), f = clamp(r * 0.3, 14, 34), u = Math.max(12, f * 0.46);
        var vw0 = o.unit === '%' ? textW(vs + '%', f, 700) : textW(vs, f, 700) + textW(o.unit, u, 500) + 4, ew = Math.max(textW(tk(g.min), 12), textW(tk(g.max), 12));
        var bl = vw0 > 1.5 * r || (!tiny && vw0 / 2 + 6 > 0.866 * r - ew / 2);
        if (bl) { f = 15; u = 12; }
        var x0 = -(r + b / 2), x1 = r + b / 2, y0 = -(r + b / 2), y1 = r * 0.5 + b / 2;
        function box(l, r2, t, bt) { x0 = Math.min(x0, l); x1 = Math.max(x1, r2); y0 = Math.min(y0, t); y1 = Math.max(y1, bt); }
        if (!tiny) {
          [[g.red, ang(g.red)], [g.green, ang(g.green)]].forEach(function (q) {
            var tw = textW(tk(q[0]), 12), rr = labR(r, b, q[1], tw), px = rr * Math.sin(q[1]), py = -rr * Math.cos(q[1]);
            box(px - tw / 2, px + tw / 2, py - 6, py + 6);
          });
          [g.min, g.max].forEach(function (v) {
            var a = ang(v), px = r * Math.sin(a), py = -r * Math.cos(a) + b / 2 + 13, tw = textW(tk(v), 12);
            box(px - tw / 2, px + tw / 2, py - 10, py + 3);
          });
        }
        var vw = vw0;
        var vy = bl ? r * 0.5 + b / 2 + (tiny ? 4 : 13) + f + 2 : r * 0.52 + f * 0.32;
        box(-vw / 2, vw / 2, vy - f * 0.75, vy + 3);
        return { x0: x0, x1: x1, y0: y0, y1: y1, b: b, f: f, u: u, bl: bl, vy: vy };
      }
      R = Math.min(w / 2, hh);
      for (var it = 0; it < 40; it++) {
        if (R < 22) tiny = true;
        ex = ext(R);
        var sc = Math.min((w - 2 * M) / (ex.x1 - ex.x0), (hh - 2 * M) / (ex.y1 - ex.y0));
        if (sc >= 1 || R <= 12) break;
        R = Math.max(12, R * Math.max(0.8, Math.min(0.995, sc)));
      }
      B = ex.b; fs = ex.f; us = ex.u; below = ex.bl;
      cx = (w - (ex.x1 - ex.x0)) / 2 - ex.x0; cy = (hh - (ex.y1 - ex.y0)) / 2 - ex.y0;
      c.box = [cx + ex.x0, cy + ex.y0, cx + ex.x1, cy + ex.y1];
      var svg = newSvg(c.body, w, hh);
      svg.setAttribute('class', 'ak-gauge');
      var gap = 0.012;
      var a0 = ang(g.min), a1 = ang(g.red), a2 = ang(g.green), a3 = ang(g.max);
      [[a0, a1 - gap, C.red], [a1 + gap, a2 - gap, C.amber], [a2 + gap, a3, C.band]].forEach(function (b) {
        s('path', { d: arc(b[0], b[1], R), fill: 'none', stroke: b[2], 'stroke-width': f1(B) }, svg);
      });
      var lc = dark ? 'rgba(255,255,255,.62)' : '#687075';
      if (!tiny) [[g.red, a1], [g.green, a2]].forEach(function (q) {
        var tw = textW(tk(q[0]), 12), p1 = pt(q[1], R + B / 2 + 1.5), p2 = pt(q[1], R + B / 2 + 5), pl = pt(q[1], labR(R, B, q[1], tw));
        s('line', { x1: f1(p1[0]), y1: f1(p1[1]), x2: f1(p2[0]), y2: f1(p2[1]), stroke: lc, 'stroke-width': 1 }, svg);
        var tx = s('text', { x: f1(pl[0]), y: f1(pl[1] + 4.2), 'font-size': lab, 'text-anchor': 'middle', fill: lc }, svg);
        tx.textContent = tk(q[0]);
      });
      var e0 = pt(a0, R), e1 = pt(a3, R);
      if (!tiny) {
        s('text', { x: f1(e0[0]), y: f1(e0[1] + B / 2 + 13), 'font-size': lab, 'text-anchor': 'middle', fill: lc }, svg).textContent = tk(g.min);
        s('text', { x: f1(e1[0]), y: f1(e1[1] + B / 2 + 13), 'font-size': lab, 'text-anchor': 'middle', fill: lc }, svg).textContent = tk(g.max);
      }
      /* needle: tapered, from the hub into the band */
      var nc = dark ? '#fff' : C.slate, L = R + B * 0.15, bw = clamp(R * 0.06, 2.2, 4);
      needle = s('g', {}, svg);
      s('path', { d: 'M' + f1(cx - bw) + ' ' + f1(cy) + 'L' + f1(cx - 0.6) + ' ' + f1(cy - L) + 'L' + f1(cx + 0.6) + ' ' + f1(cy - L) + 'L' + f1(cx + bw) + ' ' + f1(cy) + 'Z', fill: nc }, needle);
      s('circle', { cx: f1(cx), cy: f1(cy), r: f1(bw + 2.6), fill: nc }, svg);
      s('circle', { cx: f1(cx), cy: f1(cy), r: 1.6, fill: dark ? C.slate : '#fff' }, svg);
      var vy = cy + ex.vy;
      var pc = o.unit === '%', nw = textW(vs + (pc ? '%' : ''), fs, 700), ug = pc ? 0 : Math.round(fs * 0.18), uw = pc ? 0 : textW(o.unit, us, 500);
      var nx = cx - (nw + ug + uw) / 2 + nw;
      c.num = s('text', { x: f1(nx), y: f1(vy), 'text-anchor': 'end', 'font-size': f1(fs), 'font-weight': 700 }, svg);
      c.unit = s('text', { x: f1(nx + ug), y: f1(vy), 'text-anchor': 'start', 'font-size': f1(us), 'font-weight': 500, fill: lc }, svg);
      c.unit.textContent = pc ? '' : o.unit;
      paint();
    };
    function paint() {
      if (!needle) return;
      var v = o.value() * easeOut(P);
      needle.setAttribute('transform', 'rotate(' + f1(ang(v) * 180 / Math.PI) + ' ' + f1(cx) + ' ' + f1(cy) + ')');
      c.num.textContent = fmt(v) + (o.unit === '%' ? '%' : '');
      var zz = zone(o.value());
      c.num.setAttribute('fill', dark ? [C.red, C.amber, C.green][zz] : [C.redTxt, C.amberTxt, C.greenTxt][zz]);
    }
    c.set = function (p) { P = p; paint(); };
    c.live = paint;
    return c;
  }

  /* trend: thin line(s) over a 24-hour axis that stop at now */
  function trend(o) {
    /* o: title, series [{pts, color, w, fill, live}], max, ticks, tickFmt, dark, legend */
    var c = card(o.title), P = 0, clipR, nowX, x0, sx, sy, y1, lines = [], dot, dotHalo, legendEl;
    if (o.legend) {
      legendEl = h('div', 'ak-legend', null);
      o.legend.forEach(function (lg) { var sp = h('span', '', legendEl); var i = h('i', '', sp); i.style.background = lg.color; lg.name = h('em', '', sp, lg.label); lg.name.style.fontStyle = 'normal'; var b = h('b', '', sp, lg.value); lg.el = b; });
      c.el.appendChild(legendEl);
      legendEl.style.marginTop = '6px';
    }
    c.draw = function () {
      if (o.legend) {
        var lw = 0, full = 0; o.legend.forEach(function (lg) { full += 27 + textW(lg.label + ' ', 12) + textW(lg.value, 12, 500); lw += 27 + textW((lg.short || lg.label) + ' ', 12) + textW(lg.value, 12, 500); });
        var useShort = full > c.body.clientWidth; o.legend.forEach(function (lg) { lg.name.textContent = useShort && lg.short ? lg.short : lg.label; });
      }
      var z = bodySize(c), w = z.w, hh = z.h; if (w < 20 || hh < 20) return;
      var svg = newSvg(c.body, w, hh), dark = o.dark;
      var axC = dark ? 'rgba(255,255,255,.6)' : '#687075', grid = dark ? 'rgba(255,255,255,.12)' : '#eceeea', base = dark ? 'rgba(255,255,255,.28)' : '#d6d9d4';
      var ticks = thin(o.ticks, hh - 28);
      var labW = 0; ticks.forEach(function (t) { labW = Math.max(labW, textW(o.tickFmt(t), 12)); });
      x0 = Math.ceil(labW) + 8; var x1 = w - 2, y0 = 8; y1 = hh - 20;
      sx = function (m) { return x0 + (x1 - x0) * m / 1440; };
      sy = function (v) { return y1 - (y1 - y0) * v / o.max; };
      ticks.forEach(function (t) {
        var y = f1(sy(t));
        s('line', { x1: x0, x2: x1, y1: y, y2: y, stroke: t === 0 ? base : grid, 'stroke-width': 1 }, svg);
        s('text', { x: x0 - 8, y: f1(sy(t) + 4), 'text-anchor': 'end', 'font-size': 12, fill: axC }, svg).textContent = o.tickFmt(t);
      });
      /* hour labels every 3, 6 or 12 hours, whichever leaves room; a label that would touch its neighbour is skipped */
      var pw = x1 - x0, stepH = pw / 8 >= 56 ? 3 : pw / 4 >= 50 ? 6 : 12, lastEnd = -1e9;
      /* if "12 AM" (pinned to the axis start) would crowd the next label, it is the one left out */
      if (x0 - 4 + textW(clockLabel(0), 12) + 10 > sx(stepH * 60) - textW(clockLabel(stepH), 12) / 2) lastEnd = 1e9;
      for (var hr = 0; hr < 24; hr += stepH) {
        if (hr === stepH && lastEnd === 1e9) lastEnd = -1e9;
        var x = sx(hr * 60), anchor = 'middle', lab = clockLabel(hr), lw = textW(lab, 12), lx = x, left = x - lw / 2;
        if (hr > 0) s('line', { x1: f1(x), x2: f1(x), y1: y0, y2: y1, stroke: grid, 'stroke-width': 1 }, svg);
        if (left < x0 - 6) { anchor = 'start'; lx = x0 - 4; left = lx; }
        if (left < lastEnd + 10 || (hr === 0 && lastEnd === 1e9)) continue;
        lastEnd = left + lw;
        s('text', { x: f1(lx), y: hh - 4, 'text-anchor': anchor, 'font-size': 12, fill: axC }, svg).textContent = lab;
      }
      nowX = sx(DATA.now);
      var id = 'akc' + (++uid);
      var defs = s('defs', {}, svg);
      clipR = s('rect', { x: 0, y: 0, width: 0, height: hh }, s('clipPath', { id: id }, defs));
      var gpl = s('g', { 'clip-path': 'url(#' + id + ')' }, svg);
      lines = [];
      o.series.forEach(function (se) {
        var fillP = null;
        if (se.fill) {
          var gid = 'akg' + (++uid), lg = s('linearGradient', { id: gid, x1: 0, x2: 0, y1: 0, y2: 1 }, defs);
          s('stop', { offset: 0, 'stop-color': se.color, 'stop-opacity': se.fill }, lg); s('stop', { offset: 1, 'stop-color': se.color, 'stop-opacity': 0 }, lg);
          fillP = s('path', { fill: 'url(#' + gid + ')' }, gpl);
        }
        var lp = s('path', { fill: 'none', stroke: se.color, 'stroke-width': se.w || 1.5, 'stroke-linejoin': 'round', 'stroke-linecap': 'round' }, gpl);
        lines.push({ se: se, line: lp, fill: fillP });
      });
      /* now: a dashed rule and the time */
      s('line', { x1: f1(nowX), x2: f1(nowX), y1: y0, y2: y1, stroke: dark ? 'rgba(255,255,255,.4)' : '#9aa1a5', 'stroke-width': 1, 'stroke-dasharray': '2 3' }, svg);
      var nl = 'Now', nw = textW(nl, 12, 500);
      c.nowTag = s('text', { x: f1(nowX + 13), y: y0 + 4, 'font-size': 12, 'font-weight': 500, fill: dark ? '#fff' : C.slate }, svg); c.nowTag.textContent = nl;
      if (nowX + 13 + nw > x1) { c.nowTag.setAttribute('x', f1(nowX - 13)); c.nowTag.setAttribute('text-anchor', 'end'); }
      var ls = o.series[0];
      dotHalo = s('circle', { r: 6, fill: ls.color, 'fill-opacity': 0.2 }, svg);
      dot = s('circle', { r: 3, fill: ls.color, stroke: dark ? 'none' : '#fff', 'stroke-width': 1.5 }, svg);
      paintLines(); paint();
    };
    function pathOf(pts, step) {
      var d = '';
      for (var i = 0; i < pts.length; i++) d += (i ? 'L' : 'M') + f1(sx(pts[i][0])) + ' ' + f1(sy(pts[i][1]));
      return d;
    }
    function paintLines() {
      lines.forEach(function (L) {
        var pts = L.se.pts;
        if (L.se.live) { pts = pts.slice(0, -1); pts.push([DATA.now, L.se.live()]); }
        var d = pathOf(pts);
        L.line.setAttribute('d', d);
        if (L.fill) L.fill.setAttribute('d', d + 'L' + f1(sx(pts[pts.length - 1][0])) + ' ' + f1(y1) + 'L' + f1(sx(pts[0][0])) + ' ' + f1(y1) + 'Z');
        L.last = pts[pts.length - 1];
      });
    }
    function paint() {
      if (!clipR) return;
      /* the quiet night hours pass quickly; most of the time goes to the running part of the day */
      var sx0 = sx(DATA.c2.start - 20), cw = P < 0.22 ? x0 + (sx0 - x0) * (P / 0.22) : sx0 + (nowX - sx0) * easeOut((P - 0.22) / 0.78);
      clipR.setAttribute('width', f1(Math.max(0, cw) + 4));
      var L0 = lines[0], show = P >= 1 ? 1 : clamp((P - 0.85) / 0.15, 0, 1);
      var y = sy(L0.last[1]);
      dot.setAttribute('cx', f1(nowX)); dot.setAttribute('cy', f1(y)); dotHalo.setAttribute('cx', f1(nowX)); dotHalo.setAttribute('cy', f1(y));
      dot.setAttribute('opacity', show); dotHalo.setAttribute('opacity', show);
      c.nowTag.setAttribute('opacity', show);
      if (o.legend) o.legend.forEach(function (lg) { lg.el.textContent = lg.value; });
    }
    c.set = function (p) { P = p; paint(); };
    c.live = function () { if (!clipR) return; paintLines(); paint(); };
    return c;
  }

  /* bars: weekday or hourly, one colour, the current one highlighted */
  function bars(o) {
    /* o: title, cats, vals, max, ticks, tickFmt, hi (index), dark, valueLabels, future (index after which empty), track */
    var c = card(o.title), P = 0, rects = [], vlabels = [], geom;
    c.draw = function () {
      var z = bodySize(c), w = z.w, hh = z.h; if (w < 20 || hh < 20) return;
      var svg = newSvg(c.body, w, hh), dark = o.dark, n = o.cats.length;
      var axC = dark ? 'rgba(255,255,255,.62)' : '#687075', grid = dark ? 'rgba(255,255,255,.12)' : '#eceeea', base = dark ? 'rgba(255,255,255,.3)' : '#d6d9d4';
      var ticks = o.ticks ? thin(o.ticks, hh - 40) : null;
      if (ticks && o.valueLabels && (w - 50) / o.cats.length < 44) ticks = null;
      var labW = 0; if (ticks) ticks.forEach(function (t) { labW = Math.max(labW, textW(o.tickFmt(t), 12)); });
      var x0 = ticks ? Math.ceil(labW) + 10 : 0, x1 = w, y0 = o.valueLabels ? 20 : 6, y1 = hh - 20;
      var slot = (x1 - x0) / n, bw = Math.min(slot * (o.barRatio || 0.56), o.barMax || 46);
      var sy = function (v) { return y1 - (y1 - y0) * v / o.max; };
      if (ticks) ticks.forEach(function (t) {
        var y = f1(sy(t));
        s('line', { x1: x0, x2: x1, y1: y, y2: y, stroke: t === 0 ? base : grid, 'stroke-width': 1 }, svg);
        s('text', { x: x0 - 10, y: f1(sy(t) + 4), 'text-anchor': 'end', 'font-size': 12, fill: axC }, svg).textContent = o.tickFmt(t);
      });
      else s('line', { x1: x0, x2: x1, y1: y1, y2: y1, stroke: base, 'stroke-width': 1 }, svg);
      rects = []; vlabels = []; var cand = [];
      for (var i = 0; i < n; i++) {
        var cx = x0 + slot * (i + 0.5), isHi = i === o.hi;
        if (o.track) s('rect', { x: f1(cx - bw / 2), y: f1(y0), width: f1(bw), height: f1(y1 - y0), rx: Math.min(3, bw / 4), fill: dark ? 'rgba(0,0,0,.26)' : '#f1f2ef' }, svg);
        var col = isHi ? o.hiColor : o.color;
        rects.push({ el: s('path', { fill: col }, svg), cx: cx, v: o.vals[i] });
        var lab = s('text', { x: f1(cx), y: hh - 4, 'text-anchor': 'middle', 'font-size': 12, 'font-weight': isHi ? 700 : 400, fill: isHi ? (dark ? C.green : C.slate) : axC }, svg);
        lab.textContent = slot < 34 && n === 7 ? o.cats[i].charAt(0) : o.cats[i];
        cand.push({ el: lab, i: i, x: cx, w: textW(lab.textContent, 12, isHi ? 700 : 400), pr: isHi ? 0 : (i === 0 || /^12 PM/.test(o.cats[i])) ? 1 : 2 + (i % 2) });
        if (o.valueLabels && o.vals[i] > 0) {
          var vl = s('text', { x: f1(cx), 'text-anchor': 'middle', 'font-size': 12, 'font-weight': isHi ? 700 : 500, fill: dark ? '#fff' : C.slate }, svg);
          var vv = o.vals[i], full = o.valueFmt ? o.valueFmt(vv) : fmt(vv);
          /* thousands only if the full figure cannot keep 3 px from its neighbour */
          vl.textContent = !o.fullValues && vv >= 1000 && textW(full, 12, 700) + 3 > slot ? (Math.round(vv / 100) / 10) + 'K' : full;
          vlabels.push({ el: vl, i: i });
        }
      }
      /* axis labels by priority; a label that would come within 6 px of a placed one is left out */
      var placed = [];
      cand.sort(function (a, b) { return a.pr - b.pr || a.i - b.i; }).forEach(function (cd) {
        if (!cd.el.textContent) return;
        var l = cd.x - cd.w / 2, r = cd.x + cd.w / 2, ok = true;
        placed.forEach(function (pl) { if (l < pl[1] + 9 && r > pl[0] - 9) ok = false; });
        if (ok) placed.push([l, r]); else { cd.el.textContent = ''; cd.cut = true; }
      });
      /* odd hours all or none, so the axis keeps an even rhythm */
      if (cand.some(function (cd) { return cd.pr === 3 && cd.cut; })) cand.forEach(function (cd) { if (cd.pr === 3) cd.el.textContent = ''; });
      geom = { sy: sy, bw: bw, y1: y1, n: n };
      paint();
    };
    function paint() {
      if (!geom) return;
      var n = geom.n, st = n > 8 ? 0.045 : 0.08, span = 1 - st * (n - 1);
      rects.forEach(function (r, i) {
        var pi = easeOut(clamp((P - i * st) / span, 0, 1)), v = r.v * pi, top = geom.sy(v), x = r.cx - geom.bw / 2, bw = geom.bw, hgt = geom.y1 - top;
        var rr = Math.min(3, bw / 4, hgt);
        r.el.setAttribute('d', hgt <= 0.01 ? '' : 'M' + f1(x) + ' ' + f1(geom.y1) + 'V' + f1(top + rr) + 'Q' + f1(x) + ' ' + f1(top) + ' ' + f1(x + rr) + ' ' + f1(top) + 'H' + f1(x + bw - rr) + 'Q' + f1(x + bw) + ' ' + f1(top) + ' ' + f1(x + bw) + ' ' + f1(top + rr) + 'V' + f1(geom.y1) + 'Z');
        r.pi = pi; r.top = top;
      });
      vlabels.forEach(function (vl) { var r = rects[vl.i]; vl.el.setAttribute('y', f1(r.top - 6)); vl.el.setAttribute('opacity', clamp((r.pi - 0.6) / 0.4, 0, 1)); });
    }
    c.set = function (p) { P = p; paint(); };
    return c;
  }

  /* a big figure that counts up: number + unit, optional caption */
  function figure(o) {
    /* o: title, value(), unit, size, cap, dark, align */
    var c = card(o.title), P = 0;
    c.body.style.display = 'flex'; c.body.style.flexDirection = 'column'; c.body.style.justifyContent = o.valign || 'center';
    var pc = o.unit === '%', fig = h('div', 'ak-fig', c.body), num = h('span', 'ak-n', fig), unit = o.unit && !pc ? h('span', 'ak-u', fig, o.unit) : null;
    var cap = null;
    if (o.cap) { cap = h('p', 'ak-cap', c.body); [].concat(o.cap).forEach(function (line, i) { if (i) cap.appendChild(document.createElement('br')); cap.appendChild(document.createTextNode(line)); }); }
    if (o.side) { c.body.style.flexDirection = 'row'; c.body.style.alignItems = 'flex-end'; c.body.style.justifyContent = 'space-between'; if (cap) { cap.style.textAlign = 'right'; cap.style.marginLeft = '12px'; } }
    c.draw = function () {
      var z = bodySize(c), size = typeof o.size === 'function' ? o.size(z.w, z.h) : o.size;
      num.style.fontSize = size + 'px';
      if (unit) { unit.style.fontSize = Math.max(12, Math.round(size * 0.4)) + 'px'; unit.style.marginLeft = Math.round(size * 0.14) + 'px'; }
      if (cap && !o.side) cap.style.marginTop = Math.round(Math.max(6, size * 0.2)) + 'px';
      fitNum(num, fmt(o.value()) + (pc ? '%' : ''), size, c.el.querySelector('.ak-t'));
      paint();
    };
    function paint() { num.textContent = fmt(o.value() * easeOut(P)) + (pc ? '%' : ''); }
    c.set = function (p) { P = p; paint(); };
    c.live = paint;
    return c;
  }

  /* stacked small figures (label over value) */
  function stats(o) {
    var c = card(o.title), P = 0, rows = [];
    c.body.className += ' ak-stats';
    o.items.forEach(function (it) {
      var r = h('div', 'ak-stat', c.body);
      var lab = h('p', 'ak-cap', r, it.label);
      var fig = h('div', 'ak-fig', r); var n = h('span', 'ak-n', fig); var u = h('span', 'ak-u', fig, it.unit === '%' ? '' : it.unit);
      rows.push({ it: it, n: n, u: u, fig: fig, lab: lab });
    });
    c.draw = function () {
      var z = bodySize(c), size = typeof o.size === 'function' ? o.size(z.w, z.h) : o.size;
      rows.forEach(function (r) {
        r.n.style.fontSize = size + 'px'; r.u.style.fontSize = Math.max(12, Math.round(size * 0.46)) + 'px'; r.u.style.marginLeft = Math.round(size * 0.16) + 'px';
        r.fig.style.marginTop = '4px';
        fitNum(r.n, fmt(r.it.value()) + (r.it.unit === '%' ? '%' : ''), size, r.lab);
      });
      paint();
    };
    function paint() { rows.forEach(function (r) { r.n.textContent = fmt(r.it.value() * easeOut(P)) + (r.it.unit === '%' ? '%' : ''); }); }
    c.set = function (p) { P = p; paint(); };
    c.live = paint;
    return c;
  }

  /* the hour-by-hour dump list, filling top to bottom */
  function dumpList(o) {
    var c = card(o.title), P = 0, rows = [];
    var list = h('div', 'ak-list', c.body), D = DATA.dumps;
    var tot = h('div', 'ak-li ak-li-tot', list); h('span', '', tot, 'Total dumps'); var tn = h('b', 'ak-n', tot);
    var hrs = D.hours.slice(0, o.rows || D.hours.length);
    hrs.forEach(function (hr, i) {
      var r = h('div', 'ak-li' + (hr[1] ? '' : ' is-zero') + (i === D.current ? ' is-now' : ''), list);
      var l = h('span', '', r, hr[0]); if (i === D.current) h('i', 'ak-dot', l);
      rows.push({ el: r, n: h('b', 'ak-n', r), v: hr[1] });
    });
    c.draw = function () { paint(); };
    function paint() {
      var n = rows.length;
      tn.textContent = fmt(D.total * easeOut(clamp(P / 0.7, 0, 1)));
      rows.forEach(function (r, i) {
        var pi = clamp((P - i * (0.55 / n)) / 0.45, 0, 1);
        r.el.style.opacity = 0.15 + 0.85 * pi;
        r.n.textContent = fmt(r.v * easeOut(pi));
      });
    }
    c.set = function (p) { P = p; paint(); };
    return c;
  }

  /* gauge + stats side by side in one card */
  function gaugeWith(o) {
    var c = card(o.title);
    c.body.style.display = 'flex';
    var gg = gauge({ g: o.g, value: o.value, unit: o.unit, dark: o.dark, tick: o.tick }), st = stats({ items: o.items, size: o.size });
    gg.body.style.flex = '1 1 auto'; c.body.appendChild(gg.body);
    st.body.style.flex = '0 0 ' + (o.split || 44) + '%'; st.body.style.paddingLeft = '10px'; c.body.appendChild(st.body);
    c.draw = function () { gg.draw(); st.draw(); };
    c.set = function (p) { gg.set(p); st.set(p); };
    c.live = function () { gg.live(); st.live(); };
    return c;
  }

  /* ---------- views: each returns a layout for the given size ---------- */
  var MARK = '<svg class="ak-mark" viewBox="15.9 18.5 58.4 23.1" aria-hidden="true"><path d="M42.84 35.7086H61.1921V32.9475H49.1946C46.8786 32.9475 44.6934 31.8741 43.2777 30.0411L43.1837 29.9194C42.2339 28.6894 41.7186 27.1793 41.7186 25.6252C41.7186 24.0856 42.2339 22.5761 43.1677 21.3519C44.5185 19.5812 46.6323 18.5234 48.8595 18.5234H65.402V24.4337H47.0499V27.0372H59.0474C61.3634 27.0372 63.5486 28.1106 64.9642 29.9436L65.0099 30.0026C65.9911 31.2732 66.5234 32.8532 66.5234 34.4585C66.5234 36.0236 66.0093 37.5646 65.0601 38.8089C63.7093 40.5797 61.6097 41.6188 59.3825 41.6188H42.84V35.7086Z"/><path d="M67.9332 41.6189H74.2795V18.5235H67.9332V41.6189Z"/><path fill-rule="evenodd" d="M33.9626 41.6189H40.3089V27.4949C40.3089 22.5401 36.2922 18.5235 31.3375 18.5235H24.8933C19.9385 18.5235 15.9219 22.5401 15.9219 27.4949V41.6189H22.2682V32.964L33.9626 32.964V41.6189ZM33.9626 27.1784L22.2682 27.1784V24.413H33.9626V27.1784Z"/></svg>';

  var live = { tph: DATA.c2.tph };
  function tphNow() { return live.tph; }
  function k(v) { return function () { return v; }; }
  var TPH_TICKS = [0, 250, 500, 750, 1000], SPD_TICKS = [0, 25, 50, 75, 100];
  function pct(v) { return v + '%'; }

  function tphTrend(title, dark) {
    return trend({ title: title, max: 1000, ticks: dark ? [0, 500, 1000] : TPH_TICKS, tickFmt: fmt, dark: dark,
      series: [{ pts: SERIES.tph, color: dark ? C.green : C.deep, w: 1.4, fill: dark ? 0.22 : 0.14, live: tphNow }] });
  }
  function speedTrend(title, legend, compact) {
    var S = DATA.speed;
    return trend({ title: title, max: 100, ticks: compact ? [0, 50, 100] : SPD_TICKS, tickFmt: pct,
      series: [{ pts: SERIES.feeder, color: C.slate, w: 1.5 }, { pts: SERIES.c11, color: '#6fb33a', w: 1.5 }, { pts: SERIES.c36, color: '#b4b9bc', w: 1.5 }],
      legend: legend ? [{ label: 'Primary feeder', short: 'Feeder', color: C.slate, value: S.feeder + '%' }, { label: 'C11', color: '#6fb33a', value: S.c11 + '%' }, { label: 'C36', color: '#b4b9bc', value: S.c36 + '%' }] : null });
  }
  function speedGauge(title, v) { return gauge({ title: title, g: DATA.speed.gauge, value: k(v), unit: '%', tick: function (t) { return String(t); } }); }
  function tphGauge(title, dark) { return gauge({ title: title, g: DATA.c2.gauge, value: tphNow, unit: 'TPH', dark: dark, tick: function (t) { return t >= 1000 ? '1K' : String(t); } }); }
  function weekBars(title, vals, max, ticks, opts) {
    opts = opts || {};
    return bars({ title: title, cats: DATA.days, vals: vals, max: max, ticks: ticks, tickFmt: fmt, hi: DATA.today, valueLabels: opts.valueLabels !== false,
      color: opts.dark ? 'rgba(138,225,77,.42)' : '#c5ccbf', hiColor: opts.dark ? C.green : C.deep, dark: opts.dark, track: opts.track, barMax: opts.barMax || 40, fullValues: opts.fullValues, barRatio: opts.barRatio });
  }
  function hourBars(title, compact) {
    var D = DATA.dumps, n = D.hours.length;
    return bars({ title: title, cats: D.axis, vals: D.hours.map(function (x) { return x[1]; }), max: 20, ticks: compact ? null : [0, 5, 10, 15, 20], tickFmt: fmt,
      hi: D.current, valueLabels: true, color: '#c5ccbf', hiColor: C.deep, barMax: 30, barRatio: 0.62 });
  }
  function totalFig(title, cap, sizeFn) { return figure({ title: title, value: k(DATA.c2.totalTons), unit: 'Tons', size: sizeFn, cap: cap }); }

  /* pane shapes: mini (a 16:9 phone pane), square (phones), mid (about 4:3), wide (16:9) */
  function shape(W, H) { var r = H / W; return H < 230 ? 'mini' : r >= 0.9 ? 'square' : r > 0.62 ? 'mid' : 'wide'; }

  /* layout: { theme, header (title or null), pad, gap, cols, rows, areas, items: [[area, comp]] } */
  var VIEWS = {
    full: function (W, H) {
      /* large phones and small tablets: a square screen, gauge beside its trend */
      if (W >= 400 && H / W >= 0.8 && H / W < 1.3) return { theme: 'light', header: 'Production', cols: '1fr 1.2fr', rows: '1.25fr 76px 1fr',
        areas: '"tph trend" "tot dumps" "spd spd"',
        items: [
          ['tph', tphGauge('C2 tons per hour')],
          ['trend', tphTrend('C2 tons per hour, today')],
          ['tot', totalFig('Total tons', null, function () { return 24; })],
          ['dumps', figure({ title: 'Dumps today', value: k(DATA.dumps.total), size: function () { return 24; } })],
          ['spd', speedTrend('Feeder and belt speed', true, true)]
        ] };
      if (W >= 560 && W < 720) return { theme: 'light', header: 'Production', cols: Math.round(clamp(W * 0.23, 132, 160)) + 'px 1fr 1.5fr', rows: '1.25fr 1fr',
        areas: '"dumps tph trend" "dumps tot spd"',
        items: [
          ['dumps', dumpList({ title: 'Dump count' })],
          ['tph', tphGauge('C2 tons per hour')],
          ['tot', totalFig('C2 total tons', ['Today since 7:05 AM', DATA.dumps.total + ' dumps'], function (w) { return clamp(Math.round(w * 0.2), 22, 36); })],
          ['trend', tphTrend('C2 tons per hour, today')],
          ['spd', speedTrend('Feeder and belt speed', true, true)]
        ] };
      /* 2:1 (the menu preview): the headline gauge and the total, each beside a trend */
      if (W >= 720 && H / W < 0.53) return { theme: 'light', header: 'Production', cols: Math.round(clamp(W * 0.21, 132, 176)) + 'px 1fr 1.05fr', rows: '1.12fr 1fr',
        areas: '"dumps tph trend" "dumps tot spd"',
        items: [
          ['dumps', dumpList({ title: 'Dump count' })],
          ['tph', gaugeWith({ title: 'C2 tons per hour', g: DATA.c2.gauge, value: tphNow, unit: 'TPH', size: 18, split: 40,
            items: [{ label: 'C2 average', value: k(DATA.c2.avgTph[DATA.today]), unit: 'TPH' }, { label: 'C3 average', value: k(DATA.c3.avgTph[DATA.today]), unit: 'TPH' }] })],
          ['tot', totalFig('C2 total tons', ['Today since 7:05 AM', DATA.dumps.total + ' dumps'], function () { return 40; })],
          ['trend', tphTrend('C2 tons per hour, today')],
          ['spd', speedTrend('Feeder and belt speed', true, true)]
        ] };
      if (W >= 560) {
        var col1 = Math.round(clamp(W * 0.21, 132, 176));
        return { theme: 'light', header: 'Production', cols: col1 + 'px 1fr 1fr 2.15fr', rows: '1fr 1.24fr 64px',
          areas: '"dumps feeder c11 spd" "dumps tph tph trend" "dumps tot tot trend"',
          items: [
            ['dumps', dumpList({ title: 'Dump count' })],
            ['feeder', speedGauge('Primary feeder', DATA.speed.feeder)],
            ['c11', speedGauge('C11 speed', DATA.speed.c11)],
            ['spd', speedTrend('Feeder and belt speed', true, true)],
            ['tph', gaugeWith({ title: 'C2 tons per hour', g: DATA.c2.gauge, value: tphNow, unit: 'TPH', size: 18, split: 42,
              items: [{ label: 'C2 average', value: k(DATA.c2.avgTph[DATA.today]), unit: 'TPH' }, { label: 'C3 average', value: k(DATA.c3.avgTph[DATA.today]), unit: 'TPH' }] })],
            ['tot', totalFig('C2 total tons', null, function (w, hh) { return clamp(Math.round(hh * 0.78), 22, 38); })],
            ['trend', tphTrend('C2 tons per hour')]
          ] };
      }
      /* phones: fewer, larger cards on a tall screen; the smallest phones drop the speed trend */
      if (W < 280) return { theme: 'light', header: 'Production', cols: '1fr 1fr', rows: '1.35fr 64px 1fr',
        areas: '"tph tph" "tot dumps" "trend trend"',
        items: [
          ['tph', tphGauge('C2 tons per hour')],
          ['tot', totalFig('Total tons', null, function () { return 18; })],
          ['dumps', figure({ title: 'Dumps today', value: k(DATA.dumps.total), size: function () { return 18; } })],
          ['trend', tphTrend('C2 tons per hour, today')]
        ] };
      return { theme: 'light', header: 'Production', cols: '1fr 1fr', rows: '1.25fr 72px 1fr 1fr',
        areas: '"tph tph" "tot dumps" "trend trend" "spd spd"',
        items: [
          ['tph', tphGauge('C2 tons per hour')],
          ['tot', totalFig('Total tons', null, function (w) { return clamp(Math.round(w * 0.16), 18, 26); })],
          ['dumps', figure({ title: 'Dumps today', value: k(DATA.dumps.total), size: function (w) { return clamp(Math.round(w * 0.16), 18, 26); } })],
          ['trend', tphTrend('C2 tons per hour, today')],
          ['spd', speedTrend('Feeder and belt speed', false, true)]
        ] };
    },
    tph: function (W, H) {
      var sh = shape(W, H);
      var avg = { label: 'C2 average', value: k(DATA.c2.avgTph[DATA.today]), unit: 'TPH' },
        avg3 = { label: 'C3 average', value: k(DATA.c3.avgTph[DATA.today]), unit: 'TPH' };
      if (sh === 'mini') return { theme: 'light', header: null, cols: '0.9fr 1.5fr', rows: '1fr', areas: '"g t"',
        items: [['g', tphGauge('C2 tons per hour')], ['t', tphTrend('Today', false)]] };
      if (sh === 'square' && W < 300) return { theme: 'light', header: 'Tons per hour', cols: '1fr', rows: '1fr 58px', areas: '"g" "a"',
        items: [['g', tphGauge('C2 tons per hour')], ['a', figure({ title: 'C2 average', value: avg.value, unit: 'TPH', size: function () { return 20; } })]] };
      if (sh === 'square') return { theme: 'light', header: 'Tons per hour', cols: '1fr', rows: '1.4fr 1fr', areas: '"g" "t"',
        items: [['g', gaugeWith({ title: 'C2 tons per hour', g: DATA.c2.gauge, value: tphNow, unit: 'TPH', size: 18, split: 46, items: [avg, avg3] })], ['t', tphTrend('C2 tons per hour, today')]] };
      if (sh === 'mid') return { theme: 'light', header: 'Tons per hour', cols: '1.25fr 1fr', rows: '1.1fr 1fr', areas: '"g a" "t t"',
        items: [['g', tphGauge('C2 tons per hour')], ['a', stats({ items: [avg, avg3], size: function (w, hh) { return clamp(Math.round(Math.min(w * 0.15, hh * 0.2)), 18, 30); } })], ['t', tphTrend('C2 tons per hour, today')]] };
      return { theme: 'light', header: 'Tons per hour', cols: '0.92fr 2fr', rows: '1.8fr 1fr', areas: '"g t" "a t"',
        items: [['g', tphGauge('C2 tons per hour')], ['a', stats({ items: [avg, avg3], size: function (w, hh) { return clamp(Math.round(hh * 0.17), 16, 24); } })], ['t', tphTrend('C2 tons per hour, today')]] };
    },
    tons: function (W, H) {
      var sh = shape(W, H);
      var daily = function (compact) { return weekBars('C2 daily total tons', DATA.c2.dailyTons, 7000, compact ? null : [0, 2000, 4000, 6000], { barMax: 40 }); };
      var avgBars = function () { return weekBars('C2 average TPH, by day', DATA.c2.avgTph, 1000, [0, 250, 500, 750], { barMax: 40 }); };
      var cap = ['Today since 7:05 AM', DATA.dumps.total + ' dumps'];
      if (sh === 'mini') return { theme: 'light', header: null, cols: '0.8fr 1.5fr', rows: '1fr', areas: '"n b"',
        items: [['n', totalFig('Total tons', null, function (w) { return clamp(Math.round(w * 0.2), 18, 30); })], ['b', daily(true)]] };
      if (sh === 'square') return { theme: 'light', header: 'Total tons', cols: '1fr', rows: '96px 1fr', areas: '"n" "b"',
        items: [['n', figure({ title: 'C2 total tons', value: k(DATA.c2.totalTons), unit: 'Tons', cap: W < 340 ? cap.join(', ') : cap, side: W >= 340, size: function (w) { return clamp(Math.round(w * 0.12), 24, 30); } })], ['b', daily(false)]] };
      if (sh === 'mid') {
        var three = H >= 500;
        return { theme: 'light', header: 'Total tons', cols: '1fr', rows: three ? '88px 1fr 1fr' : '88px 1fr', areas: three ? '"n" "b" "a"' : '"n" "b"',
          items: [['n', figure({ title: 'C2 total tons', value: k(DATA.c2.totalTons), unit: 'Tons', cap: cap, side: true, size: function (w, hh) { return clamp(Math.round(hh * 0.62), 26, 40); } })], ['b', daily(false)]].concat(three ? [['a', avgBars()]] : []) };
      }
      return { theme: 'light', header: 'Total tons', cols: '0.9fr 2fr', rows: '1fr 1fr', areas: '"n b" "n a"',
        items: [['n', totalFig('C2 total tons', cap, function (w) { return clamp(Math.round(w * 0.25), 28, 64); })], ['b', daily(false)], ['a', avgBars()]] };
    },
    dumps: function (W, H) {
      var sh = shape(W, H);
      var fig = function (size, mini) { return figure({ title: mini ? 'Dumps' : 'Total dumps today', value: k(DATA.dumps.total), size: size, cap: mini ? null : 'About ' + DATA.dumps.tonsEach + ' tons each' }); };
      if (sh === 'mini') return { theme: 'light', header: null, cols: '0.7fr 1.6fr', rows: '1fr', areas: '"n b"',
        items: [['n', fig(function (w) { return clamp(Math.round(w * 0.28), 20, 34); }, true)], ['b', hourBars('Dumps by hour', true)]] };
      if (sh === 'square' || (sh === 'mid' && H < 380)) return { theme: 'light', header: 'Dump count', cols: '1fr', rows: '84px 1fr', areas: '"n" "b"',
        items: [['n', fig(function () { return 32; })], ['b', hourBars('Dumps by hour', true)]] };
      return { theme: 'light', header: 'Dump count', cols: 'minmax(0,0.78fr) minmax(0,1.55fr)', rows: '104px 1fr', areas: '"l n" "l b"',
        items: [['l', dumpList({ title: 'Hour by hour' })], ['n', fig(function () { return 34; })], ['b', hourBars('Dumps by hour', false)]] };
    },
    speed: function (W, H) {
      var S = DATA.speed, sh = shape(W, H);
      var sm = sh === 'square' || sh === 'mini';
      var gs = [['a', speedGauge(sm ? 'Feeder' : 'Primary feeder', S.feeder)], ['b', speedGauge(sm ? 'C11' : 'C11 speed', S.c11)], ['c', speedGauge(sm ? 'C36' : 'C36 speed', S.c36)]];
      var others = [{ label: 'C11 speed', value: k(S.c11), unit: '%' }, { label: 'C36 speed, stopped', value: k(S.c36), unit: '%' }];
      var side = function () { return gaugeWith({ title: 'Primary feeder', g: S.gauge, value: k(S.feeder), unit: '%', tick: String, size: 18, split: 42,
        items: [{ label: 'C11', value: k(S.c11), unit: '%' }, { label: 'C36, stopped', value: k(S.c36), unit: '%' }] }); };
      if (sh === 'mini' && W < 300) return { theme: 'light', header: null, cols: '1fr', rows: '1fr', areas: '"a"', items: [['a', side()]] };
      if (sh === 'mini') return { theme: 'light', header: null, cols: '1fr 1fr 1fr', rows: '1fr', areas: '"a b c"', items: gs };
      if (sh === 'square' && W < 300) return { theme: 'light', header: 'Feeder and belt speed', cols: '1fr', rows: '1fr', areas: '"a"', items: [['a', side()]] };
      if (sh === 'square') return { theme: 'light', header: 'Feeder and belt speed', cols: '1fr 1fr 1fr', rows: '0.85fr 1fr', areas: '"a b c" "t t t"',
        items: gs.concat([['t', speedTrend('Speed today', false, true)]]) };
      /* about 4:3: the trend keeps at least 110 px of plot; on short panes the feeder gauge leads and C11 / C36 are figures */
      if (sh === 'mid' && H >= 400) return { theme: 'light', header: 'Feeder and belt speed', cols: '1fr 1fr 1fr', rows: 'minmax(0,1fr) 206px', areas: '"a b c" "t t t"',
        items: gs.concat([['t', speedTrend('Speed today', true, false)]]) };
      if (sh === 'mid') return { theme: 'light', header: 'Feeder and belt speed', cols: '1fr 1.45fr', rows: '1.25fr 1fr', areas: '"a t" "s t"',
        items: [['a', speedGauge('Primary feeder', S.feeder)], ['s', stats({ items: others, size: function () { return 20; } })], ['t', speedTrend('Speed today', true, true)]] };
      /* 16:9: three gauges over a 206 px trend when the pane is tall enough, else the feeder leads and the trend runs full height */
      if (H >= 430) return { theme: 'light', header: 'Feeder and belt speed', cols: '1fr 1fr 1fr', rows: 'minmax(0,1fr) 206px', areas: '"a b c" "t t t"',
        items: gs.concat([['t', speedTrend('Speed today', true, false)]]) };
      return { theme: 'light', header: 'Feeder and belt speed', cols: '1fr 1.7fr', rows: '1.3fr 1fr', areas: '"a t" "s t"',
        items: [['a', speedGauge('Primary feeder', S.feeder)], ['s', stats({ items: others, size: function () { return 20; } })], ['t', speedTrend('Speed today', true, false)]] };
    },
    home: function (W, H) {
      var narrow = W < 400;
      return { theme: 'dark', title: 'C2 tons per hour', sub: 'Live from the belt scale', pad: narrow ? [16, 16, 14] : [16, 22, 16],
        cols: narrow ? '1fr 0.8fr' : '1.05fr 1fr', rows: '1.15fr 1fr', areas: '"g s" "t t"',
        items: [['g', tphGauge(null, true)],
          ['s', stats({ items: [{ label: 'Total tons today', value: k(DATA.c2.totalTons), unit: 'Tons' }, { label: 'Total dumps today', value: k(DATA.dumps.total), unit: 'Dumps' }], size: function (w, hh) { return clamp(Math.round(Math.min(w * 0.15, hh * 0.18)), 18, 28); } })],
          ['t', tphTrend(null, true)]] };
    },
    week: function (W, H) {
      return { theme: 'dark', title: 'C2 daily total tons', sub: 'Tons this week, today so far', pad: W < 300 ? [18, 8, 12] : W < 400 ? [20, 16, 14] : [24, 25, 18],
        cols: '1fr', rows: '1fr', areas: '"b"',
        items: [['b', weekBars(null, DATA.c2.dailyTons, 7000, [0, 2000, 4000, 6000], { dark: true, track: true, barMax: 34, fullValues: true, barRatio: W < 300 ? 0.66 : null })]] };
    }
  };

  /* ---------- controller ---------- */
  function Controller(el, view) {
    this.el = el; this.view = view; this.P = 0; this.t0 = 0; this.mode = ''; this.comps = []; this.raf = 0;
    this.visible = false; this.played = false;
  }
  Controller.prototype.build = function () {
    var el = this.el, W = el.clientWidth, H = el.clientHeight;
    if (!W || !H) return false;
    var L = VIEWS[this.view](W, H);
    var key = JSON.stringify([L.cols, L.rows, L.areas, L.header, L.items.length]) + (L.items.map(function (x) { return x[0]; }).join());
    var big = W >= 700;
    if (key === this.mode && this.root) { this.redraw(); return true; }
    this.mode = key;
    var root = document.createElement('div');
    root.className = 'ak ak-' + L.theme;
    root.setAttribute('role', 'img');
    root.setAttribute('aria-label', LABELS[this.view]);
    var top = 0;
    if (L.header) {
      var hd = h('div', 'ak-hd', root), hh = W < 420 ? 34 : big ? 42 : 38;
      hd.style.height = hh + 'px'; hd.style.padding = '0 ' + (W < 420 ? 10 : 14) + 'px';
      hd.innerHTML = MARK;
      var mk = hd.firstChild; mk.style.height = (W < 420 ? 12 : 14) + 'px'; mk.style.width = (W < 420 ? 30 : 35) + 'px';
      var t = h('span', 'ak-hd-t', hd, L.header); t.style.fontSize = (W < 420 ? 12 : 13) + 'px';
      var r = h('span', 'ak-hd-r', hd); r.style.fontSize = '12px';
      var lv = h('span', 'ak-live', r); h('i', 'ak-dot', lv); lv.appendChild(document.createTextNode('Live'));
      if (W >= 270) { var tm = h('span', '', r, (W >= 560 ? DATA.day + ' ' : W >= 420 ? DATA.dayShort + ' ' : '') + DATA.time); tm.style.marginLeft = '12px'; }
      top = hh;
    }
    if (L.title) {
      var pad = L.pad, tb = h('div', '', root); tb.style.position = 'absolute'; tb.style.left = pad[1] + 'px'; tb.style.right = pad[1] + 'px'; tb.style.top = pad[0] + 'px';
      var tt = h('p', '', tb, L.title); tt.style.fontSize = (W < 400 ? 17 : 19) + 'px'; tt.style.fontWeight = 900; tt.style.lineHeight = '1.2'; tt.style.whiteSpace = 'nowrap';
      if (L.sub) { var sb = h('p', 'ak-cap', tb, L.sub); sb.style.marginTop = '3px'; sb.style.fontSize = '13px'; }
      top = pad[0] + (W < 400 ? 20 : 23) + (L.sub ? 19 : 0) + (W < 400 ? 10 : 14);
    }
    var grid = h('div', 'ak-grid', root), gap = L.theme === 'dark' ? 14 : W < 420 ? 6 : 8, padG = L.pad ? L.pad : [W < 420 ? 6 : 8];
    grid.style.top = top + (L.pad ? 0 : padG[0]) + 'px';
    grid.style.left = grid.style.right = (L.pad ? L.pad[1] : padG[0]) + 'px';
    grid.style.bottom = (L.pad ? L.pad[2] : padG[0]) + 'px';
    grid.style.gap = gap + 'px'; grid.style.gridTemplateColumns = L.cols; grid.style.gridTemplateRows = L.rows; grid.style.gridTemplateAreas = L.areas;
    var kp = W < 420 ? '8px 9px 8px' : '10px 12px 10px';
    this.comps = L.items.map(function (it) {
      var c = it[1]; c.el.style.gridArea = it[0];
      if (L.theme === 'light') c.el.style.padding = kp; else c.el.style.padding = '0';
      var tEl = c.el.querySelector('.ak-t'); if (tEl) tEl.style.marginBottom = W < 420 ? '4px' : '6px';
      grid.appendChild(c.el); return c;
    });
    var old = this.root;
    this.el.appendChild(root);
    if (old && old.parentNode) old.parentNode.removeChild(old);
    /* the still goes once the live view is in */
    Array.prototype.slice.call(this.el.children).forEach(function (n) { if (n !== root) n.parentNode.removeChild(n); });
    this.root = root;
    this.comps.forEach(function (c, i) { c.delay = i * 0.07; });
    this.redraw();
    return true;
  };
  Controller.prototype.redraw = function () {
    this.comps.forEach(function (c) { try { c.draw(); } catch (e) { if (window.console) console.warn('[asi-kpi]', e); } });
    this.apply();
  };
  var DUR = 1.05;                                         /* per piece; with the stagger about 1.4 s in all */
  Controller.prototype.apply = function () {
    var P = this.P, n = this.comps.length;
    this.comps.forEach(function (c, i) {
      var total = DUR + (n - 1) * 0.07;
      var p = P >= 1 ? 1 : clamp((P * total - c.delay) / DUR, 0, 1);
      if (c.set) c.set(p);
    });
  };
  Controller.prototype.finish = function () { cancelAnimationFrame(this.raf); this.P = 1; this.played = true; this.apply(); };
  Controller.prototype.play = function () {
    var self = this;
    if (RM) { this.finish(); return; }
    cancelAnimationFrame(this.raf);
    this.played = true; this.P = 0; this.apply();
    var total = (DUR + (this.comps.length - 1) * 0.07) * 1000, t0 = performance.now();
    (function tick(now) {
      self.P = clamp((now - t0) / total, 0, 1); self.apply();
      if (self.P < 1) self.raf = requestAnimationFrame(tick);
    })(t0);
  };
  Controller.prototype.replay = Controller.prototype.play;
  Controller.prototype.hidden = function () { return document.hidden || !this.visible || !!(this.el.closest && this.el.closest('.asi-pane-off')); };
  Controller.prototype.destroy = function () {
    cancelAnimationFrame(this.raf); if (this.ro) this.ro.disconnect(); if (this.io) this.io.disconnect();
    var i = CTRLS.indexOf(this); if (i > -1) CTRLS.splice(i, 1); this.el.__asiKpi = null;
  };
  var LABELS = {
    full: 'Plant dashboard: dump count by hour, feeder and belt speed gauges and trend, C2 tons per hour at 715 and 2,320 tons today.',
    tph: 'C2 tons per hour: 715 now, averaging 632 while running today.',
    tons: 'C2 total tons: 2,320 today, after 6,180 on Monday and 6,420 on Tuesday.',
    dumps: '58 truck dumps today, counted by the hour.',
    speed: 'Primary feeder at 72%, C11 at 78%, C36 stopped.',
    home: 'C2 tons per hour at 715, with 2,320 tons and 58 dumps today.',
    week: 'C2 daily total tons this week: 6,180 Monday, 6,420 Tuesday, 2,320 so far today.'
  };

  /* ---------- live drift: only the tons-per-hour reading moves ---------- */
  var CTRLS = [], driftT = null, tween = null;
  function anyLive() { for (var i = 0; i < CTRLS.length; i++) if (CTRLS[i].P >= 1 && !CTRLS[i].hidden() && /full|tph|home/.test(CTRLS[i].view)) return true; return false; }
  function scheduleDrift() {
    clearTimeout(driftT);
    if (RM) return;
    driftT = setTimeout(function () {
      if (anyLive()) {
        var lo = DATA.c2.tph - DATA.drift, hi = DATA.c2.tph + DATA.drift, from = Math.round(live.tph), t0 = performance.now();
        var to = lo + Math.floor(Math.random() * (hi - lo + 1));
        if (Math.abs(to - from) < 2) to = clamp(from + (from > DATA.c2.tph ? -3 : 3), lo, hi);
        (function step(now) {
          var p = clamp((now - t0) / 1100, 0, 1);
          live.tph = from + (to - from) * easeInOut(p);
          CTRLS.forEach(function (c) { if (c.P >= 1 && !c.hidden()) c.comps.forEach(function (k2) { if (k2.live) k2.live(); }); });
          if (p < 1) requestAnimationFrame(step);
        })(t0);
      }
      scheduleDrift();
    }, 2600 + Math.random() * 1400);
  }

  function mount(el) {
    if (!el || el.__asiKpi) return el && el.__asiKpi;
    var view = el.getAttribute('data-asi-kpi');
    if (!VIEWS[view]) return null;
    injectCss();
    if (getComputedStyle(el).position === 'static') el.style.position = 'relative';
    var c = new Controller(el, view);
    el.__asiKpi = c; CTRLS.push(c);
    var inPane = function () { return !!(el.closest && el.closest('.asi-pane-off')); };
    /* first draw: finished (it is not on screen yet, or it waits in a hidden pane) */
    c.P = 1;
    var built = false;
    function tryBuild() { if (c.build()) { built = true; if (c.visible && !c.played && !inPane()) c.play(); } }
    if ('ResizeObserver' in window) {
      var rq = 0;
      c.ro = new ResizeObserver(function () { cancelAnimationFrame(rq); rq = requestAnimationFrame(tryBuild); });
      c.ro.observe(el);
    }
    tryBuild();
    if (!built) window.addEventListener('load', tryBuild);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { if (c.root) c.redraw(); });
    if ('IntersectionObserver' in window) {
      c.io = new IntersectionObserver(function (es) {
        es.forEach(function (e) {
          c.visible = e.isIntersecting;
          if (c.visible && built && !c.played && !inPane()) c.play();
        });
      }, { threshold: 0.3 });
      c.io.observe(el);
    } else c.visible = true;
    /* set to "not yet played" at the start state, so the entry animation has something to grow from */
    if (!RM && !inPane()) { c.played = false; c.P = 0; c.apply(); }
    else c.played = true;
    if (!driftT) scheduleDrift();
    return c;
  }
  function mountAll(root) { return Array.prototype.slice.call((root || document).querySelectorAll('[data-asi-kpi]')).map(mount).filter(Boolean); }
  function replay(target) {
    if (!target) return;
    if (typeof target === 'string') { CTRLS.forEach(function (c) { if (c.view === target) c.replay(); }); return; }
    var c = target.__asiKpi || (target instanceof Controller ? target : null);
    if (c) c.replay();
  }

  window.ASIKPI = { version: '1.0.1', data: DATA, series: SERIES, views: Object.keys(VIEWS), mount: mount, mountAll: mountAll, replay: replay, controllers: CTRLS };
})();
