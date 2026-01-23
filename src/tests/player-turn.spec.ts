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
  private value: number;
  constructor(value: number) {
    this.value = value;
  }

  score(): number {
    if(this.value === 1) {
      return 100;
    } else if (this.value === 5) {
      return 50;
    }
    return 0;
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
  constructor(numbers: number[]) {
    this.dices = numbers.map(number => new Dice(number));
  }

  computeScore(): Score {
    if(this.dices.length === 5) {
      if(this.hasFiveOfAKind()) {
        return this.computeFiveOfAKindScore();
      }
    }
    if(this.dices.length === 4) {
      if(this.hasFourOfAKind()) {
        return this.computeFourOfAKindScore();
      }
    }
    if(this.dices.length === 3) {
      if(this.hasThreeOfAKind()) {
        return this.computeThreeOfAKindScore();
      }
    }
    let score = new Score(0);
    let index = 0;
    while(index < this.dices.length) {
        score = score.add(this.dices[index].score());
        index++;
    }
    return score;
  }

  private computeThreeOfAKindScore(): Score {
    if (this.dices[0].isA(1)) {
      return new Score(1000);
    }
    return new Score(this.dices[0].getValue() * 100);
  }

  private hasThreeOfAKind() {
    return this.dices[0].getValue() === this.dices[1].getValue() && this.dices[1].getValue() === this.dices[2].getValue();
  }

  private hasFourOfAKind() {
    return this.dices[0].getValue() === this.dices[1].getValue() && this.dices[1].getValue() === this.dices[2].getValue() && this.dices[2].getValue() === this.dices[3].getValue();
  }

  private computeFourOfAKindScore() {
    if (this.dices[0].getValue() === 1) {
      return new Score(2000);
    }
    return new Score(this.dices[0].getValue() * 200);
  }

  private hasFiveOfAKind() {
    return this.dices[0].getValue() === this.dices[1].getValue() && this.dices[1].getValue() === this.dices[2].getValue() && this.dices[2].getValue() === this.dices[3].getValue() && this.dices[3].getValue() === this.dices[4].getValue();
  }

  private computeFiveOfAKindScore() {
    if (this.dices[0].getValue() === 1) {
      return new Score(4000);
    }
    return new Score(this.dices[0].getValue() * 400);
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
    //{dicesValue: [2, 2, 2, 1, 5], expectedScore: 350},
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
