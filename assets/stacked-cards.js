const stackGroups = [...document.querySelectorAll('.stack-cards')];
const stackEnabled = matchMedia('(prefers-reduced-motion: no-preference)');
let stackFrame = false;
function renderStacks() {
  const enabled = stackEnabled.matches;
  stackGroups.forEach(group => {
    const cards = [...group.querySelectorAll(':scope > .stack-card')];
    cards.forEach((card, index) => {
      const next = cards[index + 1];
      let progress = 0;
      if (enabled && next) {
        const nextTop = parseFloat(getComputedStyle(next).top) || 100;
        progress = Math.max(0, Math.min(1, (innerHeight * .75 - next.getBoundingClientRect().top) / Math.max(1, innerHeight * .75 - nextTop)));
      }
      card.style.setProperty('--stack-progress', progress.toFixed(3));
    });
  });
  stackFrame = false;
}
function scheduleStacks() {
  if (!stackFrame) { stackFrame = true; requestAnimationFrame(renderStacks); }
}
window.addEventListener('scroll', scheduleStacks, {passive:true});
window.addEventListener('resize', scheduleStacks);
stackEnabled.addEventListener('change', scheduleStacks);
renderStacks();
