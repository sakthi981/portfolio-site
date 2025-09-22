// Theme toggle
const themeToggle = document.getElementById('themeToggle');
themeToggle?.addEventListener('click', () => {
  document.body.classList.toggle('dark');
});

// Project filters
const filterChips = document.querySelectorAll('.filters .chip');
const projectCards = document.querySelectorAll('.project-card');
filterChips.forEach(chip => {
  chip.addEventListener('click', () => {
    filterChips.forEach(c => c.classList.remove('active'));
    chip.classList.add('active');
    const type = chip.getAttribute('data-filter');
    projectCards.forEach(card => {
      const matches = type === 'all' || card.getAttribute('data-type') === type;
      card.style.display = matches ? '' : 'none';
    });
  });
});

// Contact form (dummy submit)
const contactForm = document.getElementById('contactForm');
contactForm?.addEventListener('submit', (e) => {
  e.preventDefault();
  alert('Thanks! Your message has been queued.');
  contactForm.reset();
});



