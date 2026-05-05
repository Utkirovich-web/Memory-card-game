const cards = document.querySelectorAll(".card");
const changingSpan = document.querySelector(".changing_span");

let firstCard = null;
let secondCard = null;
let lockBoard = false;

const values = ["🍎", "🚗", "🐶", "⚽", "🔥", "🎧", "🌙", "🍕"];

let gameValues = [...values, ...values];

gameValues = gameValues.sort(() => Math.random() - 0.5);

cards.forEach((card, index) => {
  card.querySelector(".back").textContent = gameValues[index];
});

cards.forEach((card) => {
  card.addEventListener("click", () => {
    if (lockBoard) return;
    if (card.classList.contains("flipped")) return;

    card.classList.add("flipped");

    if (!firstCard) {
      firstCard = card;
      return;
    }

    secondCard = card;
    lockBoard = true;

    checkMatch(firstCard, secondCard);
  });
});

function checkMatch(f, s) {
  const firstChoosen = firstCard.querySelector(".back").textContent;
  const secondChoosen = secondCard.querySelector(".back").textContent;

  if (firstChoosen === secondChoosen) {
    changingSpan.textContent = Number(changingSpan.textContent) + 1;
    firstCard = null;
    secondCard = null;
    lockBoard = false;
  } else {
    setTimeout(() => {
      f.classList.remove("flipped");
      s.classList.remove("flipped");

      firstCard = null;
      secondCard = null;
      lockBoard = false;
    }, 1000);
  }
}
