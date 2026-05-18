const cat = document.getElementById("cat");
const comb = document.getElementById("comb");
const scoreBoard = document.getElementById("scoreBoard");
const gameOverScreen = document.getElementById("gameOverScreen");
const restartBtn = document.getElementById("restartBtn");

const turnSound = document.getElementById("turnSound");
const gameOverSound = document.getElementById("gameOverSound");

let score = 0;
let catLooking = false;
let gameEnded = false;

let mouseX = 0;
let mouseY = 0;

let audioUnlocked = false;

document.addEventListener("mousemove", (e) => {

    if(!audioUnlocked){

        turnSound.volume = 1;
        gameOverSound.volume = 1;

        turnSound.play().then(() => {
            turnSound.pause();
            turnSound.currentTime = 0;
        });

        gameOverSound.play().then(() => {
            gameOverSound.pause();
            gameOverSound.currentTime = 0;
        });

        audioUnlocked = true;

    }

    mouseX = e.clientX;
    mouseY = e.clientY;

    comb.style.left = mouseX + "px";
    comb.style.top = mouseY + "px";

    if(gameEnded) return;

    const rect = cat.getBoundingClientRect();

    const insideCat =
        mouseX > rect.left &&
        mouseX < rect.right &&
        mouseY > rect.top &&
        mouseY < rect.bottom;

    if(insideCat && !catLooking){

        score++;

        scoreBoard.innerText = "Score: " + score;

    }

});

function lookBack(){

    if(gameEnded) return;

    catLooking = true;

    turnSound.pause();
    turnSound.currentTime = 0;

    turnSound.play();

    cat.src = "assets/cat-look.png";

    let dangerActive = false;

    const activateDanger = setTimeout(() => {

        dangerActive = true;

    }, 500);

    const checkInterval = setInterval(() => {

        if(gameEnded) return;

        if(!catLooking){

            clearInterval(checkInterval);
            return;

        }

        const rect = cat.getBoundingClientRect();

        const insideCat =
            mouseX > rect.left &&
            mouseX < rect.right &&
            mouseY > rect.top &&
            mouseY < rect.bottom;

        if(dangerActive && insideCat){

            clearInterval(checkInterval);

            endGame();

        }

    }, 30);

    const lookDuration = Math.random() * 500 + 700;

    setTimeout(() => {

        clearTimeout(activateDanger);

        clearInterval(checkInterval);

        catLooking = false;

        cat.src = "assets/cat-back.png";

    }, lookDuration);

}

function randomTurn(){

    if(gameEnded) return;

    const randomTime = Math.random() * 3000 + 2500;

    setTimeout(() => {

        lookBack();

        randomTurn();

    }, randomTime);

}

function endGame(){

    if(gameEnded) return;

    gameEnded = true;

    gameOverSound.pause();
    gameOverSound.currentTime = 0;

    gameOverSound.play();

    gameOverScreen.style.display = "flex";

}

restartBtn.addEventListener("click", () => {

    location.reload();

});

randomTurn();