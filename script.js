

// script.js
const emojis = ['🍎', '🍌', '🍇', '🍓', '🍒', '🥝', '🍍', '🥑'];
let cards = [];
let flippedCards = [];
let moves = 0;

function shuffle(array) {
  return array.sort(() => Math.random() - 0.5);
}

function startGame() {
  const grid = document.getElementById('grid');
  grid.innerHTML = '';
  moves = 0;
  flippedCards = [];
  document.getElementById('moves').textContent = moves;

  cards = shuffle([...emojis, ...emojis]);

  cards.forEach((emoji) => {
    const card = document.createElement('div');
    card.className = 'card';
    card.dataset.emoji = emoji;

    card.innerHTML = `
      <div class="card-inner">
        <div class="card-front">${emoji}</div>
        <div class="card-back">?</div>
      </div>
    `;

    card.addEventListener('click', () => flipCard(card));
    grid.appendChild(card);
  });
}

function flipCard(card) {
  if (
    flippedCards.length === 2 ||
    card.classList.contains('flipped')
  ) return;

  card.classList.add('flipped');
  flippedCards.push(card);

  if (flippedCards.length === 2) {
    moves++;
    document.getElementById('moves').textContent = moves;

    const [first, second] = flippedCards;

    if (first.dataset.emoji === second.dataset.emoji) {
      flippedCards = [];
      checkWin();
    } else {
      setTimeout(() => {
        first.classList.remove('flipped');
        second.classList.remove('flipped');
        flippedCards = [];
      }, 800);
    }
  }
}

function checkWin() {
  const allCards = document.querySelectorAll('.card');
  const allFlipped = [...allCards].every(card =>
    card.classList.contains('flipped')
  );

  if (allFlipped) {
    setTimeout(() => {
      alert(`You won in ${moves} moves! 🎉`);
    }, 300);
  }
}

document.getElementById('restartBtn').addEventListener('click', startGame);

startGame();
