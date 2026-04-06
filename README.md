# Guess My Number!

A browser-based number guessing game with a retro arcade aesthetic, built to practice DOM manipulation and event handling in vanilla JavaScript. The player tries to guess a secret number between 1 and 20, receiving feedback on each attempt while their score counts down — challenging them to guess correctly with as few tries as possible.

## Live Demo

**[Click here for a live demo](https://andres-rios-dev.github.io/guess-my-number/)**

## What I Learned

This project was built as part of **Section 7: JavaScript in the Browser — DOM & Events** from Jonas Schmedtmann's *"The Complete JavaScript Course 2025: From Zero to Expert!"*. It served as my first hands-on experience connecting JavaScript logic to a live webpage. Key takeaways included:

* **DOM Selection & Manipulation:** Using `document.querySelector()` to target specific HTML elements (`.message`, `.score`, `.number`, `.guess`) and dynamically update their `.textContent` and `.value` properties based on user interaction.
* **Event Handling:** Attaching `addEventListener('click', ...)` to the "Check!" and "Again!" buttons to capture user actions and trigger the core game logic — the fundamental mechanism that makes a static page interactive.
* **Game Logic with Conditionals:** Implementing the full guess-evaluation flow using nested `if/else` statements to handle edge cases: no input, out-of-range values, too high, too low, correct guess, and game over (score reaches zero).
* **Manipulating CSS Styles via JavaScript:** Changing `body.style.backgroundColor` to green on a win and dynamically expanding `secretDisplay.style.width` to reveal the answer — demonstrating how JS can control the visual presentation layer.
* **Highscore Persistence:** Implementing a session-based highscore system that compares the current score against the stored best on each win, and updates the DOM accordingly — an introduction to tracking state across multiple game rounds.
* **Refactoring & the DRY Principle:** Extracting the repeated `document.querySelector('.message').textContent = ...` pattern into a reusable `displayMessage()` helper function, reducing code duplication and improving maintainability.
* **State Management & Reset:** Building the "Again!" button handler to fully reset all game state variables (`secretNumber`, `scoreNumber`, `guessNumber`) and restore every DOM element to its initial value — ensuring a clean restart without a page reload.

## Purpose

This project was created as part of **Jonas Schmedtmann's "The Complete JavaScript Course 2025"** (Section 7: JavaScript in the Browser — DOM & Events). It served as a focused exercise to bridge the gap between learning JavaScript as a language and using it to **build interactive web applications**. The main goal was to understand how the DOM connects HTML structure to JavaScript logic, and to practice the core workflow of selecting elements, listening for events, and updating the UI in response.
