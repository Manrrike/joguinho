const cardsData = [
    { name: 'girassol', icon: 'img/4.jpe' },
    { name: 'crisantemo', icon: 'img/6.png' },
    { name: 'halloween', icon: 'img/7.png' },
    { name: 'japonesa', icon: 'img/8.jpg' },
    { name: 'cafe', icon: 'img/1.jpg' },
    { name: 'gato', icon: 'img/2.jpg' },
    { name: 'livro', icon: 'img/3.jpe' },
    { name: 'planta', icon: 'img/9.jpeg' }
];

let allCards = [...cardsData, ...cardsData];

const memoryGame = document.querySelector('.memory-game');
const popup = document.getElementById('lovePopup');

let hasFlippedCard = false;
let lockBoard = false;
let firstCard, secondCard;
let pairsFound = 0; // Contador de acertos

function createCards() {
    allCards.sort(() => 0.5 - Math.random());
    memoryGame.innerHTML = ''; // Limpa o tabuleiro antes de recriar
    pairsFound = 0;

    allCards.forEach(card => {
        const cardElement = document.createElement('div');
        cardElement.classList.add('memory-card');
        cardElement.dataset.framework = card.name;

        // Criando a frente do card como uma TAG DE IMAGEM <img> para as fotos aparecerem
        const frontFace = document.createElement('img');
        frontFace.classList.add('front-face');
        frontFace.src = card.icon; // Define o caminho da foto (ex: img/2.jpg)
        frontFace.alt = card.name; // Boa prática para acessibilidade

        // Criando o verso do card (continua sendo texto/emoji)
        const backFace = document.createElement('div');
        backFace.classList.add('back-face');
        backFace.textContent = '💝'; // Um coraçãozinho fofo no verso

        cardElement.appendChild(frontFace);
        cardElement.appendChild(backFace);
        cardElement.addEventListener('click', flipCard);
        memoryGame.appendChild(cardElement);
    });
}

function flipCard() {
    if (lockBoard) return;
    if (this === firstCard) return;

    this.classList.add('flip');

    if (!hasFlippedCard) {
        hasFlippedCard = true;
        firstCard = this;
        return;
    }

    secondCard = this;
    checkForMatch();
}

function checkForMatch() {
    let isMatch = firstCard.dataset.framework === secondCard.dataset.framework;
    isMatch ? disableCards() : unflipCards();
}

function disableCards() {
    firstCard.removeEventListener('click', flipCard);
    secondCard.removeEventListener('click', flipCard);
    
    pairsFound++; // Aumenta o contador a cada par achado
    
    // Se achou os 8 pares, ganhou! Mostra o Pop-up
    if (pairsFound === cardsData.length) {
        setTimeout(() => {
            popup.classList.add('show');
        }, 600); // Dá um tempinho para a última carta virar
    }

    resetBoard();
}

function unflipCards() {
    lockBoard = true;
    setTimeout(() => {
        firstCard.classList.remove('flip');
        secondCard.classList.remove('flip');
        resetBoard();
    }, 1000);
}

function resetBoard() {
    [hasFlippedCard, lockBoard] = [false, false];
    [firstCard, secondCard] = [null, null];
}

// Função para fechar o pop-up e reiniciar o jogo
function closePopup() {
    popup.classList.remove('show');
    createCards(); // Reinicia e embaralha tudo de novo
}

// Inicia o jogo ao carregar a página
createCards();