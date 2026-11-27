# Rock Paper Scissors Game

A simple and interactive **Rock Paper Scissors** game built using HTML, CSS, and JavaScript. Play against the computer, which randomly selects rock, paper, or scissors for every round.

## Features

- **Player vs Computer:** Play against the computer by choosing Rock, Paper, or Scissors.
- **Random Computer Choice:** The computer makes an unbiased random choice for every round.
- **Instant Results:** Automatically compares both choices and displays whether you win, lose, or draw.
- **Score Tracking:** Keeps track of wins, losses, and ties.
- **Persistent Score:** Uses browser LocalStorage to save scores, so your progress remains available even after refreshing or closing the browser.
- **Reset Game:** Reset your scores and start a fresh game whenever you want.

## Tech Stack

- HTML5 – Structure of the game.
- CSS3 – Styling and layout.
- JavaScript – Game logic and interactivity.
- LocalStorage – Persistent score management.

## Project Structure

```text
rock-paper-scissors/
│
├── index.html
├── styles/
│   └── style.css
├── scripts/
│   └── rps.js
└── images/
    ├── rock-emoji.png
    ├── paper-emoji.png
    └── scissors-emoji.png
```

## How to Play

1. Open the game in your browser.
2. Choose Rock, Paper, or Scissors.
3. The computer randomly selects its choice.
4. The game compares both choices and displays the result.
5. Your score is automatically updated and saved.
6. Click **Reset Game** to clear your score and start again.

## Game Rules

| Your Choice | Computer's Choice | Result |
|---|---|---|
| Rock | Scissors | Win |
| Rock | Paper | Lose |
| Paper | Rock | Win |
| Paper | Scissors | Lose |
| Scissors | Paper | Win |
| Scissors | Rock | Lose |
| Same choices | Same choices | Tie |

## JavaScript Functions

The game logic is organized into four main functions:

- **`playGame(playerChoice)`** – Handles each round, gets the computer's choice, compares both choices, determines the result, and updates the score.
- **`getComputerChoice()`** – Generates a random choice for the computer (Rock, Paper, or Scissors).
- **`resetScore()`** – Clears the stored score from LocalStorage.
- **`resetGame()`** – Resets the game state and updates the displayed score.

## Run Locally

1. Clone this repository:

   ```bash
   git clone <your-repository-url>
   ```

2. Open the project folder.
3. Open `index.html` in your browser.
4. Start playing!

## Concepts Practiced

This project helped me practice:

- JavaScript functions and parameters.
- Conditional statements and game logic.
- Random number generation using `Math.random()`.
- DOM manipulation and event handling.
- Browser LocalStorage for persistent data.
- Organizing HTML, CSS, and JavaScript into separate files.

---

**Built with HTML, CSS, and JavaScript.**