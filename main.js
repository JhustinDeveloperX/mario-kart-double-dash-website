const audio = new Audio();
audio.src = "./UI_CLICK.wav";
const sonido_izquierda = new Audio();
sonido_izquierda.src = "./UI_LEFT.wav";
const sonido_derecha = new Audio();
sonido_derecha.src = "./UI_RIGHT.wav";

const cards = document.querySelectorAll('.slide-card');
const slider = document.querySelector('.copas');
let currentIndex = 0;

function updateSlider() {
  cards.forEach((card, index) => {
    const offset = index - currentIndex;
    card.style.transform = `translateX(${offset * 220}px) rotateY(${offset * 30}deg) scale(${offset === 0 ? 1 : 0.8})`;
    card.style.zIndex = -Math.abs(offset); // para controlar profundidad
    card.style.opacity = Math.abs(offset) > 2 ? 0 : 1; // ocultar lejanos
  });
}

document.querySelector('.boton-anterior').addEventListener('click', () => {
  currentIndex = (currentIndex - 1 + cards.length) % cards.length;
  updateSlider();
});

document.querySelector('.boton-siguiente').addEventListener('click', () => {
  currentIndex = (currentIndex + 1) % cards.length;
  updateSlider();
});

window.addEventListener('load', updateSlider);

/* Modal */
const botonesAbrir = document.querySelectorAll(".abrirModal");

botonesAbrir.forEach(boton => {
  boton.addEventListener("click", () => {
    const modal = boton.closest(".character").querySelector(".modal");
    modal.style.display = "flex";
  });
});

document.querySelectorAll(".cerrar").forEach(cerrar => {
  cerrar.addEventListener("click", () => {
    cerrar.closest(".modal").style.display = "none";
  });
});

document.querySelectorAll(".modal").forEach(modal => {
  modal.addEventListener("click", (e) => {
    if (e.target === modal) {
      modal.style.display = "none";
    }
  });
});

