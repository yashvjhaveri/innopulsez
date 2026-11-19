(() => {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reducedMotion) return;

  let seen = false;
  try {
    seen = sessionStorage.getItem('innopulsez-intro') === 'seen';
    sessionStorage.setItem('innopulsez-intro', 'seen');
  } catch {
    // The introduction also works when browser storage is unavailable.
  }
  if (seen) return;

  document.documentElement.classList.add('is-loading');
  const started = performance.now();
  const finish = () => {
    const remaining = Math.max(0, 850 - (performance.now() - started));
    window.setTimeout(() => {
      const loader = document.querySelector('.preloader');
      if (!loader) return;
      const animation = loader.animate(
        [{ opacity: 1 }, { opacity: 0, transform: 'translateY(-16px)' }],
        { duration: 380, easing: 'ease-out', fill: 'forwards' }
      );
      animation.finished.finally(() => document.documentElement.classList.remove('is-loading'));
    }, remaining);
  };
  window.addEventListener('load', finish, { once: true });
  window.setTimeout(() => document.documentElement.classList.remove('is-loading'), 2500);
})();
