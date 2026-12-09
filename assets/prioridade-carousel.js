(() => {
  const carousels = document.querySelectorAll('.gp-carousel');

  carousels.forEach((carousel) => {
    const slides = [...carousel.querySelectorAll('.gp-carousel__slide')];
    const dots = [...carousel.querySelectorAll('.gp-carousel__dot')];
    let activeIndex = 0;
    let timer;
    let startX = null;

    if (!slides.length) return;

    const goTo = (index, restart = true) => {
      activeIndex = (index + slides.length) % slides.length;
      slides.forEach((slide, itemIndex) => {
        const selected = itemIndex === activeIndex;
        slide.classList.toggle('is-active', selected);
        slide.setAttribute('aria-hidden', String(!selected));
      });
      dots.forEach((dot, itemIndex) => {
        const selected = itemIndex === activeIndex;
        dot.classList.toggle('is-active', selected);
        dot.setAttribute('aria-selected', String(selected));
      });
      if (restart) {
        clearInterval(timer);
        timer = setInterval(() => goTo(activeIndex + 1, false), 6500);
      }
    };

    // Delegação de clique: funciona mesmo quando o clique atinge o SVG dentro da seta.
    carousel.addEventListener('click', (event) => {
      const control = event.target.closest('[data-prev], [data-next]');
      if (!control || !carousel.contains(control)) return;
      event.preventDefault();
      goTo(control.hasAttribute('data-next') ? activeIndex + 1 : activeIndex - 1);
    });

    dots.forEach((dot) => {
      dot.addEventListener('click', () => goTo(Number(dot.dataset.index)));
    });

    carousel.addEventListener('keydown', (event) => {
      if (event.key === 'ArrowLeft') goTo(activeIndex - 1);
      if (event.key === 'ArrowRight') goTo(activeIndex + 1);
    });

    carousel.addEventListener('pointerdown', (event) => {
      // Não capture o ponteiro quando o usuário está clicando numa seta ou indicador.
      if (event.target.closest('button')) return;
      startX = event.clientX;
      if (carousel.setPointerCapture) carousel.setPointerCapture(event.pointerId);
    });

    carousel.addEventListener('pointerup', (event) => {
      if (startX === null) return;
      const distance = event.clientX - startX;
      startX = null;
      if (Math.abs(distance) > 45) goTo(activeIndex + (distance < 0 ? 1 : -1));
    });

    carousel.addEventListener('pointercancel', () => {
      startX = null;
    });

    carousel.addEventListener('mouseenter', () => clearInterval(timer));
    carousel.addEventListener('mouseleave', () => goTo(activeIndex, true));
    goTo(0, true);
  });
})();
