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

const form = document.getElementById('contactForm');
const status = document.getElementById('formStatus');

form.addEventListener('submit', e => {
  e.preventDefault();
  form.classList.add('was-validated');
  if (!form.checkValidity()) {
    status.textContent = 'Periksa kembali kolom yang bertanda merah.';
    return;
  }
  
  const { name, email, message } = form.elements;
  const subject = encodeURIComponent('Pesan dari portofolio: ' + name.value.trim());
  const body = encodeURIComponent(message.value.trim() + '\n\n' + name.value.trim() + ' (' + email.value.trim() + ')');
  status.textContent = 'Membuka aplikasi email untuk mengirim pesan...';
  window.location.href = `mailto:email@contoh.com?subject=${subject}&body=${body}`;
  form.reset();
  form.classList.remove('was-validated');
});

document.getElementById('year').textContent = new Date().getFullYear();
