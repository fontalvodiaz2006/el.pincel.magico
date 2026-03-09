// El Pincel Mágico - Animaciones y efectos JS
// Animaciones scroll, carrusel testimonios, efectos dinámicos

document.addEventListener('DOMContentLoaded', () => {
  // Animación fade-in al hacer scroll
  const fadeElements = document.querySelectorAll('.section');
  const fadeInOnScroll = () => {
    fadeElements.forEach(el => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight - 80) {
        el.classList.add('visible');
      }
    });
  };
  window.addEventListener('scroll', fadeInOnScroll);
  fadeInOnScroll();

  // Carrusel simple para testimonios
  const cards = document.querySelectorAll('.testimonio-card');
  let current = 0;
  function showTestimonio(idx) {
    cards.forEach((card, i) => {
      card.style.display = (i === idx) ? 'block' : 'none';
    });
  }
  if (cards.length > 0) {
    showTestimonio(current);
    setInterval(() => {
      current = (current + 1) % cards.length;
      showTestimonio(current);
    }, 3500);
  }

  // Efecto para el formulario de contacto
  const form = document.querySelector('.contact-form');
  if (form) {
    form.addEventListener('submit', e => {
      e.preventDefault();
      form.reset();
      alert('¡Gracias por tu mensaje! Nos pondremos en contacto pronto.');
    });
  }
});
