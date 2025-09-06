const display = document.getElementById('display');
let time = null;
let startTime = null;
let elapsedTime = 0;
let isRunning = false;

function start() {
  if (!isRunning) {
    startTime = Date.now() - elapsedTime;
    time = setInterval(update, 10);
    isRunning = true;
  }
}

function stop() {
  if (isRunning) {
    clearInterval(time);
    isRunning = false;
  }
}

function reset() {
  clearInterval(time);
  isRunning = false;
  elapsedTime = 0;
  display.textContent = '00:00:00:00';
  
}

function update() {
  const currentTime = Date.now();
  elapsedTime = currentTime - startTime;

  let hours = String(Math.floor(elapsedTime / (1000 * 60 * 60))).padStart(2, '0');
  let minutes = String(Math.floor((elapsedTime / (1000 * 60)) % 60)).padStart(2, '0');
  let seconds = String(Math.floor((elapsedTime / 1000) % 60)).padStart(2, '0');
  let milliseconds = String(Math.floor((elapsedTime % 1000) / 10)).padStart(2, '0');

  display.textContent = `${hours}:${minutes}:${seconds}:${milliseconds}`;
}



