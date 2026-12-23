import test from 'node:test';
import assert from 'node:assert/strict';
import { createPlayer } from '../js/player.js';

function fakeTimers() {
  let q = [];
  let id = 0;
  return {
    setTimer: (fn, ms) => { q.push({ id: ++id, fn, ms }); return id; },
    clearTimer: (i) => { q = q.filter((t) => t.id !== i); },
    runNext() { q.shift().fn(); },
    get pending() { return q.length; },
    get lastDelay() { return q[q.length - 1]?.ms; },
  };
}

function make(opts = {}) {
  const t = fakeTimers();
  const events = [];
  const player = createPlayer({ total: 3, intervalMs: 1000, onChange: (e) => events.push(e), ...t, ...opts });
  return { t, events, player, last: () => events[events.length - 1] };
}

test('play avança de imediato e agenda os próximos até o fim', () => {
  const { t, player, last } = make();
  player.play();
  assert.equal(player.cursor, 1);
  assert.equal(last().playing, true);
  assert.equal(t.pending, 1);
  t.runNext();
  assert.equal(player.cursor, 2);
  t.runNext();
  assert.equal(player.cursor, 3);
  assert.equal(last().playing, false);
  assert.equal(t.pending, 0);
});

test('pauseBefore pausa antes do passo e o play seguinte passa por cima', () => {
  const { t, player, last } = make({ pauseBefore: (i) => i === 2 });
  player.play();
  t.runNext();
  assert.equal(player.cursor, 2);
  t.runNext();
  assert.equal(player.cursor, 2);
  assert.equal(last().playing, false);
  player.play();
  assert.equal(player.cursor, 3);
});

test('next, prev e seek limitam ao intervalo e cancelam o autoplay', () => {
  const { t, player, last } = make();
  player.play();
  player.next();
  assert.equal(player.cursor, 2);
  assert.equal(t.pending, 0);
  assert.equal(last().playing, false);
  player.seek(99);
  assert.equal(player.cursor, 3);
  player.prev();
  assert.equal(player.cursor, 2);
  player.seek(-4);
  assert.equal(player.cursor, 0);
  player.prev();
  assert.equal(player.cursor, 0);
});

test('reset volta ao início', () => {
  const { player } = make();
  player.seek(2);
  player.reset();
  assert.equal(player.cursor, 0);
});

test('play no fim reinicia do zero', () => {
  const { player } = make();
  player.seek(3);
  player.play();
  assert.equal(player.cursor, 1);
});

test('setSpeed reagenda o timer com o intervalo dividido pela velocidade', () => {
  const { t, player, last } = make();
  player.play();
  assert.equal(t.lastDelay, 1000);
  player.setSpeed(2);
  assert.equal(t.pending, 1);
  assert.equal(t.lastDelay, 500);
  assert.equal(last().speed, 2);
});
