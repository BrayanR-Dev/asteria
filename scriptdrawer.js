const openBtn = document.getElementById('openPanelBtn');
const closeBtn = document.getElementById('closePanelBtn');
const closevans = document.querySelectorAll('.closePanelvan'); // <-- actualizamos aquí
const slideOver = document.getElementById('slideOver');
const backdrop = document.getElementById('backdrop');
const panel = document.getElementById('panel');

function openPanel() {
  slideOver.classList.remove('invisible', 'pointer-events-none', 'opacity-0');
  backdrop.classList.remove('opacity-0');
  panel.classList.remove('translate-x-full');

  void slideOver.offsetWidth;

  slideOver.classList.add('opacity-100');
  backdrop.classList.add('opacity-100');
  panel.classList.add('translate-x-0');

  closeBtn.classList.remove('opacity-0');
  closeBtn.classList.add('opacity-100');
}

function closePanel() {
  slideOver.classList.remove('opacity-100');
  backdrop.classList.remove('opacity-100');
  panel.classList.remove('translate-x-0');
  panel.classList.add('translate-x-full');
  backdrop.classList.add('opacity-0');

  closeBtn.classList.remove('opacity-100');
  closeBtn.classList.add('opacity-0');

  setTimeout(() => {
    slideOver.classList.add('invisible', 'pointer-events-none', 'opacity-0');
  }, 500);
}

openBtn.addEventListener('click', openPanel);
closeBtn.addEventListener('click', closePanel);

// Agregar a todos los botones con la clase 'closePanelvan'
closevans.forEach(el => {
  el.addEventListener('click', closePanel);
});