import { describe, it, expect } from 'vitest';

class Name {
  value: string;
  constructor(playerName: string) {
    this.value = playerName;
  }
}


class Score {
  private readonly value: number;
  constructor(value: number) {
    this.value = value;
  }

  add(other: Score): Score {
    return new Score(this.value + other.value);
  }
}

class Player {
  name: Name;
  score: Score;
  constructor(playerName: string) {
    this.name = new Name(playerName);
    this.score = new Score(0);
  }

}

class Dice {
  private value: number;
  private readonly MINIMAL_OCCURENCE_FOR_SPECIAL_SCORE_RULE = 3;
  constructor(value: number) {
    this.value = value;
  }

  score(occurence: number): Score {
    if(occurence >= this.MINIMAL_OCCURENCE_FOR_SPECIAL_SCORE_RULE) {
      return this.computeNOfAKindScore(occurence);
    }
    return new Score(occurence * this.baseScore());
  }

  private baseScore() {
    if (this.value === 1) return 100;
    if (this.value === 5) return 50;
    return 0;
  }

  private computeNOfAKindScore(occurence: number): Score {
    if (this.value === 1) {
      return new Score(1000 * 2 ** (occurence-3));
    }
    return new Score(this.value * 2 ** (occurence-3) * 100);
  }
}

class Dices {
  private readonly dices: Map<number, number> = new Map([[1, 0],
    [2, 0],
    [3, 0],
    [4, 0],
    [5, 0],
    [6, 0]]);

  constructor(dicesValues: number[]) {
    dicesValues.forEach(diceValue => this.dices.set(diceValue, (this.dices.get(diceValue) ?? 0) + 1));
  }

  computeScore(): Score {
    let score = new Score(0);
    this.dices.forEach((occurence, diceValue) => {
      score = score.add(new Dice(diceValue).score(occurence));
    });
    return score;
  }
}

class PlayerTurnUseCase {
  execute(player: Player, diceRoll: Dices) {
    player.score = diceRoll.computeScore();
  }
}

describe('Player turn', () => {
  it.each([
    {dicesValue: [1], expectedScore: 100},
    {dicesValue: [5], expectedScore: 50},
    {dicesValue: [2], expectedScore: 0},
    {dicesValue: [3], expectedScore: 0},
    {dicesValue: [4], expectedScore: 0},
    {dicesValue: [6], expectedScore: 0},
    {dicesValue: [1, 1], expectedScore: 200},
    {dicesValue: [1, 5], expectedScore: 150},
    {dicesValue: [5, 5], expectedScore: 100},
    {dicesValue: [2, 2, 2], expectedScore: 200},
    {dicesValue: [3, 3, 3], expectedScore: 300},
    {dicesValue: [1, 1, 1], expectedScore: 1000},
    {dicesValue: [1, 5, 1], expectedScore: 250},
    {dicesValue: [1, 2, 3, 5], expectedScore: 150},
    {dicesValue: [1, 2, 3, 4, 6], expectedScore: 100},
    {dicesValue:[3, 3, 3, 3], expectedScore: 600},
    {dicesValue: [4, 4, 4, 4], expectedScore: 800},
    {dicesValue: [1, 1, 1, 1], expectedScore: 2000},
    {dicesValue: [2, 2, 2, 1, 5], expectedScore: 350},
    {dicesValue: [2, 2, 2, 2, 2], expectedScore: 800},
    {dicesValue: [3, 3, 3, 3, 5], expectedScore: 650},
    {dicesValue: [1, 2, 1, 5, 1], expectedScore: 1050},
    {dicesValue: [4, 4, 4, 4, 4], expectedScore: 1600},
    {dicesValue: [1, 1, 1, 1, 1], expectedScore: 4000}
  ])('a player $dicesValue dices should score $expectedScore points', ({dicesValue, expectedScore}) => {
    // Arrange
    const player = new Player('player1');
    const diceRoll = new Dices(dicesValue);

    //Acte
    const playerTurnUseCase = new PlayerTurnUseCase();
    playerTurnUseCase.execute(player, diceRoll);

    //Assert
    expect(player.score).toEqual(new Score(expectedScore));
  });
});
