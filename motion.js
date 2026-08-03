const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (!reduceMotion) {
  document.querySelectorAll('.tilt-card').forEach((card) => {
    card.addEventListener('pointermove', (event) => {
      const rect = card.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - .5;
      const y = (event.clientY - rect.top) / rect.height - .5;
      card.style.transform = `rotateX(${y * -9}deg) rotateY(${x * 11}deg) translateY(-10px)`;
    });
    card.addEventListener('pointerleave', () => { card.style.transform = ''; });
  });
  const heroArt = document.querySelector('.hero-art');
  document.querySelector('.hero').addEventListener('pointermove', (event) => {
    const x = event.clientX / window.innerWidth - .5;
    const y = event.clientY / window.innerHeight - .5;
    heroArt.style.transform = `rotateX(${y * -6}deg) rotateY(${x * 7}deg) translate3d(${x * 12}px, ${y * 12}px, 0)`;
  });
  document.querySelector('.hero').addEventListener('pointerleave', () => { heroArt.style.transform = ''; });
}

const revealItems = document.querySelectorAll('.showcase-card, .reflection-card, .technical-section');
const observer = new IntersectionObserver((entries) => entries.forEach((entry) => { if (entry.isIntersecting) { entry.target.classList.add('in-view'); observer.unobserve(entry.target); } }), { threshold: .13 });
revealItems.forEach((item, index) => { item.style.setProperty('--reveal-delay', `${(index % 4) * 70}ms`); observer.observe(item); });
