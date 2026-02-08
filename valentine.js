// Simple bloom control for the SVG rose
(() => {
  const btn = document.getElementById('bloom');
  const petals = document.querySelectorAll('.petal');
  const leaves = document.getElementById('leaves');

  function bloom() {
    petals.forEach(p => p.classList.add('bloom'));
    if (leaves) leaves.style.opacity = 1;
    btn.disabled = true;
    btn.textContent = 'Bloomed ❤️';
  }

  btn.addEventListener('click', bloom);

  // auto-bloom shortly after page load for presentation
  window.addEventListener('load', () => {
    setTimeout(bloom, 900);
  });
})();
