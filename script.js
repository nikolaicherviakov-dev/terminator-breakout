const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');
const music = document.getElementById('terminatorMusic');
const startScreen = document.getElementById('startScreen');
const startButton = document.getElementById('startButton');
const gameOverScreen = document.getElementById('gameOverScreen');

const W = canvas.width;
const H = canvas.height;
let gameOver = false;
let gameStarted = false; // Игра не начнется сама

const ball = { radius: 6, x: W / 2, y: H - 30, dx: 1, dy: -1 };
const paddle = { height: 12, width: 90, x: (W - 90) / 2, y: H - 20, speed: 3 };

const brick = { rowCount: 5, columnCount: 8, width: 85, height: 20, padding: 10, offsetTop: 50, offsetLeft: 35 };
const colors = ["#ff00ff", "#00ffff", "#ffff00", "#ff6600", "#ff0000"];
let bricks = [];

for (let c = 0; c < brick.columnCount; c++) {
    bricks[c] = [];
    for (let r = 0; r < brick.rowCount; r++) {
        bricks[c][r] = { x: 0, y: 0, status: 1, color: colors[r] };
    }
}

let rightPressed = false;
let leftPressed = false;

document.addEventListener("keydown", (e) => {
    if (e.key === "Right" || e.key === "ArrowRight") rightPressed = true;
    if (e.key === "Left" || e.key === "ArrowLeft") leftPressed = true;
});
document.addEventListener("keyup", (e) => {
    if (e.key === "Right" || e.key === "ArrowRight") rightPressed = false;
    if (e.key === "Left" || e.key === "ArrowLeft") leftPressed = false;
});

function drawBall() {
    ctx.beginPath();
    ctx.arc(ball.x, ball.y, ball.radius, 0, Math.PI * 2);
    ctx.fillStyle = "#00ffff";
    ctx.fill();
    ctx.closePath();
}

function drawPaddle() {
    ctx.beginPath();
    ctx.rect(paddle.x, paddle.y, paddle.width, paddle.height);
    ctx.fillStyle = "#ff00ff";
    ctx.fill();
    ctx.closePath();
}

function drawBricks() {
    for (let c = 0; c < brick.columnCount; c++) {
        for (let r = 0; r < brick.rowCount; r++) {
            if (bricks[c][r].status === 1) {
                let bx = c * (brick.width + brick.padding) + brick.offsetLeft;
                let by = r * (brick.height + brick.padding) + brick.offsetTop;
                bricks[c][r].x = bx;
                bricks[c][r].y = by;
                ctx.beginPath();
                ctx.rect(bx, by, brick.width, brick.height);
                ctx.fillStyle = bricks[c][r].color;
                ctx.fill();
                ctx.closePath();
            }
        }
    }
}

function collisionDetection() {
    for (let c = 0; c < brick.columnCount; c++) {
        for (let r = 0; r < brick.rowCount; r++) {
            let b = bricks[c][r];
            if (b.status === 1) {
                if (ball.x > b.x && ball.x < b.x + brick.width && ball.y > b.y && ball.y < b.y + brick.height) {
                    ball.dy = -ball.dy;
                    b.status = 0;
                }
            }
        }
    }
}

function showGameOver() {
    gameOver = true;
    gameOverScreen.classList.remove('hidden');
    music.pause();
}

function update() {
    if (rightPressed && paddle.x < W - paddle.width) paddle.x += paddle.speed;
    if (leftPressed && paddle.x > 0) paddle.x -= paddle.speed;

    ball.x += ball.dx;
    ball.y += ball.dy;

    if (ball.x + ball.dx > W - ball.radius || ball.x + ball.dx < ball.radius) ball.dx = -ball.dx;
    if (ball.y + ball.dy < ball.radius) ball.dy = -ball.dy;
    else if (ball.y + ball.dy > H - ball.radius) {
        if (ball.x > paddle.x && ball.x < paddle.x + paddle.width) ball.dy = -ball.dy;
        else showGameOver();
    }
    collisionDetection();
}

function draw() {
    if (gameOver || !gameStarted) return;
    ctx.clearRect(0, 0, W, H);
    drawBricks();
    drawPaddle();
    drawBall();
    update();
    requestAnimationFrame(draw);
}

// Логика кнопки старта
startButton.addEventListener('click', () => {
    gameStarted = true;
    startScreen.classList.add('hidden'); // Убираем стартовый экран
    music.play(); // Музыка заиграет мгновенно!
    draw(); // Запускаем цикл отрисовки
});