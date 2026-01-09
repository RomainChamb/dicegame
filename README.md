# Dicegame

## Purpose

The purpose of developing this game is to practice TDD and software design.

My goal is to be able to implement the dice game I love to play and to deploy it.

## Rules

### Objectives

The goal is to reach a goal of 10 000 points.

### Rules :

#### Rules 1
- if your score is rounded (example: 100, 200, 3500, ...), you can choose to keep it and stop your turn or roll the remaining dice to try to score more points

##### Example
- you roll the dice. Two of them scored a total of 100 points.

You can :
- stop there and save the 100 points
- roll the remaining 3 dices to try to add more points

#### Rule 2
- if your score ends with 50 (example: 50, 350, 9 550), you cannot stops and must roll the remaining dice

##### Example
- you roll the dice. One of them scored a total of 50 points
- 
You must roll the four remaining dices.

#### Rule 3
- if all your five dice scored (in one or more rolls), you must roll them all again

##### Example 1
You roll the dice and all of them scored a total of 1 100 points.

You must roll the five dices again

##### Example 2
You roll the dice, two of them scored a total of 200 points.

You choose to roll the three remaining dices, and the three scored a total of 200 points. Making your current score 400 points.

You must roll again the five dices.

#### Rule 4
- At the end of your turn your roll score adds up to your score

#### Example
You have an actual score of 400 points.

You roll the dice and two of them scored a total of 100 points.

You decide to stop.

Your actual score is updated to 500 points.

#### Rule 5
- if your roll score is 0 your turn end and you loose the roll score you may previously have scored.

##### Example 1
You have a score of 100 points.

You roll the dice. None of them scored. Your roll score is 0 and your turn ends.

Your score is still of 100 points.

##### Example 2
You have a score of 500 points.

You roll the dice. Two of them scored a total of 100 points. Your score is 500 and your roll score is 100 points.

You choose to continue and roll the three remaining dice. And score 0 points.

Your roll score is 0 and your turn ends. Your score remains 500 points.

#### Rule 6
- if you score + you roll score is above 10 000 points, your turns stop

##### Example 1
Your score is 9900.

You roll the dices and score 200 points. Your hypothetical score is 10 100, which is greater than 10 000.

Your turn ends. Your score remains 10 000.

##### Example 2
Your score is 9900.

You roll the dices and score 100 points. Your score is 10 000 points. You win !


### How to score points

#### Rule 1
Only 1 and 5 scores.
If you optain a 1 you score 100 points.
If you obtain a 5 you score 50 points.

##### Example 1 :
- after rolling the five dice you obtain: 1 2 3 3 4
- This means you score 100 + 0 + 0 + 0 + 0 = 100 points

##### Example 2 :
- after rolling the five dice you obtain: 1 1 3 3 4
- This means you score 100 + 100 + 0 + 0 + 0 = 200 points

##### Example 3 :
- after rolling the five dice you obtain: 5 2 3 3 4
- This means you score 50 + 0 + 0 + 0 + 0 = 50 points

##### Example 4 :
- after rolling the five dice you obtain: 5 5 1 3 4
- This means you score 50 + 50 + 0 + 0 + 0 = 200 points

#### Rule 2
If you get three identical values, your score is the value * 100. Except for one, you get 1 000 points.

##### Example 1
You roll the dice and get 2 2 2 3 4.
You score 2 * 100 + 0 + 0 = 200

##### Example 1
You roll the dice and get 1 1 1 3 4.
You score 1 * 1000 + 0 + 0 = 1000

#### Rule 2
If you get four identical values, your score is the value * 200. Except for one, you get 2 000 points.

##### Example 1
You roll the dice and get 3 3 3 3 4.
You score 3 * 200 + 0 + 0 = 600

##### Example 1
You roll the dice and get 1 1 1 1 4.
You score 1 * 2000 + 0 + 0 = 2000

#### Rule 3
If you get five identical values, your score is the value * 400. Except for one, you get 4 000 points.

##### Example 1
You roll the dice and get 5 5 5 5 5.
You score 5 * 400 + 0 + 0 = 2000

##### Example 1
You roll the dice and get 1 1 1 1 1.
You score 1 * 4000 + 0 + 0 = 4000


## Technical informations
This project was generated using [Angular CLI](https://github.com/angular/angular-cli) version 21.0.2.

### Development server

To start a local development server, run:

```bash
ng serve
```

Once the server is running, open your browser and navigate to `http://localhost:4200/`. The application will automatically reload whenever you modify any of the source files.

### Code scaffolding

Angular CLI includes powerful code scaffolding tools. To generate a new component, run:

```bash
ng generate component component-name
```

For a complete list of available schematics (such as `components`, `directives`, or `pipes`), run:

```bash
ng generate --help
```

### Building

To build the project run:

```bash
ng build
```

This will compile your project and store the build artifacts in the `dist/` directory. By default, the production build optimizes your application for performance and speed.

### Running unit tests

To execute unit tests with the [Vitest](https://vitest.dev/) test runner, use the following command:

```bash
ng test
```

### Running end-to-end tests

For end-to-end (e2e) testing, run:

```bash
ng e2e
```

Angular CLI does not come with an end-to-end testing framework by default. You can choose one that suits your needs.

### Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.
