function countActivePlayersForIp(players, ip) {
  let count = 0;
  for (const player of players) {
    if (!player.removed && player.client && player.client.ip === ip) count++;
  }
  return count;
}

function isAtActivePlayerLimit(players, ip, maximum) {
  return countActivePlayersForIp(players, ip) >= maximum;
}

module.exports = { countActivePlayersForIp, isAtActivePlayerLimit };
