document.addEventListener('DOMContentLoaded', () => {
  const container = document.querySelector('.container');
  container.classList.add('visible');

  // Animate inputs on focus
  const inputs = document.querySelectorAll('input.detail');
  inputs.forEach(input => {
    input.addEventListener('focus', () => {
      input.style.boxShadow = '0 0 10px rgba(255,255,255,0.4)';
    });
    input.addEventListener('blur', () => {
      input.style.boxShadow = 'none';
    });
  });

  // Ripple effect on buttons
  const buttons = document.querySelectorAll('.btn');
  buttons.forEach(button => {
    button.addEventListener('click', function(e) {
      // Remove any existing ripple
      this.classList.remove('ripple');
      // Get coordinates
      const x = e.clientX - this.getBoundingClientRect().left;
      const y = e.clientY - this.getBoundingClientRect().top;
      // Set position of the ripple
      this.style.setProperty('--ripple-x', `${x}px`);
      this.style.setProperty('--ripple-y', `${y}px`);
      // Trigger ripple
      this.classList.add('ripple');
      // Remove ripple class after animation
      setTimeout(() => this.classList.remove('ripple'), 600);
    });
  });
});
