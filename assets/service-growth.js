const serviceMotion = matchMedia('(prefers-reduced-motion: reduce)');
if (!serviceMotion.matches && 'IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, {threshold: 0.06});
  document.querySelectorAll('.service-reveal').forEach(element => observer.observe(element));
  document.body.classList.add('service-motion-ready');
}
const servicePause = document.querySelector('.motion-toggle');
servicePause?.addEventListener('click', () => {
  const paused = document.body.classList.toggle('motion-paused');
  servicePause.setAttribute('aria-pressed', String(paused));
  servicePause.textContent = paused ? 'Resume animations' : 'Pause animations';
});
