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

  add(score: number): Score {
    return new Score(this.value + score);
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

  score() {
    if(this.value === 1) {
      return 100;
    } else if (this.value === 5) {
      return 50;
    }
    return 0;
  }
}

class Dices {
  private dices: Dice[];
  constructor(numbers: number[]) {
    this.dices = numbers.map(number => new Dice(number));
  }

  computeScore(): Score {
    let score = new Score(0);
    if(this.dices.length >= 1) {
      if(this.dices[0].value === 1) {
        score = score.add(this.dices[0].score());
      } else if (this.dices[0].value === 5) {
        score = score.add(this.dices[0].score());
      }
    }
    if(this.dices.length >= 2) {
      if(this.dices[1].value === 1) {
        score = score.add(this.dices[1].score());
      } else if (this.dices[1].value === 5) {
        score = score.add(this.dices[1].score());
      }
    }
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
  it.each([
    {dicesValue: [1, 1], expectedScore: 200},
    { dicesValue: [1, 5], expectedScore: 150}
  ])('a playser rolling two dice $dicesValue should score $expectedScore points', ({dicesValue, expectedScore}) => {
    // Arrange
    const player = new Player('player1');
    const diceRoll = new Dices(dicesValue);

    //Acte
    const playerTurnUseCase = new PlayerTurnUseCase();
    playerTurnUseCase.execute(player, diceRoll);

    //Assert
    expect(player.score).toEqual(new Score(expectedScore));
  })
});
