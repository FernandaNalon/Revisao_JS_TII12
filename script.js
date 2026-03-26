// =========================================
// SELEÇÃO DOS ELEMENTOS
// Guardamos os elementos em variáveis para usar no JS.
// =========================================
const sidebar = document.getElementById('sidebar');
const menuToggleBtn = document.getElementById('menuToggleBtn');

const openGeneralModalBtn = document.getElementById('openGeneralModalBtn');
const modal = document.getElementById('modal');
const modalTitle = document.getElementById('modalTitle');
const modalText = document.getElementById('modalText');
const closeModalBtn = document.getElementById('closeModalBtn');
const closeModalFooterBtn = document.getElementById('closeModalFooterBtn');

const searchInput = document.getElementById('searchInput');
const cards = document.querySelectorAll('.card');
const emptyState = document.getElementById('emptyState');
const openCardModalButtons = document.querySelectorAll('.open-card-modal');

const carouselImage = document.getElementById('carouselImage');
const carouselTitle = document.getElementById('carouselTitle');
const carouselText = document.getElementById('carouselText');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');

// =========================================
// MENU LATERAL
// No mobile, o menu abre e fecha adicionando/removendo
// a classe "open".
// =========================================
menuToggleBtn.addEventListener('click', function () {
  sidebar.classList.toggle('open');
});

// =========================================
// FUNÇÕES DO MODAL
// Criamos funções para evitar repetir código.
// =========================================
function openModal(title, text) {
  modalTitle.textContent = title;
  modalText.textContent = text;
  modal.classList.add('show');
}

function closeModal() {
  modal.classList.remove('show');
}

// Botão principal do topo abre um modal geral.
openGeneralModalBtn.addEventListener('click', function () {
  openModal(
    'Projeto de revisão',
    'Este projeto foi pensado para revisar JavaScript com foco em interações comuns do front-end: busca, modal, menu lateral e carrossel.'
  );
});

// Botões para fechar o modal.
closeModalBtn.addEventListener('click', closeModal);
closeModalFooterBtn.addEventListener('click', closeModal);

// Fechar o modal clicando fora da caixa.
modal.addEventListener('click', function (event) {
  if (event.target === modal) {
    closeModal();
  }
});

// Fechar o modal com a tecla ESC.
document.addEventListener('keydown', function (event) {
  if (event.key === 'Escape') {
    closeModal();
  }
});

// =========================================
// MODAL DOS CARDS
// Quando clicar em "Ver detalhes", vamos pegar o título
// e o texto do card correspondente.
// =========================================
openCardModalButtons.forEach(function (button) {
  button.addEventListener('click', function () {
    const card = button.closest('.card');
    const title = card.querySelector('h4').textContent;
    const text = card.querySelector('p').textContent;

    openModal(title, text);
  });
});

// =========================================
// BARRA DE BUSCA
// Filtra os cards conforme o usuário digita.
// =========================================
searchInput.addEventListener('input', function () {
  const term = searchInput.value.toLowerCase().trim();
  let visibleCards = 0;

  cards.forEach(function (card) {
    const title = card.querySelector('h4').textContent.toLowerCase();

    if (title.includes(term)) {
      card.classList.remove('hidden-card');
      visibleCards++;
    } else {
      card.classList.add('hidden-card');
    }
  });

  if (visibleCards === 0) {
    emptyState.classList.add('show');
  } else {
    emptyState.classList.remove('show');
  }
});

// =========================================
// CARROSSEL
// Os slides ficam em um array de objetos.
// =========================================
const slides = [
  {
    image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1400&q=80',
    title: 'Revisão prática com JavaScript',
    text: 'Um exemplo simples para trabalhar com eventos, funções, arrays e manipulação do DOM.'
  },
  {
    image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1400&q=80',
    title: 'Código que pode ser reaproveitado',
    text: 'A estrutura visual e as interações podem servir de base para portfólios, dashboards e páginas institucionais.'
  },
  {
    image: 'https://images.unsplash.com/photo-1517180102446-f3ece451e9d8?auto=format&fit=crop&w=1400&q=80',
    title: 'Construção por etapas em sala',
    text: 'Você pode desenvolver cada recurso separadamente com a turma e depois integrar tudo no mesmo projeto.'
  }
];

let currentSlide = 0;

// Esta função desenha o slide atual na tela.
function renderSlide() {
  const slide = slides[currentSlide];
  carouselImage.src = slide.image;
  carouselImage.alt = slide.title;
  carouselTitle.textContent = slide.title;
  carouselText.textContent = slide.text;
}

// Vai para o próximo slide.
nextBtn.addEventListener('click', function () {
  currentSlide++;

  if (currentSlide >= slides.length) {
    currentSlide = 0;
  }

  renderSlide();
});

// Volta para o slide anterior.
prevBtn.addEventListener('click', function () {
  currentSlide--;

  if (currentSlide < 0) {
    currentSlide = slides.length - 1;
  }

  renderSlide();
});

// =========================================
// INICIALIZAÇÃO
// Assim que a página carrega, o primeiro slide aparece.
// =========================================
renderSlide();