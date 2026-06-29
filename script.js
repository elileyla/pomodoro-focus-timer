const timerEl = document.getElementById('timer');
const modeLabel = document.getElementById('modeLabel');
let duration = 25 * 60;
let current = duration;
let interval = null;

function renderTime() {
  const minutes = String(Math.floor(current / 60)).padStart(2, '0');
  const seconds = String(current % 60).padStart(2, '0');
  timerEl.textContent = `${minutes}:${seconds}`;
}

function startTimer() {
  if (interval) return;
  interval = setInterval(() => {
    if (current > 0) {
      current--;
      renderTime();
    } else {
      clearInterval(interval);
      interval = null;
      alert('Session complete!');
    }
  }, 1000);
}

function pauseTimer() {
  clearInterval(interval);
  interval = null;
}

function resetTimer() {
  pauseTimer();
  current = duration;
  renderTime();
}

document.getElementById('startBtn').addEventListener('click', startTimer);
document.getElementById('pauseBtn').addEventListener('click', pauseTimer);
document.getElementById('resetBtn').addEventListener('click', resetTimer);
document.getElementById('focusMode').addEventListener('click', () => {
  duration = 25 * 60;
  current = duration;
  modeLabel.textContent = 'Focus Session';
  renderTime();
});
document.getElementById('breakMode').addEventListener('click', () => {
  duration = 5 * 60;
  current = duration;
  modeLabel.textContent = 'Short Break';
  renderTime();
});

renderTime();
