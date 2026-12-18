// Reading position is an enhancement; article text is always visible.
const readingBar = document.querySelector('.reading-progress');
const readingContent = document.querySelector('.article-content');
let readingFrame = false;
function updateReadingPosition() {
  const rect = readingContent.getBoundingClientRect();
  const distance = Math.max(1, rect.height - innerHeight + 130);
  const progress = Math.max(0, Math.min(1, (130 - rect.top) / distance));
  if (rect.top > 130) document.querySelectorAll('.article-sidebar nav a[aria-current]').forEach(link => link.removeAttribute('aria-current'));
  readingBar.style.transform = `scaleX(${progress})`;
  readingFrame = false;
}
window.addEventListener('scroll', () => {
  if (!readingFrame) { readingFrame = true; requestAnimationFrame(updateReadingPosition); }
}, {passive:true});
window.addEventListener('resize', updateReadingPosition);
updateReadingPosition();
const sectionLinks = document.querySelectorAll('.article-sidebar nav a');
if ('IntersectionObserver' in window) {
  const sectionObserver = new IntersectionObserver(entries => {
    const active = entries.find(entry => entry.isIntersecting);
    if (!active) return;
    sectionLinks.forEach(link => {
      if (link.hash === '#' + active.target.id) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  }, {rootMargin:'-110px 0px -60% 0px'});
  readingContent.querySelectorAll('h2[id],h3[id]').forEach(heading => sectionObserver.observe(heading));
}
