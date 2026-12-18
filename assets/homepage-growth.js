// Progressive enhancement: content stays visible without JavaScript or motion.
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
if (!reduceMotion.matches && 'IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08 });
  document.querySelectorAll('.reveal').forEach(element => observer.observe(element));
  document.querySelectorAll('.solution-grid, .service-bento, .process-line, .home-projects').forEach(group => {
    Array.from(group.children).forEach((element, index) => element.style.setProperty('--reveal-delay', `${index % 3 * 75}ms`));
  });
  document.body.classList.add('motion-ready');
}
const filterButtons = document.querySelectorAll('[data-filter]');
const solutionCards = document.querySelectorAll('[data-category]');
filterButtons.forEach(button => button.addEventListener('click', () => {
  filterButtons.forEach(item => {
    const selected = item === button;
    item.classList.toggle('active', selected);
    item.setAttribute('aria-pressed', String(selected));
  });
  let visible = 0;
  solutionCards.forEach(card => {
    card.hidden = button.dataset.filter !== 'all' && card.dataset.category !== button.dataset.filter;
    if (!card.hidden) { visible++; card.classList.add('is-visible'); }
  });
  document.querySelector('.filter-status').textContent = `Showing ${visible} solution direction${visible === 1 ? '' : 's'}`;
}));
const motionToggle = document.querySelector('.motion-toggle');
motionToggle.addEventListener('click', () => {
  const paused = document.body.classList.toggle('motion-paused');
  motionToggle.setAttribute('aria-pressed', String(paused));
  motionToggle.textContent = paused ? 'Resume animations' : 'Pause animations';
});
