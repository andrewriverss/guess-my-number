'use strict';

// APP STATE
let secretNumber = Math.trunc(Math.random() * 20) + 1;
let guessNumber = 0;
let scoreNumber = 20;
let highscoreNumber = 0;

// DOM ELEMENTS
const checkBtn = document.querySelector('.check');
const againBtn = document.querySelector('.again');
const secretDisplay = document.querySelector('.number');
const guessDisplay = document.querySelector('.guess');
const scoreDisplay = document.querySelector('.score');
const highscoreDisplay = document.querySelector('.highscore');
const body = document.querySelector('body');

const displayMessage = function (message) {
    document.querySelector('.message').textContent = message;
}

checkBtn.addEventListener('click', function () {
    guessNumber = Number(guessDisplay.value);

    if (!guessNumber) {
        displayMessage('⛔ No number!');
    } else if (guessNumber >= 1 && guessNumber <= 20) {
        if (guessNumber !== secretNumber && scoreNumber > 1) {
            scoreNumber--;
            scoreDisplay.textContent = scoreNumber;
            displayMessage(guessNumber > secretNumber ? '📈 Too high!' : '📉 Too low!');
        } else if (guessNumber === secretNumber) {
            displayMessage('🎉 Correct number!');
            secretDisplay.textContent = secretNumber;
            secretDisplay.style.width = '30rem';
            guessDisplay.disabled = true;
            body.style.backgroundColor = '#60b347';
            if (scoreNumber > highscoreNumber) {
                highscoreNumber = scoreNumber;
                highscoreDisplay.textContent = highscoreNumber;
            }
        } else {
            scoreNumber = scoreNumber > 0 ? scoreNumber - 1 : 0;
            scoreDisplay.textContent = scoreNumber;
            displayMessage('💥 You lost the game!');
            guessDisplay.disabled = true;
        }
    } else {
        displayMessage('⛔ Input number from 1-20');
    }

})

againBtn.addEventListener('click', function () {
    secretNumber = Math.trunc(Math.random() * 20) + 1;
    guessNumber = 0;
    scoreNumber = 20;
    secretDisplay.textContent = '?';
    secretDisplay.style.width = '15rem';
    guessDisplay.value = '';
    guessDisplay.disabled = false;
    scoreDisplay.textContent = '20';
    displayMessage('Start guessing...');
    body.style.backgroundColor = '#222';
})