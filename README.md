# Guess The Number

A small browser game built while learning HTML, CSS, and JavaScript. Pick a difficulty, guess the hidden number, and use the higher-or-lower hints to find it before you run out of tries.

## Run the game

No installation or build step is needed. Open `number_game.html` in a web browser to play. The page loads its styles from `another.css` and its game logic from `number_game.js`, so keep the three files together.

## How to play

1. Select **Start** to reveal the difficulty choices.
2. Choose a difficulty to generate a random number and begin.
3. Enter a guess and select **Enter**. You can also press Enter in the input field.
4. Read the hint, then keep guessing until you find the number or run out of tries.
5. Select **Play Again** to return to the start screen.

| Difficulty | Number range | Guesses |
| --- | ---: | ---: |
| Easy | 1 to 10 | 5 |
| Medium | 1 to 100 | 7 |
| Hard | -500 to 500 | 10 |

## Project files

- `number_game.html` — page content and controls.
- `another.css` — layout, sizing, and visibility styles for the screens.
- `number_game.js` — random number selection, guess checking, hints, attempt tracking, and win/loss/replay flow.

## Notes

The game uses an image of Senku from Dr. Stone loaded from an external URL, so that image requires an internet connection. The selected number is also written to the browser console while a round starts, which can be useful when exploring or debugging the JavaScript.
