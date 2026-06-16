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
});
