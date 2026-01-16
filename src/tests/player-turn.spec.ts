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
  it('a player rolling one dice [1] should score 100 points', () => {
    // Arrange
    const player = new Player('player1');
    const diceRoll = new Dices([1]);

    //Acte
    const playerTurnUseCase = new PlayerTurnUseCase();
    playerTurnUseCase.execute(player, diceRoll);

    //Assert
    expect(player.score).toEqual(new Score(100));
  });

  it('a player rolling one dice [5] should score 50 points', () => {
    // Arrange
    const player = new Player('player1');
    const diceRoll = new Dices([5]);

    //Acte
    const playerTurnUseCase = new PlayerTurnUseCase();
    playerTurnUseCase.execute(player, diceRoll);

    //Assert
    expect(player.score).toEqual(new Score(50));
  });

  it('a player rolling one dice [2] should score 0 points', () => {
    // Arrange
    const player = new Player('player1');
    const diceRoll = new Dices([2]);

    //Acte
    const playerTurnUseCase = new PlayerTurnUseCase();
    playerTurnUseCase.execute(player, diceRoll);

    //Assert
    expect(player.score).toEqual(new Score(0));
  });
});
