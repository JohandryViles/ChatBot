function scrollToSection(id) {
  document.getElementById(id).scrollIntoView({ behavior: 'smooth' });
}

document.getElementById('contact-form').addEventListener('submit', function(e) {
  e.preventDefault();
  const name = this.nombre.value.trim();
  document.getElementById('form-msg').textContent = `¡Gracias, ${name}! Hemos recibido tu solicitud.`;
  this.reset();
});

// Slider de planes
let currentIndex = 0;
const maxRightMoves = 3; // Máximo de 3 movimientos a la derecha

function moveSlider(direction) {
  const container = document.getElementById("planes-container");
  const cards = container.querySelectorAll(".plan-card");
  const totalCards = cards.length;
  const visibleCards = Math.floor(container.parentElement.offsetWidth / (cards[0].offsetWidth + 20));
  
  currentIndex += direction;
  
  // Limitar movimientos a la izquierda (no puede ser menor que 0)
  if (currentIndex < 0) {
    currentIndex = 0;
    return;
  }
  
  // Limitar movimientos a la derecha (máximo 3 toques)
  const maxPossibleIndex = totalCards - visibleCards;
  const maxAllowedIndex = Math.min(maxPossibleIndex, visibleCards * maxRightMoves);
  
  if (currentIndex > maxAllowedIndex) {
    currentIndex = maxAllowedIndex;
    return;
  }

  const cardWidth = cards[0].offsetWidth + 20; // tarjeta + gap
  const offset = -currentIndex * cardWidth;

  container.style.transform = `translateX(${offset}px)`;
  
  // Opcional: deshabilitar flechas cuando se llega a los límites
  updateArrowStates();
}

function updateArrowStates() {
  const leftArrow = document.querySelector('.slider-arrow.left');
  const rightArrow = document.querySelector('.slider-arrow.right');
  const container = document.getElementById("planes-container");
  const cards = container.querySelectorAll(".plan-card");
  const visibleCards = Math.floor(container.parentElement.offsetWidth / (cards[0].offsetWidth + 20));
  const maxPossibleIndex = cards.length - visibleCards;
  const maxAllowedIndex = Math.min(maxPossibleIndex, visibleCards * maxRightMoves);
  
  leftArrow.disabled = currentIndex === 0;
  rightArrow.disabled = currentIndex >= maxAllowedIndex;
  
  // Cambiar estilo cuando están deshabilitados
  if (leftArrow.disabled) {
    leftArrow.style.opacity = '0.5';
    leftArrow.style.cursor = 'not-allowed';
  } else {
    leftArrow.style.opacity = '1';
    leftArrow.style.cursor = 'pointer';
  }
  
  if (rightArrow.disabled) {
    rightArrow.style.opacity = '0.5';
    rightArrow.style.cursor = 'not-allowed';
  } else {
    rightArrow.style.opacity = '1';
    rightArrow.style.cursor = 'pointer';
  }
}

// Inicializar estados de las flechas
document.addEventListener('DOMContentLoaded', function() {
  updateArrowStates();
});