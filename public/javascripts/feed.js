// Hamburger toggle
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('active');
  hamburger.classList.toggle('open');
});

// Animate sections on scroll
const sections = document.querySelectorAll('section');

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.2
});

sections.forEach(section => {
  observer.observe(section);
});

// Hamburger animation
hamburger.addEventListener('click', () => {
  const lines = hamburger.querySelectorAll('.line');
  lines[0].classList.toggle('rotate1');
  lines[1].classList.toggle('fade');
  lines[2].classList.toggle('rotate2');
});


// new lines
