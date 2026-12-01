document.addEventListener('DOMContentLoaded', () => {
  // Smoothly close the mobile navigation after selecting a section.
  const navLinks = document.querySelectorAll('.navbar-nav .nav-link');
  const navMenu = document.getElementById('mainNav');
  navLinks.forEach((link) => {
    link.addEventListener('click', () => {
      if (window.innerWidth < 992 && navMenu.classList.contains('show')) {
        const collapse = bootstrap.Collapse.getOrCreateInstance(navMenu);
        collapse.hide();
      }
    });
  });

  // Highlight the navigation item for the section currently in view.
  const sections = document.querySelectorAll('header[id], main section[id]');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        navLinks.forEach((link) => {
          link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`);
        });
      }
    });
  }, { rootMargin: '-35% 0px -55% 0px' });
  sections.forEach((section) => observer.observe(section));
});
// 2023800112_김지윤
