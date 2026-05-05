const shape = document.getElementById('shape');
const timeDisplay = document.getElementById('time');
const gameArea = document.getElementById('game-area');

let start = new Date().getTime();

function getRandomColor() {
    const letters = '0123456789ABCDEF';
    let color = '#';
    for (let i = 0; i < 6; i++) {
        color += letters[Math.floor(Math.random() * 16)];
    }
    return color;
}

function makeShapeAppear() {
    const gameAreaRect = gameArea.getBoundingClientRect();
    const maxTop = gameAreaRect.height - 100; // 100 is max shape size
    const maxLeft = gameAreaRect.width - 100;

    const top = Math.random() * maxTop;
    const left = Math.random() * maxLeft;
    const width = (Math.random() * 100) + 50; // Random size between 50 and 150
    const height = width; // Keep it square-ish for now, or circle

    // Random shape (circle or square)
    if (Math.random() > 0.5) {
        shape.style.borderRadius = "50%";
    } else {
        shape.style.borderRadius = "0";
    }

    shape.style.backgroundColor = getRandomColor();
    shape.style.width = width + "px";
    shape.style.height = width + "px"; // Keep aspect ratio 1:1

    shape.style.top = top + "px";
    shape.style.left = left + "px";

    shape.style.display = "block";

    start = new Date().getTime();
}

function appearAfterDelay() {
    setTimeout(makeShapeAppear, Math.random() * 2000);
}

appearAfterDelay();

shape.onclick = function () {
    shape.style.display = "none";

    const end = new Date().getTime();
    const timeTaken = (end - start) / 1000;

    timeDisplay.innerHTML = timeTaken;

    appearAfterDelay();
}
