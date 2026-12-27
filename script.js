let score = 0;
let time = 20;
let gameTimer = null;
let playing = false;
const scoreText = document.getElementById("score");
const timeText = document.getElementById("time");
const startBtn = document.getElementById("start-btn");
const box = document.getElementById("box");
const circle = document.getElementById("circle");
const statusText = document.getElementById("status");
function moveCircle() {
    // keep circle inside the box
    let maxX = box.clientWidth - circle.offsetWidth;
    let maxY = box.clientHeight - circle.offsetHeight;

    let x = Math.random() * maxX;
    let y = Math.random() * maxY;

    circle.style.left = x + "px";
    circle.style.top = y + "px";
}
function startGame() {
    score = 0;
    time = 20;
    playing = true;
    scoreText.textContent = score;
    timeText.textContent = time;
    statusText.textContent = "";
    circle.style.display = "block";
    startBtn.disabled = true;
    moveCircle();
    clearInterval(gameTimer);
    gameTimer = setInterval(function () {
        time--;
        timeText.textContent = time;
        if (time === 0) {
            clearInterval(gameTimer);
            playing = false;
            circle.style.display = "none";
            startBtn.disabled = false;
            statusText.textContent = "Game Over! Final score: " + score;
        }
    }, 1000);
}
circle.addEventListener("click", function () {
    if (!playing) return;
    score++;
    scoreText.textContent = score;
    moveCircle();
});
startBtn.addEventListener("click", startGame);