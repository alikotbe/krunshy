const drawer = document.getElementById('drawer');
const openBtn = document.getElementById('open');
const closeBtn = document.getElementById('close');

function toggleMenu(show) {
  drawer.classList.toggle('open', show);
  drawer.setAttribute('aria-hidden', String(!show));
  openBtn.setAttribute('aria-expanded', String(show));
  document.body.style.overflow = show ? 'hidden' : '';
  (show ? closeBtn : openBtn).focus();
}

openBtn.addEventListener('click', () => toggleMenu(true));
closeBtn.addEventListener('click', () => toggleMenu(false));
drawer.querySelectorAll('nav a, .btn').forEach(a => a.addEventListener('click', () => toggleMenu(false)));
document.addEventListener('keydown', e => { if (e.key === 'Escape' && drawer.classList.contains('open')) toggleMenu(false); });
matchMedia('(min-width:768px)').addEventListener('change', e => { if (e.matches) toggleMenu(false); });
