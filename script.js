window.addEventListener('load', () => {
  setTimeout(() => document.querySelector('.preloader')?.classList.add('done'), 700);
});

const cursor = document.querySelector('.cursor');
window.addEventListener('pointermove', (event) => {
  if (cursor) {
    cursor.style.left = `${event.clientX}px`;
    cursor.style.top = `${event.clientY}px`;
  }
});

const menuButton = document.querySelector('.menu-button');
const menuPanel = document.querySelector('.menu-panel');

menuButton.addEventListener('click', () => {
  const open = menuPanel.classList.toggle('open');
  menuButton.classList.toggle('active', open);
});

document.querySelectorAll('.menu-panel a').forEach((link) => {
  link.addEventListener('click', () => {
    menuPanel.classList.remove('open');
    menuButton.classList.remove('active');
  });
});

const card = document.querySelector('[data-tilt]');
if (card && window.matchMedia('(pointer:fine)').matches) {
  card.addEventListener('pointermove', (event) => {
    const rect = card.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    card.style.transform = `perspective(900px) rotateY(${x * 10}deg) rotateX(${y * -10}deg)`;
  });
  card.addEventListener('pointerleave', () => {
    card.style.transform = 'perspective(900px) rotateY(0deg) rotateX(0deg)';
  });
}

document.querySelector('#year').textContent = new Date().getFullYear();
