// Elevate Coders Academy — landing page interactions

document.addEventListener('DOMContentLoaded', () => {

  // ---- Course search filter ----
  const searchInput = document.querySelector('.courses__search input');
  const cards = document.querySelectorAll('.course-card');

  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      const q = e.target.value.trim().toLowerCase();
      cards.forEach(card => {
        const text = card.textContent.toLowerCase();
        card.style.display = text.includes(q) ? '' : 'none';
      });
    });
  }

  // ---- Scroll reveal for path steps & course cards ----
  const revealTargets = document.querySelectorAll('.path__step, .course-card, .dash-card');
  revealTargets.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(14px)';
    el.style.transition = 'opacity .5s ease, transform .5s ease';
  });

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  revealTargets.forEach(el => observer.observe(el));

  // ---- Smooth-scroll nav links already handled via CSS scroll-behavior ----
});