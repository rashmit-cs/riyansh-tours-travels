// ============================================
// RIYANSH TOURS & TRAVELS — site behaviour
// ============================================

document.addEventListener('DOMContentLoaded', () => {

  // Footer year
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Mobile nav toggle
  const navToggle = document.getElementById('nav-toggle');
  const siteNav = document.getElementById('site-nav');

  if (navToggle && siteNav) {
    navToggle.addEventListener('click', () => {
      const isOpen = siteNav.classList.toggle('nav-open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
      navToggle.classList.toggle('open', isOpen);
    });

    siteNav.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        siteNav.classList.remove('nav-open');
        navToggle.setAttribute('aria-expanded', 'false');
        navToggle.classList.remove('open');
      });
    });
  }

  // Route-spine scroll progress (signature element:
  // the orange line fills in as the visitor moves down the page,
  // like a route tracker following the trip)
  const routeFill = document.querySelector('.route-path-fill');
  const ROUTE_LENGTH = 1400; // matches stroke-dasharray in CSS

  function updateRouteProgress() {
    if (!routeFill) return;
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? Math.min(scrollTop / docHeight, 1) : 0;
    const offset = ROUTE_LENGTH - progress * ROUTE_LENGTH;
    routeFill.style.strokeDashoffset = String(offset);
  }

  window.addEventListener('scroll', updateRouteProgress, { passive: true });
  window.addEventListener('resize', updateRouteProgress);
  updateRouteProgress();

  // Booking form — client-side only (no backend wired up).
  // Builds a WhatsApp message from the fields so the enquiry
  // still reaches the booking line even without a server.
  const form = document.getElementById('booking-form');
  const formNote = document.getElementById('form-note');

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();

      const name = form.name.value.trim();
      const phone = form.phone.value.trim();
      const date = form.date.value;
      const pickup = form.pickup.value.trim();
      const drop = form.drop.value.trim();
      const notes = form.notes.value.trim();

      if (!name || !phone) {
        formNote.style.color = '#C0392B';
        formNote.textContent = 'Please add your name and phone number.';
        return;
      }

      const phoneDigits = phone.replace(/\D/g, '');
      if (phoneDigits.length < 10) {
        formNote.style.color = '#C0392B';
        formNote.textContent = 'Please enter a valid phone number.';
        return;
      }

      const lines = [
        `New booking enquiry — Riyansh Tours & Travels`,
        `Name: ${name}`,
        `Phone: ${phone}`,
        date ? `Travel date: ${date}` : null,
        pickup ? `Pickup: ${pickup}` : null,
        drop ? `Drop: ${drop}` : null,
        notes ? `Notes: ${notes}` : null,
      ].filter(Boolean).join('\n');

      const waLink = `https://wa.me/917768946143?text=${encodeURIComponent(lines)}`;

      formNote.style.color = '#4C8B5E';
      formNote.textContent = 'Opening WhatsApp to send your request to Mr. Shiva...';

      window.open(waLink, '_blank', 'noopener');
      form.reset();
    });
  }

});
