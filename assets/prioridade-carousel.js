(() => {
  const carousels = document.querySelectorAll('.gp-carousel');

  carousels.forEach((carousel) => {
    const slides = [...carousel.querySelectorAll('.gp-carousel__slide')];
    const dots = [...carousel.querySelectorAll('.gp-carousel__dot')];
    const previous = carousel.querySelector('[data-prev]');
    const next = carousel.querySelector('[data-next]');
    let activeIndex = 0;
    let timer;
    let startX = 0;

    if (!slides.length) return;
    const pad = (value) => String(value + 1).padStart(2, '0');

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

    previous.addEventListener('click', () => goTo(activeIndex - 1));
    next.addEventListener('click', () => goTo(activeIndex + 1));
    dots.forEach((dot) => dot.addEventListener('click', () => goTo(Number(dot.dataset.index))));
    carousel.addEventListener('keydown', (event) => {
      if (event.key === 'ArrowLeft') goTo(activeIndex - 1);
      if (event.key === 'ArrowRight') goTo(activeIndex + 1);
    });
    carousel.addEventListener('pointerdown', (event) => {
      startX = event.clientX;
      carousel.setPointerCapture(event.pointerId);
    });
    carousel.addEventListener('pointerup', (event) => {
      const distance = event.clientX - startX;
      if (Math.abs(distance) > 45) goTo(activeIndex + (distance < 0 ? 1 : -1));
    });
    carousel.addEventListener('mouseenter', () => clearInterval(timer));
    carousel.addEventListener('mouseleave', () => goTo(activeIndex, true));
    goTo(0, true);
  });
})();
