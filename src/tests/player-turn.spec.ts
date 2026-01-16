import { describe, it, expect } from 'vitest';

class Name {
  value: string;
  constructor(playerName: string) {
    this.value = playerName;
  }
}


class Score {
  value: number;
  constructor(value: number) {
    this.value = value;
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
  value: number;
  constructor(value: number) {
    this.value = value;
  }

}

class Dices {
  dices: Dice[];
  constructor(numbers: number[]) {
    this.dices = numbers.map(number => new Dice(number));
  }

}

class PlayerTurnUseCase {
  execute(player: Player, diceRoll: Dices) {
    if(diceRoll.dices[0].value === 5) {
      player.score = new Score(50);
    } else if (diceRoll.dices[0].value === 1) {
      player.score = new Score(100);
    } else {
      player.score = new Score(0);
    }
  }
}

describe('Player turn', () => {
  it.each([
    {diceValue: 1, expectedScore: 100},
    {diceValue: 5, expectedScore: 50},
    {diceValue: 2, expectedScore: 0},
    {diceValue: 3, expectedScore: 0},
    {diceValue: 4, expectedScore: 0},
    {diceValue: 6, expectedScore: 0}
  ])('a player rolling one dice [$diceValue] should score $expectedScore points', ({diceValue, expectedScore}) => {
    // Arrange
    const player = new Player('player1');
    const diceRoll = new Dices([diceValue]);

    //Acte
    const playerTurnUseCase = new PlayerTurnUseCase();
    playerTurnUseCase.execute(player, diceRoll);

    //Assert
    expect(player.score).toEqual(new Score(expectedScore));
  });
});
