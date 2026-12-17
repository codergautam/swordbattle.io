const assert = require('node:assert/strict');
const test = require('node:test');
const { countActivePlayersForIp, isAtActivePlayerLimit } = require('./activePlayerLimit');

test('counts only active players from the same IP', () => {
  const players = [
    { client: { ip: '192.0.2.1' } },
    { client: { ip: '192.0.2.1' } },
    { client: { ip: '192.0.2.2' } },
    { client: { ip: '192.0.2.1' }, removed: true },
    { removed: false },
  ];

  assert.equal(countActivePlayersForIp(players, '192.0.2.1'), 2);
});

test('the configured five-player cap blocks a sixth active player', () => {
  const players = Array.from({ length: 5 }, () => ({ client: { ip: '192.0.2.1' } }));

  assert.equal(isAtActivePlayerLimit(players, '192.0.2.1', 5), true);
  assert.equal(isAtActivePlayerLimit(players, '192.0.2.2', 5), false);
});
