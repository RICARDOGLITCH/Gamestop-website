const cards = document.querySelectorAll('.card');

cards.forEach(card => {
  card.addEventListener('mousemove', () => {
    card.style.transform = 'translateY(-10px) scale(1.02)';
  });

  card.addEventListener('mouseleave', () => {
    card.style.transform = 'translateY(0) scale(1)';
  });
});

document.querySelectorAll('button').forEach(button => {
  button.addEventListener('click', () => {
    alert('Welcome back to GameStop!');
  });
});
