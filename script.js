'use strict';

// console.log(document.querySelector('.message').textContent);
// document.querySelector('.message').textContent = 'Correct number';

// document.querySelector('.number').textContent = 13;
// document.querySelector('.score').textContent = 10;

// document.querySelector('.guess').value = 23;
// console.log(document.querySelector('.guess').value);

let secretnumber = Math.trunc(Math.random() * 20 + 1);
console.log(secretnumber);
let score = 20;
let highscore = 0;
const displayMessage = function (message) {
  document.querySelector('.message').textContent = message;
};
document.querySelector('.number').textContent = '?';
document.querySelector('.check').addEventListener('click', function () {
  const guess = Number(document.querySelector('.guess').value);
  console.log(guess);

  // when no number entered
  if (!guess) {
    // document.querySelector('.message').textContent = 'No number';
    displayMessage('No number;');
    //when guess is correct
  } else if (guess === secretnumber) {
    // document.querySelector('.message').textContent = 'Correct answer👍';
    displayMessage('Correct answer 👍');
    document.querySelector('.number').textContent = secretnumber;
    document.querySelector('body').style.backgroundColor = '#60b347';
    document.querySelector('.number').style.width = '30rem';
    if (score > highscore) {
      highscore = score;
      document.querySelector('.highscore').textContent = highscore;
    }
    // when guessing number is too high changed to when guessing is wrong
  } else if (guess !== secretnumber) {
    if (score > 1) {
      // document.querySelector('.message').textContent =
      // guess > secretnumber ? 'Too high' : 'Too low';
      displayMessage(guess > secretnumber ? 'Too high' : 'Too low');
      score = score - 1;
      document.querySelector('.score').textContent = score;
    } else {
      // document.querySelector('.message').textContent = 'You lose the game';
      displayMessage('You lose the game');
      document.querySelector('.score').textContent = 0;
    }
    //when guessing number is too low
    // } else if (guess < secretnumber) {
    //   if (score < 1) {
    //     document.querySelector('.message').textContent = 'Too low';
    //     score = score - 1;
    //     document.querySelector('.score').textContent = score;
    //     //when game finished
  } else {
    document.querySelector('.message').textContent = 'You lose the game';
    document.querySelector('.score').textContent = 0;
  }
});

document.querySelector('.again').addEventListener('click', function () {
  score = 20;
  secretnumber = Math.trunc(Math.random() * 20 + 1);
  document.querySelector('.number').textContent = '?';
  // document.querySelector('.message').textContent = 'Start guessing';
  displayMessage('Start gurssing......');
  document.querySelector('.score').textContent = score;
  document.querySelector('body').style.backgroundColor = '#222';
  document.querySelector('.number').style.width = '15rem';
  document.querySelector('.guess').value = '';
});
