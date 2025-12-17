// Problem 2: Composition - Team and Player
// Implement your Player and Team classes below

class Player {
  constructor(name, position, jerseyNumber) {
    this.name = name;
    this.position = position;
    this.jerseyNumber = jerseyNumber;
  }
}
class Team {
  #starters = [];
  #bench = [];
  constructor(name) {
    this.name = name;
  }

  getStarters() {
    return this.#starters;
  }

  getBench() {
    return this.#bench;
  }

  addBenchPlayer(player) {
    this.#bench.push(player);
  }

  getPlayerCount() {
    return this.#starters.length + this.#bench.length;
  }
  moveToBench(name) {
    const index = this.#starters.findIndex((player) => player.name === name);
    if (index !== -1) {
      const playerIndex = this.#starters.splice(index, 1);
      this.#bench.push(playerIndex[0]);
      return true;
    }
    return false;
  }
  moveToStarters(name) {
    const playerIndex = this.#bench.findIndex((player) => player.name === name);
    if (playerIndex !== -1) {
      const player = this.#bench.splice(playerIndex, 1);
      this.#starters.push(player[0]);
      return true;
    }
    return false;
  }
}

module.exports = { Player, Team };
