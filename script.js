// Mendapatkan elemen DOM
const lobby = document.getElementById("lobby");
const gameScreen = document.getElementById("gameScreen");
const playBtn = document.getElementById("playBtn");
const restartBtn = document.getElementById("restartBtn");
const gameBoard = document.getElementById("gameBoard");
const timerDisplay = document.getElementById("timer");
const movesDisplay = document.getElementById("moves");
const winMessage = document.getElementById("winMessage");
const finalMoves = document.getElementById("finalMoves");
const finalTime = document.getElementById("finalTime");

// Kartu dengan emoji buah dan makanan (20 kartu = 10 pasang)
let cards = ["🍎", "🍌", "🍇", "🍉", "🍓", "🍒", "🍍", "🍕", "🍦", "🚀"];
cards = [...cards, ...cards]; // duplicate pairs

let flippedCards = [];
let matched = 0;
let moves = 0;
let timer = 0;
let timerInterval;

// Start game
playBtn.addEventListener("click", () => {
    lobby.classList.add("hidden");
    gameScreen.classList.remove("hidden");
    winMessage.classList.add("hidden");
    startGame();
    window.scrollTo({ top: document.body.scrollHeight, behavior: "smooth" });
});

restartBtn.addEventListener("click", () => {
    winMessage.classList.add("hidden");
    startGame();
});

function startGame() {
    // reset
    gameBoard.innerHTML = "";
    flippedCards = [];
    matched = 0;
    moves = 0;
    timer = 0;
    clearInterval(timerInterval);
    timerDisplay.textContent = `Time: 0s`;
    movesDisplay.textContent = `Moves: 0`;

    // shuffle
    let shuffled = [...cards].sort(() => 0.5 - Math.random());

    // render
    shuffled.forEach(symbol => {
        const card = document.createElement("div");
        card.classList.add("card");
        card.dataset.symbol = symbol;
        card.innerHTML = "<div class='card-back'></div>";
        card.addEventListener("click", flipCard);
        gameBoard.appendChild(card);
    });

    // start timer
    timerInterval = setInterval(() => {
        timer++;
        timerDisplay.textContent = `Time: ${timer}s`;
    }, 1000);
}

function flipCard() {
    if (this.classList.contains("flipped") || this.classList.contains("matched")) return;
    if (flippedCards.length === 2) return;

    this.innerHTML = this.dataset.symbol;
    this.classList.add("flipped");
    flippedCards.push(this);

    if (flippedCards.length === 2) {
        moves++;
        movesDisplay.textContent = `Moves: ${moves}`;
        checkMatch();
    }
}

function checkMatch() {
    const [card1, card2] = flippedCards;
    if (card1.dataset.symbol === card2.dataset.symbol) {
        card1.classList.add("matched");
        card2.classList.add("matched");
        matched += 2;
        flippedCards = [];

        if (matched === cards.length) {
            clearInterval(timerInterval);
            finalMoves.textContent = moves;
            finalTime.textContent = timer;
            setTimeout(() => {
                winMessage.classList.remove("hidden");
            }, 500);
        }
    } else {
        setTimeout(() => {
            card1.innerHTML = "<div class='card-back'></div>";
            card2.innerHTML = "<div class='card-back'></div>";
            card1.classList.remove("flipped");
            card2.classList.remove("flipped");
            flippedCards = [];
        }, 800);
    }
}