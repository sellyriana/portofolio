
// Navbar & scrollspy Bootstrap

const menu = document.getElementById('menu');
menu.querySelectorAll('.nav-link').forEach(link =>
  link.addEventListener('click', () => {
    if (menu.classList.contains('show')) {
      bootstrap.Collapse.getOrCreateInstance(menu).hide();
    }
  })
);

const barObs = new IntersectionObserver((entries, obs) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.style.width = e.target.dataset.level + '%';
      obs.unobserve(e.target);
    }
  });
}, { threshold: 0.4 });

document.querySelectorAll('.progress-bar').forEach(b => barObs.observe(b));


document.getElementById('year').textContent = new Date().getFullYear();
