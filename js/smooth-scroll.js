/**
 * Smooth Scroll com requestAnimationFrame
 * Versão otimizada - não bloqueia scroll nativo desnecessariamente
 */

(function () {
  'use strict';

  let targetScrollY = window.scrollY;
  let animationFrame = 0;
  let isScrolling = false;
  let lastScrollY = window.scrollY;
  let ticking = false;

  function animateScroll() {
    const currentMaxScrollY = document.documentElement.scrollHeight - window.innerHeight;
    targetScrollY = Math.max(0, Math.min(currentMaxScrollY, targetScrollY));
    const distance = targetScrollY - window.scrollY;

    if (Math.abs(distance) < 1) {
      window.scrollTo(0, targetScrollY);
      animationFrame = 0;
      isScrolling = false;
      return;
    }

    window.scrollTo(0, window.scrollY + distance * 0.08);
    animationFrame = window.requestAnimationFrame(animateScroll);
  }

  function handleWheel(event) {
    // Ignora se Ctrl pressionado (zoom) ou delta zero
    if (event.ctrlKey || event.deltaY === 0) {
      return;
    }

    const maxScrollY = document.documentElement.scrollHeight - window.innerHeight;
    if (maxScrollY <= 0) {
      return;
    }

    // Calcula multiplicador baseado no deltaMode
    const deltaMultiplier = event.deltaMode === 1
      ? 16      // DOM_DELTA_LINE
      : event.deltaMode === 2
          ? window.innerHeight  // DOM_DELTA_PAGE
          : 1;                  // DOM_DELTA_PIXEL

    // Só previne default se realmente vai scrollar suavemente
    // Permite scroll nativo em touchpads/trackpads de alta precisão
    const isHighPrecision = Math.abs(event.deltaY) < 16 && event.deltaMode === 0;
    if (!isHighPrecision) {
      event.preventDefault();
    }

    targetScrollY = Math.max(0, Math.min(
      maxScrollY,
      targetScrollY + event.deltaY * deltaMultiplier
    ));

    if (!isScrolling) {
      isScrolling = true;
      animationFrame = window.requestAnimationFrame(animateScroll);
    }
  }

  // Inicializa
  function init() {
    // Sincroniza targetScrollY com posição atual
    targetScrollY = window.scrollY;

    // Usa passive: false só quando necessário (wheel listener)
    window.addEventListener('wheel', handleWheel, { passive: false });

    // Cleanup ao sair da página
    window.addEventListener('beforeunload', () => {
      if (animationFrame) {
        window.cancelAnimationFrame(animationFrame);
      }
      window.removeEventListener('wheel', handleWheel);
    });
  }

  // Executa quando DOM pronto
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();