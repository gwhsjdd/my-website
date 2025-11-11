let score = 0;
let timeLeft = 10;
let isPlaying = false;

const btn = document.getElementById('clickBtn');
const scoreDisplay = document.getElementById('score');
const timerDisplay = document.getElementById('timer');

btn.addEventListener('click', () => {
  if (!isPlaying) startGame();
  if (timeLeft > 0) {
    score++;
    scoreDisplay.textContent = `Score: ${score}`;
  }
});

function startGame() {
  isPlaying = true;
  const countdown = setInterval(() => {
    timeLeft--;
    timerDisplay.textContent = `Time Left: ${timeLeft}s`;

    if (timeLeft <= 0) {
      clearInterval(countdown);
      isPlaying = false;
      timerDisplay.textContent = 'Game Over!';
      btn.disabled = true;
    }
  }, 1000);
}
