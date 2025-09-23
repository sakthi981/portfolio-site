// Theme toggle with persistence and smooth transition
const themeToggle = document.getElementById('themeToggle');
const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
const storedTheme = localStorage.getItem('theme');
if(storedTheme){
  document.body.classList.toggle('dark', storedTheme === 'dark');
} else if(prefersDark){
  document.body.classList.add('dark');
}
themeToggle?.addEventListener('click', () => {
  const nextDark = !document.body.classList.contains('dark');
  document.documentElement.style.setProperty('transition','color .2s ease, background-color .2s ease');
  document.body.classList.toggle('dark', nextDark);
  localStorage.setItem('theme', nextDark ? 'dark' : 'light');
  window.setTimeout(()=>{document.documentElement.style.removeProperty('transition')}, 250);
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

// IntersectionObserver for entrance animations
const revealEls = document.querySelectorAll('.reveal, .reveal-up, .reveal-scale, .card, .project-card');
const revealObserver = new IntersectionObserver((entries, obs) => {
  entries.forEach(entry => {
    if(entry.isIntersecting){
      entry.target.classList.add('is-visible');
      obs.unobserve(entry.target);
    }
  });
},{threshold:0.12, rootMargin:'0px 0px -60px 0px'});
revealEls.forEach(el => revealObserver.observe(el));



