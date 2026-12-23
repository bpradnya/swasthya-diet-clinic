const buttons = document.querySelectorAll('.read-more');

buttons.forEach(function (button) {
  button.setAttribute('aria-expanded', 'false');

  button.addEventListener('click', function () {
    const details = button.nextElementSibling;
    if (!details) return;

    const isOpen = details.classList.toggle('open');
    button.setAttribute('aria-expanded', String(isOpen));
    button.textContent = isOpen ? 'Show Less ↑' : 'Read More ↓';
  });
});
