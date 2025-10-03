document.getElementById('btn-gramado').addEventListener('click', function () {
    document.getElementById('gramado').classList.add('active');
    document.getElementById('canela').classList.remove('active');
    this.classList.add('active');
    document.getElementById('btn-canela').classList.remove('active');
});
document.getElementById('btn-canela').addEventListener('click', function () {
    document.getElementById('canela').classList.add('active');
    document.getElementById('gramado').classList.remove('active');
    this.classList.add('active');
    document.getElementById('btn-gramado').classList.remove('active');
});

// Modal de imagem da atração
const modal = document.getElementById('modal');
const modalImg = document.getElementById('modal-img');
const closeModal = document.getElementById('close-modal');

document.querySelectorAll('.hora').forEach(function (el) {
    el.addEventListener('click', function () {
        const imgSrc = el.getAttribute('data-img');
        modalImg.src = imgSrc;
        modal.classList.add('show');
    });
});

closeModal.addEventListener('click', function () {
    modal.classList.remove('show');
    modalImg.src = '';
});

window.addEventListener('click', function (event) {
    if (event.target === modal) {
        modal.classList.remove('show');
        modalImg.src = '';
    }
});

// Modal do mapa Gramado
const modalMapaGramado = document.getElementById('modal-mapa-gramado');
const closeModalMapaGramado = document.getElementById('close-modal-mapa-gramado');
const btnMapaGramado = document.getElementById('btn-mapa-gramado');

btnMapaGramado.addEventListener('click', function () {
    modalMapaGramado.classList.add('show');
});
closeModalMapaGramado.addEventListener('click', function () {
    modalMapaGramado.classList.remove('show');
});
window.addEventListener('click', function (event) {
    if (event.target === modalMapaGramado) {
        modalMapaGramado.classList.remove('show');
    }
});

// Modal do mapa Canela
const modalMapaCanela = document.getElementById('modal-mapa-canela');
const closeModalMapaCanela = document.getElementById('close-modal-mapa-canela');
const btnMapaCanela = document.getElementById('btn-mapa-canela');

btnMapaCanela.addEventListener('click', function () {
    modalMapaCanela.classList.add('show');
});
closeModalMapaCanela.addEventListener('click', function () {
    modalMapaCanela.classList.remove('show');
});
window.addEventListener('click', function (event) {
    if (event.target === modalMapaCanela) {
        modalMapaCanela.classList.remove('show');
    }
});