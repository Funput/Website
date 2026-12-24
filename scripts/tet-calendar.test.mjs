import assert from 'node:assert/strict';
import test from 'node:test';
import { tetDay } from '../src/lib/tet-calendar.ts';
import { TET_WISHES } from '../src/lib/tet-wishes.ts';

const start = Date.parse('2027-01-21T17:00:00Z');

test('All 17 envelopes have a distinct Vietnamese word and wishes in both languages', () => {
  assert.equal(TET_WISHES.length, 17);
  assert.equal(new Set(TET_WISHES.map(({ word }) => word)).size, 17);
  for (const [index, wish] of TET_WISHES.entries()) {
    assert.equal(tetDay(Date.UTC(2027, 0, 29 + index, 17)).index, index);
    assert.match(wish.word, /^\p{L}+$/u);
    for (const text of [wish.meaning, wish.vi, wish.en]) assert.ok(text.trim());
  }
  assert.equal(TET_WISHES[0].word, 'Về');
  assert.equal(TET_WISHES[7].word, 'An');
  assert.equal(TET_WISHES[16].word, 'Lộc');
});

test('The season starts at midnight in Vietnam and only runs in 2027', () => {
  for (const [instant, date, next] of [
    ['2026-02-06T12:00:00Z', '2026-02-06', start],
    ['2026-12-31T17:00:00Z', '2027-01-01', start],
    ['2027-01-21T16:59:59.999Z', '2027-01-21', start],
    ['2027-02-15T17:00:00Z', '2027-02-16', null],
    ['2028-02-06T17:00:00Z', '2028-02-07', null],
  ]) {
    assert.deepEqual(tetDay(Date.parse(instant)), { date, phase: null, index: null, next });
  }
});

test('Every day keeps its phase and envelope until the next Vietnamese midnight', () => {
  const phases = [
    ...Array(8).fill('buds'),
    ...Array(7).fill('bloom'),
    ...Array(3).fill('festival'),
    ...Array(7).fill('spring'),
  ];
  phases.forEach((phase, day) => {
    const date = new Date(Date.UTC(2027, 0, 22 + day)).toISOString().slice(0, 10);
    const midnight = Date.UTC(2027, 0, 21 + day, 17);
    const next = Date.UTC(2027, 0, 22 + day, 17);
    const index = day < 8 ? null : day - 8;
    const noon = Date.UTC(2027, 0, 22 + day, 5);
    for (const instant of [midnight, noon, next - 1]) {
      assert.deepEqual(tetDay(instant), { date, phase, index, next });
    }
  });
});

test('Giao thừa changes the word at the same instant for visitors in different time zones', (t) => {
  const original = process.env.TZ;
  t.after(() => {
    if (original === undefined) delete process.env.TZ;
    else process.env.TZ = original;
  });
  const newYear = Date.parse('2027-02-05T17:00:00Z');
  for (const zone of ['UTC', 'America/Los_Angeles', 'Asia/Ho_Chi_Minh', 'Pacific/Auckland']) {
    process.env.TZ = zone;
    assert.deepEqual(tetDay(newYear - 1), {
      date: '2027-02-05',
      phase: 'bloom',
      index: 6,
      next: newYear,
    });
    assert.deepEqual(tetDay(newYear), {
      date: '2027-02-06',
      phase: 'festival',
      index: 7,
      next: Date.parse('2027-02-06T17:00:00Z'),
    });
  }
});
