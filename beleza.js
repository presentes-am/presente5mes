const cards = document.querySelectorAll('.beauty-card');

cards.forEach(card => {
  const title = card.querySelector('.beauty-title');

  title.addEventListener('click', () => {
    card.classList.toggle('active');
  });
});