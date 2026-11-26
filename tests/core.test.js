const test = require('node:test');
const assert = require('node:assert/strict');
const Core = require('../js/core.js');
const { questions, topics } = require('../js/questions.js');
const { signs, categories } = require('../js/signs.js');
const bank = Core.buildBank(questions, signs);
const ctx = { signs };
const DAY = Core.DAY;

test('bank has unique ids and the expected size', () => {
  const ids = bank.map((q) => q.id);
  assert.equal(new Set(ids).size, ids.length);
  assert.equal(bank.length, questions.length + signs.length * 2);
  assert.ok(bank.length >= 140);
});

test('every written question is complete in both languages', () => {
  const topicIds = topics.map((t) => t.id);
  for (const q of questions) {
    assert.ok(topicIds.includes(q.topic), q.id + ' topic');
    assert.equal(q.opts.length, 4, q.id + ' needs 4 options');
    assert.ok(q.a >= 0 && q.a < 4);
    for (const lang of ['ar', 'en']) {
      assert.ok(q.q[lang] && q.q[lang].length > 8, q.id + ' q ' + lang);
      assert.ok(q.why[lang] && q.why[lang].length > 5, q.id + ' why ' + lang);
      q.opts.forEach((o) => assert.ok(o[lang] && o[lang].length > 0, q.id + ' opt ' + lang));
      assert.equal(new Set(q.opts.map((o) => o[lang])).size, 4, q.id + ' duplicate option text in ' + lang);
    }
    assert.ok(Number.isInteger(q.art) && q.art > 0 && q.art < 394, q.id + ' article');
  }
});

test('no em dashes or placeholder text in the content', () => {
  const blob = JSON.stringify([questions, signs.map((s) => ({ ...s, art: '' }))]);
  assert.ok(!blob.includes('\u2014'));
  assert.ok(!/TODO|lorem/i.test(blob));
});

test('every topic has questions and signs cover each category', () => {
  const t = Core.topicStats(Core.freshState(), bank);
  for (const tp of topics) assert.ok(t[tp.id] && t[tp.id].total >= 5, tp.id);
  for (const c of categories) assert.ok(signs.some((s) => s.cat === c.id), c.id);
});

test('signs have unique ids, valid svg, both languages', () => {
  assert.equal(new Set(signs.map((s) => s.id)).size, signs.length);
  for (const s of signs) {
    assert.ok(s.art.startsWith('<svg') && s.art.endsWith('</svg>'), s.id);
    assert.ok(s.ar && s.en && s.m_ar && s.m_en, s.id);
    assert.ok(categories.some((c) => c.id === s.cat));
    assert.equal((s.art.match(/<svg/g) || []).length, 1);
  }
  assert.equal(new Set(signs.map((s) => s.en)).size, signs.length);
});

test('prepare keeps the right answer in place after shuffling', () => {
  for (let seed = 1; seed <= 30; seed++) {
    const rng = Core.mulberry(seed);
    for (const q of bank) {
      const p = Core.prepare(q, ctx, rng);
      assert.equal(p.opts.length, 4);
      assert.equal(p.opts.filter((o) => o.ok).length, 1);
      assert.ok(p.opts[p.answer].ok);
      if (q.kind === 'text') assert.equal(p.opts[p.answer].en, q.opts[q.a].en);
      else assert.equal(p.opts[p.answer].signId, q.sign);
      if (q.kind !== 'text') assert.equal(new Set(p.opts.map((o) => o.signId)).size, 4);
    }
  }
});

test('shuffle is a permutation and seeds are reproducible', () => {
  const a = [1, 2, 3, 4, 5, 6, 7, 8];
  const s1 = Core.shuffle(a, Core.mulberry(7)), s2 = Core.shuffle(a, Core.mulberry(7));
  assert.deepEqual(s1, s2);
  assert.deepEqual([...s1].sort(), a);
  assert.deepEqual(a, [1, 2, 3, 4, 5, 6, 7, 8]);
});

test('Leitner boxes: right moves up, wrong drops to box 1 and is a mistake', () => {
  const st = Core.freshState(), t0 = 1_700_000_000_000;
  Core.record(st, 'x', true, t0);
  assert.equal(st.cards.x.box, 2);
  assert.equal(st.cards.x.due, t0 + 1 * DAY);
  Core.record(st, 'x', true, t0); Core.record(st, 'x', true, t0); Core.record(st, 'x', true, t0); Core.record(st, 'x', true, t0);
  assert.equal(st.cards.x.box, 5);
  assert.ok(Core.isMastered(st.cards.x));
  Core.record(st, 'x', false, t0);
  assert.equal(st.cards.x.box, 1);
  assert.equal(st.cards.x.lastWrong, true);
  assert.ok(!Core.isMastered(st.cards.x));
  Core.record(st, 'x', true, t0);
  assert.equal(st.cards.x.lastWrong, false);
  assert.equal(st.cards.x.wrong, 1);
  assert.equal(st.cards.x.right, 6);
});

