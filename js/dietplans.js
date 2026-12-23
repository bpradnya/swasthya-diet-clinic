const buttons = document.querySelectorAll('.read-more');

buttons.forEach(function(button) {
  button.addEventListener('click', function() {
    const details = button.nextElementSibling;
    details.classList.toggle('open');

    if (details.classList.contains('open')) {
      button.textContent = 'Show Less ↑';
    } else {
      button.textContent = 'Read More ↓';
    }
  });
});