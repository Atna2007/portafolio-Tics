const cards = document.querySelectorAll('.unit-card');
cards.forEach((card) => card.querySelector('.unit-trigger').addEventListener('click', () => {
  const isActive = card.classList.contains('active');
  cards.forEach((item) => { item.classList.remove('active'); item.querySelector('.unit-trigger').setAttribute('aria-expanded', 'false'); item.querySelector('.plus').textContent = '+'; });
  if (!isActive) { card.classList.add('active'); card.querySelector('.unit-trigger').setAttribute('aria-expanded', 'true'); card.querySelector('.plus').textContent = '−'; }
}));

const dialog = document.querySelector('#evidence-modal');
const title = document.querySelector('#modal-title');
const body = document.querySelector('#modal-body');
document.querySelectorAll('.open-modal').forEach((button) => button.addEventListener('click', () => { title.textContent = button.dataset.title; body.textContent = button.dataset.body; dialog.showModal(); }));
document.querySelector('.close-modal').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', (event) => { if (event.target === dialog) dialog.close(); });

const progress = document.querySelector('#progress-bar');
window.addEventListener('scroll', () => { const max = document.documentElement.scrollHeight - window.innerHeight; progress.style.width = `${max ? (window.scrollY / max) * 100 : 0}%`; }, { passive: true });
