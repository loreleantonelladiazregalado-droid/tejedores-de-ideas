// Tejedores de Ideas — interacciones
(function () {
  const WHATSAPP = '51978339113';

  // Header con fondo al hacer scroll
  const header = document.querySelector('.header');
  const onScroll = () => header && header.classList.toggle('is-scrolled', window.scrollY > 10);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  // Menú móvil
  const toggle = document.querySelector('.menu-toggle');
  const setMenu = (open) => {
    document.body.classList.toggle('menu-open', open);
    if (toggle) {
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
    }
  };
  if (toggle) {
    toggle.addEventListener('click', () => setMenu(!document.body.classList.contains('menu-open')));
    document.querySelectorAll('.nav a').forEach((a) => a.addEventListener('click', () => setMenu(false)));
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setMenu(false); });
  }

  // Aparición al hacer scroll
  const items = document.querySelectorAll('.reveal');
  // Lo que ya está en pantalla al cargar se muestra de inmediato
  items.forEach((el) => {
    if (el.getBoundingClientRect().top < window.innerHeight) el.classList.add('is-in');
  });
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    items.forEach((el) => io.observe(el));
  } else {
    items.forEach((el) => el.classList.add('is-in'));
  }

  // Filtros de productos
  const filters = document.querySelectorAll('.filter');
  const cards = document.querySelectorAll('.card[data-cat]');
  filters.forEach((btn) => {
    btn.addEventListener('click', () => {
      const f = btn.dataset.filter;
      filters.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', String(active));
      });
      cards.forEach((card) => {
        const show = f === 'todos' || card.dataset.cat === f;
        card.classList.toggle('is-hidden', !show);
        if (show) card.classList.add('is-in');
      });
    });
  });

  // "Consultar" abre WhatsApp con el nombre del producto
  document.querySelectorAll('[data-product]').forEach((a) => {
    const text = encodeURIComponent('¡Hola, Tejedores de Ideas! Me interesa la "' + a.dataset.product + '". ¿Está disponible?');
    a.href = 'https://wa.me/' + WHATSAPP + '?text=' + text;
    a.target = '_blank';
    a.rel = 'noopener';
  });

  // Año actual
  document.querySelectorAll('[data-year]').forEach((el) => { el.textContent = new Date().getFullYear(); });
})();
