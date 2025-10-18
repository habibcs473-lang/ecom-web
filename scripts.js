// Off-canvas toggle
const hamburger = document.getElementById('om-hamburger');
const offcanvas = document.getElementById('om-offcanvas');
const closeBtn = document.getElementById('om-close');
const backdrop = document.getElementById('om-backdrop');

function openMenu(){
  offcanvas.classList.add('open');
  backdrop.hidden = false;
  offcanvas.setAttribute('aria-hidden','false');
  document.body.style.overflow = 'hidden';
}
function closeMenu(){
  offcanvas.classList.remove('open');
  backdrop.hidden = true;
  offcanvas.setAttribute('aria-hidden','true');
  document.body.style.overflow = '';
}

hamburger?.addEventListener('click', openMenu);
closeBtn?.addEventListener('click', closeMenu);
backdrop?.addEventListener('click', closeMenu);

// close on Escape
document.addEventListener('keydown', (e) => { if(e.key === 'Escape') closeMenu(); });