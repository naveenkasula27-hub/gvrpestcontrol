// Keep the visible slide until its replacement has decoded, even on slow links.
(() => {
  const slides = [...document.querySelectorAll('.hero__bg-slide')];
  if (slides.length < 2 || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  let current = 0;
  async function prepare() {
    const next = (current + 1) % slides.length;
    const slide = slides[next];
    const deadline = performance.now() + 3500;
    if (slide.dataset.slide) {
      const img = new Image();
      img.fetchPriority = 'low';
      img.src = slide.dataset.slide;
      try {
        await img.decode();
      } catch {
        setTimeout(prepare, 5000);
        return;
      }
      slide.style.backgroundImage = 'url("' + img.src + '")';
      delete slide.dataset.slide;
    }
    setTimeout(() => {
      slides[current].classList.remove('is-active');
      slide.classList.add('is-active');
      current = next;
      setTimeout(prepare, 1500);
    }, Math.max(0, deadline - performance.now()));
  }
  setTimeout(prepare, 1500);
})();
