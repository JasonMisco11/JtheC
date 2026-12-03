// Janelle the Creative — shared behaviour for the v2 pages.

// Mobile menu
const menuBtn = document.querySelector('.menu-btn');
const nav = document.getElementById('nav');
if (menuBtn && nav) {
  nav.setAttribute('tabindex', '-1'); // lets the open panel take focus without outlining a link

  // Blurred backdrop behind the slide-in panel (styled only on smaller screens)
  const backdrop = document.createElement('div');
  backdrop.className = 'nav-backdrop';
  backdrop.setAttribute('aria-hidden', 'true');
  document.body.append(backdrop);

  const isOpen = () => menuBtn.getAttribute('aria-expanded') === 'true';
  const setOpen = open => {
    if (open === isOpen()) return;
    menuBtn.setAttribute('aria-expanded', String(open));
    menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    nav.classList.toggle('is-open', open);
    backdrop.classList.toggle('is-open', open);
    document.body.classList.toggle('menu-open', open);
    if (open) nav.focus({ preventScroll: true });
    else menuBtn.focus({ preventScroll: true });
  };
  menuBtn.addEventListener('click', () => setOpen(!isOpen()));
  backdrop.addEventListener('click', () => setOpen(false));
  nav.addEventListener('click', e => { if (e.target.closest('a')) setOpen(false); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') setOpen(false); });
  // Close if the screen grows to desktop width while open
  matchMedia('(min-width: 1081px)').addEventListener('change', e => { if (e.matches) setOpen(false); });
}

// Reveal on scroll
const revealItems = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver(entries => entries.forEach(en => {
    if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); }
  }), { rootMargin: '0px 0px -8% 0px' });
  revealItems.forEach(el => io.observe(el));
} else {
  revealItems.forEach(el => el.classList.add('is-in'));
}

// Forms: front-end only until a form/mailing service is connected.
// TODO: point these at a real endpoint (e.g. Formspree, Mailchimp) before launch.
document.querySelectorAll('.js-form').forEach(form => {
  form.addEventListener('submit', e => {
    e.preventDefault();
    const invalid = [...form.querySelectorAll('input, select, textarea')].find(f => !f.checkValidity());
    if (invalid) { invalid.reportValidity(); return; }

    // Contact form: hand the message to the visitor's own email app.
    if (form.dataset.mailto) {
      const data = new FormData(form);
      const type = form.querySelector('select option:checked')?.textContent || 'Enquiry';
      const subject = `${type}: ${data.get('name')}`;
      const body = `${data.get('message')}\n\n${data.get('name')}\n${data.get('email')}`;
      window.location.href = `mailto:${form.dataset.mailto}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      form.classList.add('is-done');
      return; // keep the text in the form in case their email app doesn't open
    }

    form.classList.add('is-done');
    form.reset();
  });
});

// Contact page: preselect the enquiry type from ?type=
const typeSelect = document.getElementById('enquiry-type');
if (typeSelect) {
  const type = new URLSearchParams(location.search).get('type');
  if (type && [...typeSelect.options].some(o => o.value === type)) typeSelect.value = type;
}

// Click-to-load YouTube (no YouTube requests until the visitor presses play)
document.querySelectorAll('.video[data-youtube]').forEach(btn => {
  btn.addEventListener('click', () => {
    const iframe = document.createElement('iframe');
    iframe.src = `https://www.youtube-nocookie.com/embed/${btn.dataset.youtube}?autoplay=1&rel=0`;
    iframe.title = btn.getAttribute('aria-label') || 'YouTube video';
    iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture';
    iframe.allowFullscreen = true;
    const frame = document.createElement('div');
    frame.className = 'video';
    frame.append(iframe);
    btn.replaceWith(frame);
    iframe.focus();
  }, { once: true });
});