test('pick: smart puts mistakes first, then due, then unseen, with no repeats', () => {
  const st = Core.freshState(), t0 = 1_700_000_000_000;
  Core.record(st, bank[0].id, false, t0);
  Core.record(st, bank[1].id, true, t0 - 10 * DAY);
  const picked = Core.pick(st, bank, { mode: 'smart', count: 10 }, t0, Core.mulberry(3));
  assert.equal(picked.length, 10);
  assert.equal(picked[0].id, bank[0].id);
  assert.equal(picked[1].id, bank[1].id);
  assert.equal(new Set(picked.map((q) => q.id)).size, 10);
});

test('pick: mistakes, marked and topic filters', () => {
  const st = Core.freshState(), t0 = 1_700_000_000_000;
  assert.equal(Core.pick(st, bank, { mode: 'mistakes', count: 10 }, t0).length, 0);
  Core.record(st, bank[3].id, false, t0);
  assert.deepEqual(Core.pick(st, bank, { mode: 'mistakes', count: 10 }, t0).map((q) => q.id), [bank[3].id]);
  st.marks[bank[5].id] = 1;
  assert.deepEqual(Core.pick(st, bank, { mode: 'marked', count: 10 }, t0).map((q) => q.id), [bank[5].id]);
  const sg = Core.pick(st, bank, { mode: 'topic', topic: 'signs', count: 20 }, t0);
  assert.equal(sg.length, 20);
  assert.ok(sg.every((q) => q.topic === 'signs'));
});

test('pick: exam spreads across topics', () => {
  const picked = Core.pick(Core.freshState(), bank, { mode: 'exam', count: 10 }, 0, Core.mulberry(11));
  assert.equal(picked.length, 10);
  assert.ok(new Set(picked.map((q) => q.topic)).size >= 7);
});

test('grade passes at 80 percent', () => {
  assert.equal(Core.grade(8, 10).pass, true);
  assert.equal(Core.grade(7, 10).pass, false);
  assert.equal(Core.grade(0, 0).pass, false);
});

test('readiness counts mastered cards per topic', () => {
  const st = Core.freshState();
  assert.equal(Core.readiness(st, bank), 0);
  bank.forEach((q) => { st.cards[q.id] = { box: 5, due: 0, right: 5, wrong: 0, lastWrong: false, last: 0 }; });
  assert.equal(Core.readiness(st, bank), 100);
  st.cards[bank[0].id].lastWrong = true;
  const ts = Core.topicStats(st, bank); assert.equal(ts[bank[0].topic].mastered, ts[bank[0].topic].total - 1);
});

test('streak and today count', () => {
  const st = Core.freshState(), now = new Date(2026, 10, 26, 15, 0).getTime();
  assert.equal(Core.streak(st, now), 0);
  Core.record(st, 'a', true, now - 2 * DAY); Core.record(st, 'a', true, now - 1 * DAY);
  assert.equal(Core.streak(st, now), 2);
  Core.record(st, 'a', true, now); Core.record(st, 'b', false, now);
  assert.equal(Core.streak(st, now), 3);
  assert.equal(Core.todayCount(st, now), 2);
  assert.equal(Core.dayKey(now), '2026-11-26');
});

test('storage: save, load, corrupt data falls back to fresh', () => {
  const mem = {}; const store = { getItem: (k) => (k in mem ? mem[k] : null), setItem: (k, v) => { mem[k] = v; } };
  const st = Core.freshState(); Core.record(st, 'q1', true, 1); st.settings.lang = 'ar';
  assert.ok(Core.save(store, st));
  assert.equal(Core.load(store).cards.q1.box, 2);
  assert.equal(Core.load(store).settings.lang, 'ar');
  mem[Core.STORE_KEY] = '{not json';
  assert.deepEqual(Core.load(store), Core.freshState());
  assert.equal(Core.save({ setItem() { throw new Error('quota'); } }, st), false);
});

test('import/export round trip and hostile input is cleaned', () => {
  const st = Core.freshState(); Core.record(st, 'q1', false, 5); st.marks.q1 = 1; st.settings.goal = 30;
  const back = Core.importJSON(Core.exportJSON(st));
  assert.equal(back.cards.q1.lastWrong, true);
  assert.equal(back.settings.goal, 30);
  assert.throws(() => Core.importJSON('{"app":"other","data":{}}'));
  assert.throws(() => Core.importJSON('nope'));
  const dirty = Core.sanitize({ cards: { a: { box: 99, right: -5, wrong: 'x' }, b: 'bad', c: { box: 'z' } }, settings: { lang: 'fr', theme: 'neon', goal: 9999, size: 'xl' }, days: { d: { n: 'a' } }, history: [1, { n: 1, ok: 1 }] });
  assert.equal(dirty.cards.a.box, 5);
  assert.equal(dirty.cards.a.right, 0);
  assert.equal(dirty.cards.a.wrong, 0);
  assert.equal(Object.keys(dirty.cards).length, 1);
  assert.equal(dirty.settings.lang, null);
  assert.equal(dirty.settings.theme, 'auto');
  assert.equal(dirty.settings.goal, 100);
  assert.equal(dirty.settings.size, 'm');
  assert.deepEqual(dirty.days, {});
  assert.equal(dirty.history.length, 1);
});
