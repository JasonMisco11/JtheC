// Scroll reveal: fade sections up as they enter the viewport.
const revealEls = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  revealEls.forEach((el) => io.observe(el));
} else {
  revealEls.forEach((el) => el.classList.add('is-visible'));
}

// Mega menus: hover on desktop, click/tap everywhere.
const desktop = window.matchMedia('(min-width: 1025px)');
const megaItems = document.querySelectorAll('.nav__item.has-mega');

const closeAll = (except) => {
  megaItems.forEach((item) => {
    if (item !== except) {
      item.classList.remove('is-open');
      item.querySelector('.nav__link').setAttribute('aria-expanded', 'false');
    }
  });
};

megaItems.forEach((item) => {
  const trigger = item.querySelector('.nav__link');
  let timer;

  item.addEventListener('mouseenter', () => {
    if (!desktop.matches) return;
    clearTimeout(timer);
    closeAll(item);
    item.classList.add('is-open');
    trigger.setAttribute('aria-expanded', 'true');
  });
  item.addEventListener('mouseleave', () => {
    if (!desktop.matches) return;
    timer = setTimeout(() => {
      item.classList.remove('is-open');
      trigger.setAttribute('aria-expanded', 'false');
    }, 150);
  });
  trigger.addEventListener('click', () => {
    const open = !item.classList.contains('is-open');
    closeAll(item);
    item.classList.toggle('is-open', open);
    trigger.setAttribute('aria-expanded', String(open));
  });
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeAll();
});

// Mobile drawer.
const toggle = document.querySelector('.menu-toggle');
toggle.addEventListener('click', () => {
  const open = document.body.classList.toggle('nav-open');
  toggle.setAttribute('aria-expanded', String(open));
  toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
});
document.querySelectorAll('.nav a').forEach((a) =>
  a.addEventListener('click', () => {
    document.body.classList.remove('nav-open');
    toggle.setAttribute('aria-expanded', 'false');
  })
);

// Testimonial carousel arrows.
const track = document.querySelector('.carousel__track');
if (track) {
  const step = () => track.firstElementChild.getBoundingClientRect().width + 16;
  document.querySelector('.carousel__btn--next').addEventListener('click', () => {
    const atEnd = track.scrollLeft + track.clientWidth >= track.scrollWidth - 4;
    track.scrollTo({ left: atEnd ? 0 : track.scrollLeft + step() });
  });
  document.querySelector('.carousel__btn--prev').addEventListener('click', () => {
    track.scrollTo({ left: Math.max(0, track.scrollLeft - step()) });
  });
}

document.getElementById('year').textContent = new Date().getFullYear();
