// Add this script at the bottom of your HTML or in a separate JS file
document.addEventListener('DOMContentLoaded', () => {
  const cards = document.querySelectorAll('.card');

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if(entry.isIntersecting){
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.2
  });

  cards.forEach(card => {
    observer.observe(card);
  });
});


document.addEventListener('DOMContentLoaded', () => {
  const form = document.querySelector('form');
  const submitButton = form.querySelector('input[type="submit"]');

  // Show form with fade-in
  setTimeout(() => {
    form.classList.add('visible');
  }, 100);

  // Animate submit button on click
  submitButton.addEventListener('click', (e) => {
    submitButton.style.transform = 'scale(0.95)';
    setTimeout(() => {
      submitButton.style.transform = 'scale(1)';
    }, 150);
  });
});
