(() => {
 let saved;
 try { saved = localStorage.getItem('ecliptix-theme'); } catch {}
 document.documentElement.dataset.theme = saved === 'dark' ? 'dark' : 'light';
 document.addEventListener('DOMContentLoaded', () => {
  const nav = document.querySelector('.navigation');
  if (!nav) return;
  const button = document.createElement('button');
  button.type = 'button'; button.className = 'theme-toggle';
  const update = () => {
   const dark = document.documentElement.dataset.theme === 'dark';
   const logo = document.querySelector('header .logo img');
   if (logo) logo.src = '/assets/ecliptix-wordmark-' + (dark ? 'dark' : 'light') + '.svg';
   button.textContent = dark ? '☀' : '☾';
   button.setAttribute('aria-label', dark ? 'Switch to light mode' : 'Switch to dark mode');
   button.title = dark ? 'Switch to light mode' : 'Switch to dark mode';
   button.setAttribute('aria-pressed', String(dark));
  };
  button.addEventListener('click', () => {
   const theme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
   document.documentElement.dataset.theme = theme;
   try { localStorage.setItem('ecliptix-theme', theme); } catch {}
   update();
  });
  nav.append(button); update();
 });
})();
