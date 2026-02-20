let shots = 0;
let score = 0;
const maxShots = 5;
let waiting = false;

const goalMessages = [
  "beautiful strike. you're the number one scorer!",
  "unstoppable. too much skills detected",
  "pure class. solid work!",
  "top bins.",
  "legendary finish. you play almost as well as you love."
];

const missMessages = [
  "you missed but the next one is yours. you never give up",
  "oh no! a miss. you can still win though.",
  "a miss?? it's okay, I still believe in you, always",
  "my chellam still a champ even if he misses."
];

/* Guarantee at least 3 goals */
let outcomes = [];
while (outcomes.length < maxShots) {
  const goalsSoFar = outcomes.filter(Boolean).length;
  const remaining = maxShots - outcomes.length;

  if (remaining <= (3 - goalsSoFar)) {
    outcomes.push(true);
  } else {
    outcomes.push(Math.random() < 0.75);
  }
}

function goToStats() {
  showScreen("stats");
}

function startGame() {
  showScreen("game");
}

document.getElementById("goal-area").addEventListener("click", function(e) {

  if (shots >= maxShots || waiting) return;

  const rect = this.getBoundingClientRect();
  const x = e.clientX - rect.left;
  const y = e.clientY - rect.top;

  const ball = document.getElementById("ball");
  const keeper = document.getElementById("keeper");

  const xPercent = (x / rect.width) * 100;
  const yPercent = (y / rect.height) * 100;

  /* Move ball EXACTLY to click */
  ball.style.left = xPercent + "%";
  ball.style.top = yPercent + "%";

  const isGoal = outcomes[shots];

  if (isGoal) {
    /* Keeper dives wrong direction */
    keeper.style.left = xPercent < 50 ? "80%" : "20%";
  } else {
    /* Keeper dives to ball (save) */
    keeper.style.left = xPercent + "%";
  }

  let message;

  if (isGoal) {
    score++;
    message = goalMessages[Math.floor(Math.random() * goalMessages.length)];
  } else {
    message = missMessages[Math.floor(Math.random() * missMessages.length)];
  }

  shots++;
  document.getElementById("score").innerText = `score: ${score} / 5`;

  showPopup(message);
});

function showPopup(text) {
  waiting = true;
  document.getElementById("popup-text").innerText = text;
  document.getElementById("popup").classList.remove("hidden");
}

function closePopup() {
  document.getElementById("popup").classList.add("hidden");
  waiting = false;

  if (shots === maxShots) {
    setTimeout(() => showScreen("final"), 500);
  }
}

function showScreen(id) {
  document.querySelectorAll(".screen").forEach(screen =>
    screen.classList.add("hidden")
  );
  document.getElementById(id).classList.remove("hidden");
}
