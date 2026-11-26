/* Rokhsa core: pure logic (no DOM). Tested with node:test. */
(function (root) {
  'use strict';

  var DAY = 86400000;
  var BOX_DAYS = [0, 0, 1, 3, 7, 14]; // index = box, 1..5
  var MAX_BOX = 5;
  var PASS_RATIO = 0.8;
  var STORE_KEY = 'rokhsa.v1';

  // ---------- random ----------
  function mulberry(seed) {
    var a = seed >>> 0;
    return function () {
      a = (a + 0x6D2B79F5) >>> 0;
      var t = a;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function shuffle(arr, rng) {
    rng = rng || Math.random;
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(rng() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  // ---------- bank ----------
  function buildBank(textQs, signs) {
    var bank = textQs.slice();
    signs.forEach(function (s) {
      bank.push({ id: 's-id-' + s.id, kind: 'sign-id', topic: 'signs', sign: s.id, cat: s.cat, a: 0,
        q: { ar: 'ماذا تعني هذه العلامة؟', en: 'What does this sign mean?' },
        why: { ar: s.ar + ': ' + s.m_ar, en: s.en + ': ' + s.m_en }, src: 'reg', art: 121 });
      bank.push({ id: 's-pick-' + s.id, kind: 'sign-pick', topic: 'signs', sign: s.id, cat: s.cat, a: 0,
        q: { ar: 'أي علامة تعني: ' + s.m_ar, en: 'Which sign means: ' + s.m_en },
        why: { ar: s.ar + ': ' + s.m_ar, en: s.en + ': ' + s.m_en }, src: 'reg', art: 121 });
    });
    return bank;
  }

  // Turn a bank entry into something a screen can show: shuffled options, index of the right one.
  function prepare(q, ctx, rng) {
    rng = rng || Math.random;
    var out = { id: q.id, kind: q.kind, topic: q.topic, q: q.q, why: q.why, art: q.art, src: q.src, sign: q.sign || null, opts: [], answer: 0 };
    if (q.kind === 'text') {
      var o = q.opts.map(function (x, i) { return { ar: x.ar, en: x.en, ok: i === q.a }; });
      o = shuffle(o, rng);
      out.opts = o; out.answer = o.findIndex(function (x) { return x.ok; });
      return out;
    }
    var signs = ctx.signs, me = signs.find(function (s) { return s.id === q.sign; });
    var same = signs.filter(function (s) { return s.id !== me.id && s.cat === me.cat; });
    var other = signs.filter(function (s) { return s.id !== me.id && s.cat !== me.cat; });
    var pool = shuffle(same, rng).slice(0, 2).concat(shuffle(other, rng));
    var picks = pool.slice(0, 3);
    var all = shuffle([me].concat(picks), rng);
    out.opts = all.map(function (s) {
      return q.kind === 'sign-id' ? { ar: s.ar, en: s.en, ok: s.id === me.id, signId: s.id } : { signId: s.id, ar: s.ar, en: s.en, ok: s.id === me.id, image: true };
    });
    out.answer = out.opts.findIndex(function (x) { return x.ok; });
    return out;
  }

  // ---------- state ----------
  function freshState() {
    return { v: 1, cards: {}, history: [], days: {}, settings: { lang: null, theme: 'auto', goal: 10, size: 'm' }, marks: {} };
  }
  function dayKey(ts) {
    var d = new Date(ts);
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  }
  function record(state, id, correct, now) {
    var c = state.cards[id] || { box: 1, due: 0, right: 0, wrong: 0, lastWrong: false, last: 0 };
    if (correct) { c.right++; c.box = Math.min(MAX_BOX, c.box + 1); c.lastWrong = false; }
    else { c.wrong++; c.box = 1; c.lastWrong = true; }
    c.due = now + BOX_DAYS[c.box] * DAY;
    c.last = now;
    state.cards[id] = c;
    var k = dayKey(now);
    var d = state.days[k] || { n: 0, ok: 0 };
    d.n++; if (correct) d.ok++;
    state.days[k] = d;
    return c;
  }
  function addSession(state, s) {
    state.history.unshift(s);
    if (state.history.length > 60) state.history.length = 60;
  }
  function isMastered(c) { return !!c && c.box >= 4 && !c.lastWrong; }
  function mistakes(state, bank) {
    return bank.filter(function (q) { var c = state.cards[q.id]; return c && c.lastWrong; });
  }
  function dueList(state, bank, now) {
    return bank.filter(function (q) { var c = state.cards[q.id]; return c && c.due <= now && !c.lastWrong; });
  }
  function unseen(state, bank) { return bank.filter(function (q) { return !state.cards[q.id]; }); }

  // pick questions for a session
  function pick(state, bank, opts, now, rng) {
    rng = rng || Math.random;
    var n = opts.count || 10;
    var pool = bank;
    if (opts.topic && opts.topic !== 'all') pool = pool.filter(function (q) { return q.topic === opts.topic; });
    if (opts.mode === 'mistakes') pool = mistakes(state, pool);
    if (opts.mode === 'marked') pool = pool.filter(function (q) { return state.marks[q.id]; });
    if (opts.mode === 'smart') {
      var m = shuffle(mistakes(state, pool), rng), d = shuffle(dueList(state, pool, now), rng), u = shuffle(unseen(state, pool), rng);
      var seen = {}, res = [];
      [m, d, u, shuffle(pool, rng)].forEach(function (list) {
        list.forEach(function (q) { if (res.length < n && !seen[q.id]) { seen[q.id] = 1; res.push(q); } });
      });
      return res;
    }
    if (opts.mode === 'exam') {
      // spread across topics: round-robin over shuffled topic buckets
      var byTopic = {};
      shuffle(pool, rng).forEach(function (q) { (byTopic[q.topic] = byTopic[q.topic] || []).push(q); });
      var keys = shuffle(Object.keys(byTopic), rng), out = [], i = 0;
      while (out.length < n && keys.length) {
        var k = keys[i % keys.length], q = byTopic[k].shift();
        if (q) out.push(q); else keys.splice(i % keys.length, 1);
        i++;
      }
      return out;
    }
    return shuffle(pool, rng).slice(0, n);
  }

  function topicStats(state, bank) {
    var t = {};
    bank.forEach(function (q) {
      var s = t[q.topic] = t[q.topic] || { total: 0, seen: 0, mastered: 0, right: 0, wrong: 0 };
      s.total++;
      var c = state.cards[q.id];
      if (c) { s.seen++; s.right += c.right; s.wrong += c.wrong; if (isMastered(c)) s.mastered++; }
    });
    return t;
  }
  function readiness(state, bank) {
    var t = topicStats(state, bank), keys = Object.keys(t);
    if (!keys.length) return 0;
    var sum = 0;
    keys.forEach(function (k) {
      var s = t[k], cov = s.mastered / s.total;
      sum += cov;
    });
    return Math.round((sum / keys.length) * 100);
  }
  function streak(state, now) {
    var n = 0, t = now;
    if (!state.days[dayKey(t)]) t -= DAY; // today may not be done yet
    while (state.days[dayKey(t)]) { n++; t -= DAY; }
    return n;
  }
  function todayCount(state, now) { var d = state.days[dayKey(now)]; return d ? d.n : 0; }
  function grade(correct, total) {
    var r = total ? correct / total : 0;
    return { ratio: r, pass: r >= PASS_RATIO };
  }

  // ---------- storage ----------
  function load(storage) {
    try {
      var raw = storage.getItem(STORE_KEY);
      if (!raw) return freshState();
      return sanitize(JSON.parse(raw));
    } catch (e) { return freshState(); }
  }
  function save(storage, state) {
    try { storage.setItem(STORE_KEY, JSON.stringify(state)); return true; } catch (e) { return false; }
  }
  function sanitize(obj) {
    var s = freshState();
    if (!obj || typeof obj !== 'object') throw new Error('bad');
    if (obj.cards && typeof obj.cards === 'object') {
      Object.keys(obj.cards).forEach(function (k) {
        var c = obj.cards[k];
        if (c && typeof c === 'object' && Number.isFinite(c.box)) {
          s.cards[String(k)] = { box: Math.min(MAX_BOX, Math.max(1, Math.floor(c.box))), due: Number(c.due) || 0, right: Math.max(0, Number(c.right) || 0), wrong: Math.max(0, Number(c.wrong) || 0), lastWrong: !!c.lastWrong, last: Number(c.last) || 0 };
        }
      });
    }
    if (Array.isArray(obj.history)) s.history = obj.history.filter(function (h) { return h && Number.isFinite(h.n) && Number.isFinite(h.ok); }).slice(0, 60);
    if (obj.days && typeof obj.days === 'object') {
      Object.keys(obj.days).forEach(function (k) { var d = obj.days[k]; if (d && Number.isFinite(d.n) && Number.isFinite(d.ok)) s.days[k] = { n: d.n, ok: d.ok }; });
    }
    if (obj.marks && typeof obj.marks === 'object') Object.keys(obj.marks).forEach(function (k) { if (obj.marks[k]) s.marks[k] = 1; });
    if (obj.settings && typeof obj.settings === 'object') {
      var st = obj.settings;
      if (st.lang === 'ar' || st.lang === 'en') s.settings.lang = st.lang;
      if (['auto', 'light', 'dark'].indexOf(st.theme) >= 0) s.settings.theme = st.theme;
      if (Number.isFinite(st.goal)) s.settings.goal = Math.min(100, Math.max(1, Math.floor(st.goal)));
      if (['s', 'm', 'l'].indexOf(st.size) >= 0) s.settings.size = st.size;
    }
    return s;
  }
  function exportJSON(state) { return JSON.stringify({ app: 'rokhsa', exported: new Date().toISOString(), data: state }, null, 2); }
  function importJSON(text) {
    var o = JSON.parse(text);
    if (!o || o.app !== 'rokhsa' || !o.data) throw new Error('not a Rokhsa file');
    return sanitize(o.data);
  }

  var api = { DAY: DAY, BOX_DAYS: BOX_DAYS, PASS_RATIO: PASS_RATIO, STORE_KEY: STORE_KEY, mulberry: mulberry, shuffle: shuffle, buildBank: buildBank,
    prepare: prepare, freshState: freshState, dayKey: dayKey, record: record, addSession: addSession, isMastered: isMastered, mistakes: mistakes,
    dueList: dueList, unseen: unseen, pick: pick, topicStats: topicStats, readiness: readiness, streak: streak, todayCount: todayCount, grade: grade,
    load: load, save: save, sanitize: sanitize, exportJSON: exportJSON, importJSON: importJSON };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  root.RokhsaCore = api;
})(typeof window !== 'undefined' ? window : globalThis);
