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
  constructor(value: number) {
    this.value = value;
  }

  score(): Score {
    if(this.value === 1) {
      return new Score(100);
    } else if (this.value === 5) {
      return new Score(50);
    }
    return new Score(0);
  }

  getValue(): number {
    return this.value;
  }

  isA(number: number): boolean {
    return this.value === number;
  }
}

class Dices {
  private dices: Dice[];
  private readonly dicesMap: Map<number, number> = new Map([[1, 0],
    [2, 0],
    [3, 0],
    [4, 0],
    [5, 0],
    [6, 0]]);
  constructor(numbers: number[]) {
    this.dices = numbers.map(number => new Dice(number));
    this.dices.forEach(dice => this.dicesMap.set(dice.getValue(), (this.dicesMap.get(dice.getValue()) ?? 0) + 1));
  }

  computeScore(): Score {
    let score = new Score(0);
    if(this.dices.length >= 3) {
      if(this.hasNOfAKind()) {
        score = score.add(this.computeNOfAKindScore());
      }
    }
    this.dicesMap.forEach((value, key) => {
      if(value < 3) {
        for(let i = 0; i < value; i++) {
          score = score.add(new Dice(key).score());
        }
      }
    });
    return score;
  }

  private hasNOfAKind() {
    return [...this.dicesMap.values()].some(value => value >= 3);
  }

  private computeNOfAKindScore(): Score {
    let diceValue: number = 0;
    let diceOccurences: number = 0;
    this.dicesMap.forEach((value, key) => {
      if(value >= 3) {
        diceValue = key;
        diceOccurences = value;
      }
    });
    if (diceValue === 1) {
      return new Score(1000 * 2 ** (diceOccurences-3));
    }
    return new Score(diceValue * 2 ** (diceOccurences-3) * 100);
  }
}

class PlayerTurnUseCase {
  execute(player: Player, diceRoll: Dices) {
    player.score = diceRoll.computeScore();
  }
}

//TODO: [2,2,2,1,5]
//TODO: [3,3,3,3,5]
// TODO: case not sorted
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
