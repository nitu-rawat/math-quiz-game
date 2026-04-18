alert("Welcome to the NITU Math Game! Enter your name to start playing.");
let players = [];
let currentTurn = 0;
let gameStarted = false;

let correctAnswer = 0;

// 🪙 COINS SYSTEM
let coins = {};

// INIT
window.onload = function () {

    document.getElementById("joinBtn").onclick = joinGame;
    document.getElementById("startBtn").onclick = startGame;
    document.getElementById("submitBtn").onclick = checkAnswer;
};

function joinGame() {

    let name = document.getElementById("playerName").value.trim();

    if (!name) {
        alert("Enter name");
        return;
    }

    if (players.includes(name)) {
        alert("Already joined");
        return;
    }

    players.push(name);
    coins[name] = 0;

    updatePlayers();

    document.getElementById("status").innerText =
        name + " joined 🎮";
}

function startGame() {

    if (players.length < 2) {
        alert("Need at least 2 players");
        return;
    }

    gameStarted = true;
    currentTurn = 0;

    document.getElementById("status").innerText =
        "🚀 Game Started!";

    nextQuestion();
}

function nextQuestion() {

    let a = Math.floor(Math.random() * 20);
    let b = Math.floor(Math.random() * 20);

    correctAnswer = a + b;

    document.getElementById("question").innerText =
        `Question: ${a} + ${b}`;

    updateTurn();
    showCoins();
}

function checkAnswer() {

    if (!gameStarted) {
        alert("Start game first");
        return;
    }

    let player = players[currentTurn];
    let ans = Number(document.getElementById("answer").value);

    if (ans === correctAnswer) {

        let reward = getRandomReward();

        coins[player] += reward.coins;

        document.getElementById("status").innerText =
            `🎉 ${player} correct! +${reward.coins} coins | ${reward.msg}`;

        // special reward
        if (reward.extraTurn) {
            document.getElementById("status").innerText += " 🔄 Extra Turn!";
        } else {
            nextTurn();
        }

        nextQuestion();

    } else {
        document.getElementById("status").innerText =
            "❌ Wrong Answer!";
    }

    document.getElementById("answer").value = "";
}

function getRandomReward() {

    let rewards = [
        { coins: 10, msg: "Nice +10 Coins 🎁" },
        { coins: 20, msg: "Lucky Bonus 💰" },
        { coins: 15, msg: "Great Job ⭐" },
        { coins: 10, msg: "Keep Going 🔥", extraTurn: true }
    ];

    return rewards[Math.floor(Math.random() * rewards.length)];
}

function nextTurn() {

    currentTurn++;

    if (currentTurn >= players.length) {
        currentTurn = 0;
    }
}

function updateTurn() {
    document.getElementById("turn").innerText =
        "Turn: " + players[currentTurn];
}

function updatePlayers() {

    let list = document.getElementById("playerList");
    list.innerHTML = "";

    players.forEach(p => {
        let li = document.createElement("li");
        li.innerText = `🎮 ${p} | 🪙 ${coins[p]}`;
        list.appendChild(li);
    });
}

function showCoins() {
    updatePlayers();
}