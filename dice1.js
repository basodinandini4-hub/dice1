const diceFaces = {
    1: [0,0,0,0,1,0,0,0,0],
    2: [1,0,0,0,0,0,0,0,1],
    3: [1,0,0,0,1,0,0,0,1],
    4: [1,0,1,0,0,0,1,0,1],
    5: [1,0,1,0,1,0,1,0,1],
    6: [1,0,1,1,0,1,1,0,1]
};

function createDice(diceElement, value) {
    diceElement.innerHTML = "";
    const face = diceFaces[value];
    for (let i = 0; i < 9; i++) {
        if(face[i] === 1) {
            const dot = document.createElement("div");
            dot.classList.add("dot");
            diceElement.appendChild(dot);
        } else {
            const dot = document.createElement("div");
            dot.style.width = "20px";
            dot.style.height = "20px";
            dot.style.margin = "0"; // empty space
            diceElement.appendChild(dot);
        }
    }
    // Add bounce animation
    diceElement.style.animation = "bounce 0.8s ease-in-out";
    diceElement.style.animationIterationCount = "1";
    // Remove animation after finishing
    diceElement.addEventListener('animationend', () => {
        diceElement.style.animation = "";
    });
}

function rollDice() {
    const dice1 = document.getElementById("dice1");
    const dice2 = document.getElementById("dice2");
    const message = document.getElementById("message");

    const roll1 = Math.floor(Math.random() * 6) + 1;
    const roll2 = Math.floor(Math.random() * 6) + 1;

    createDice(dice1, roll1);
    createDice(dice2, roll2);

    const total = roll1 + roll2;
    message.textContent = `You rolled a ${roll1} and a ${roll2}. Total: ${total}! 🎉`;

    if(roll1 === 1 && roll2 === 1) {
        message.textContent += " Snake Eyes! 😱";
    } else if(roll1 === 6 && roll2 === 6) {
        message.textContent += " Double Sixes! 🥳";
    }
}

// Initialize dice
createDice(document.getElementById("dice1"), 1);
createDice(document.getElementById("dice2"), 1);

// Button click event
document.getElementById("rollBtn").addEventListener("click", rollDice);
