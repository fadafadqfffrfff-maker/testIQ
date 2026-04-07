const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');
const scoreDisplay = document.getElementById('score');
const highscoreDisplay = document.getElementById('highscore');
const playButton = document.getElementById('playButton');

const dinoImage = new Image();
dinoImage.src = 'https://i.pinimg.com/736x/58/3e/68/583e68fe0ccba3cc85b2e845483eaa50.jpg';
dinoImage.crossOrigin = 'anonymous';

const groundHeight = 34;
const gravity = 0.8;
const jumpSpeed = -15;

let gameSpeed = 6;
let score = 0;
let highscore = 0;
let gameOver = false;
let started = false;
let frameCount = 0;

const player = {
  x: 80,
  y: canvas.height - groundHeight - 80,
  width: 80,
  height: 80,
  dy: 0,
  jumping: false,
};

const obstacles = [];

function resetGame() {
  score = 0;
  gameSpeed = 6;
  gameOver = false;
  started = false;
  frameCount = 0;
  obstacles.length = 0;
  player.y = canvas.height - groundHeight - player.height;
  player.dy = 0;
  player.jumping = false;
  scoreDisplay.textContent = score;
  updatePlayButton();
}

function updatePlayButton() {
  if (gameOver) {
    playButton.textContent = 'Main Lagi';
    playButton.disabled = false;
  } else if (!started) {
    playButton.textContent = 'Mulai Game';
    playButton.disabled = false;
  } else {
    playButton.textContent = 'Sedang Berlangsung';
    playButton.disabled = true;
  }
}

function drawCactus(obs) {
  ctx.fillStyle = '#2fa834';
  ctx.strokeStyle = '#1c7a28';
  ctx.lineWidth = 2;
  const stemWidth = obs.width * 0.45;
  const armWidth = stemWidth * 0.7;
  const armHeight = obs.height * 0.35;
  const stemX = obs.x + (obs.width - stemWidth) / 2;
  const stemY = obs.y;

  // main stem
  ctx.fillRect(stemX, stemY, stemWidth, obs.height);
  ctx.strokeRect(stemX, stemY, stemWidth, obs.height);

  // left arm
  ctx.fillRect(stemX - armWidth * 0.6, stemY + obs.height * 0.25, armWidth, armHeight);
  ctx.strokeRect(stemX - armWidth * 0.6, stemY + obs.height * 0.25, armWidth, armHeight);

  // right arm
  ctx.fillRect(stemX + stemWidth - armWidth * 0.4, stemY + obs.height * 0.15, armWidth, armHeight);
  ctx.strokeRect(stemX + stemWidth - armWidth * 0.4, stemY + obs.height * 0.15, armWidth, armHeight);

  // top ring
  ctx.beginPath();
  ctx.moveTo(stemX, stemY + 6);
  ctx.lineTo(stemX + stemWidth, stemY + 6);
  ctx.stroke();
}

function spawnObstacle() {
  const height = 40 + Math.random() * 35;
  obstacles.push({
    x: canvas.width + 20,
    y: canvas.height - groundHeight - height,
    width: 24 + Math.random() * 30,
    height,
    type: 'cactus',
  });
}

function update() {
  if (!started) return;
  if (gameOver) return;

  frameCount += 1;
  if (frameCount % 90 === 0) {
    spawnObstacle();
  }

  player.dy += gravity;
  player.y += player.dy;

  if (player.y + player.height >= canvas.height - groundHeight) {
    player.y = canvas.height - groundHeight - player.height;
    player.dy = 0;
    player.jumping = false;
  }

  for (let i = obstacles.length - 1; i >= 0; i -= 1) {
    const obs = obstacles[i];
    obs.x -= gameSpeed;

    if (obs.x + obs.width < 0) {
      obstacles.splice(i, 1);
      score += 1;
      scoreDisplay.textContent = score;
      if (score % 10 === 0) {
        gameSpeed += 0.5;
      }
    }

    const collision =
      player.x < obs.x + obs.width &&
      player.x + player.width > obs.x &&
      player.y < obs.y + obs.height &&
      player.y + player.height > obs.y;

    if (collision) {
      gameOver = true;
      started = false;
      highscore = Math.max(highscore, score);
      highscoreDisplay.textContent = highscore;
      updatePlayButton();
    }
  }
}

function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  ctx.fillStyle = '#1e1e1e';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.fillStyle = '#444';
  ctx.fillRect(0, canvas.height - groundHeight, canvas.width, groundHeight);

  ctx.drawImage(dinoImage, player.x, player.y, player.width, player.height);

  obstacles.forEach(obs => {
    drawCactus(obs);
  });

  ctx.fillStyle = '#fff';
  ctx.font = '18px Arial';
  ctx.fillText('Skor: ' + score, 16, 24);

  if (!started) {
    ctx.fillStyle = 'rgba(0, 0, 0, 0.65)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = '#fff';
    ctx.font = '24px Arial';
    ctx.textAlign = 'center';
    ctx.fillText(gameOver ? 'Game Over! Klik untuk main lagi.' : 'Klik atau tekan Spasi / Atas untuk mulai.', canvas.width / 2, canvas.height / 2);
    ctx.textAlign = 'left';
  }
}

function loop() {
  update();
  draw();
  requestAnimationFrame(loop);
}

function jump() {
  if (gameOver) return;
  if (!started) {
    started = true;
    updatePlayButton();
  }
  if (!player.jumping) {
    player.dy = jumpSpeed;
    player.jumping = true;
  }
}

window.addEventListener('keydown', event => {
  if (event.code === 'Space' || event.code === 'ArrowUp') {
    event.preventDefault();
    if (gameOver) {
      resetGame();
    }
    if (!started) {
      started = true;
      updatePlayButton();
    }
    jump();
  }
});

playButton.addEventListener('click', () => {
  if (gameOver) {
    resetGame();
  }
  started = true;
  updatePlayButton();
});

canvas.addEventListener('click', () => {
  if (gameOver) {
    resetGame();
    updatePlayButton();
  } else {
    jump();
  }
});

resetGame();
loop();
