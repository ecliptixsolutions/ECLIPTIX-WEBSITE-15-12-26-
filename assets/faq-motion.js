(() => {
 const items = [...document.querySelectorAll('.faq details, .home-faq details')];
 const animations = new WeakMap();
 const reduce = matchMedia('(prefers-reduced-motion: reduce)');
 function setOpen(item, open) {
  const previous = animations.get(item);
  const from = item.getBoundingClientRect().height;
  if (previous) previous.cancel();
  if (reduce.matches || !item.animate) { item.open = open; return; }
  const summary = item.querySelector('summary');
  item.open = true;
  const to = open ? item.scrollHeight : summary.getBoundingClientRect().height;
  item.style.overflow = 'hidden';
  const animation = item.animate([{height:from+'px'}, {height:to+'px'}], {duration:280,easing:'cubic-bezier(.2,.7,.2,1)'});
  animations.set(item, animation);
  animation.onfinish = () => { item.open = open; item.style.overflow = ''; animations.delete(item); };
 }
 items.forEach(item => {
  // JavaScript owns exclusivity during the close animation; native grouping remains the no-JS fallback.
  item.removeAttribute('name');
  item.querySelector('summary').addEventListener('click', event => {
   event.preventDefault();
   const opening = !item.open;
   if (opening) items.forEach(other => { if (other !== item && other.open) setOpen(other,false); });
   setOpen(item,opening);
  });
 });
})();
