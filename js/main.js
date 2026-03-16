/* ============================================
   ENLIGHTEN CAFÉ — MAIN JS
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* ---- PRELOADER ---- */
  const preloader = document.getElementById('preloader');
  setTimeout(() => {
    preloader.classList.add('hidden');
    document.body.classList.add('page-loaded');
    triggerHeroReveal();
  }, 2400);

  /* ---- CUSTOM CURSOR ---- */
  const dot  = document.querySelector('.cur-dot');
  const ring = document.querySelector('.cur-ring');

  document.addEventListener('mousemove', e => {
    dot.style.left  = e.clientX + 'px';
    dot.style.top   = e.clientY + 'px';
    ring.style.left = e.clientX + 'px';
    ring.style.top  = e.clientY + 'px';
  });

  document.querySelectorAll('a, button, .menu-card, .g-item, .testi-card').forEach(el => {
    el.addEventListener('mouseenter', () => {
      ring.style.width  = '52px';
      ring.style.height = '52px';
      ring.style.borderColor = 'var(--gold)';
      ring.style.opacity = '1';
    });
    el.addEventListener('mouseleave', () => {
      ring.style.width  = '36px';
      ring.style.height = '36px';
      ring.style.borderColor = 'var(--gold)';
      ring.style.opacity = '0.7';
    });
  });

  /* ---- NAVBAR ---- */
  const navbar    = document.getElementById('navbar');
  const hamburger = document.getElementById('hamburger');
  const navLinks  = document.getElementById('navLinks');

  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 60);
    updateActiveNav();
    toggleScrollTop();
  });

  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    navLinks.classList.toggle('open');
  });

  navLinks.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      hamburger.classList.remove('open');
      navLinks.classList.remove('open');
    });
  });

  /* ---- ACTIVE NAV HIGHLIGHT ---- */
  function updateActiveNav() {
    const sections = document.querySelectorAll('section[id]');
    let current = '';
    sections.forEach(s => {
      if (window.scrollY >= s.offsetTop - 120) current = s.id;
    });
    document.querySelectorAll('.nav-a').forEach(a => {
      a.classList.toggle('active', a.getAttribute('href') === '#' + current);
    });
  }

  /* ---- HERO REVEAL ---- */
  function triggerHeroReveal() {
    document.querySelectorAll('.reveal').forEach((el, i) => {
      setTimeout(() => el.classList.add('visible'), i * 130);
    });
  }

  /* ---- SCROLL REVEAL ---- */
  const revealTargets = document.querySelectorAll(
    '.section-eyebrow, .section-h2, .section-sub, .about-p, ' +
    '.about-pillars, .testi-card, .contact-card, .g-item, ' +
    '.about-img-stack, .bd-item, .booking-info > *, .menu-card.visible'
  );

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  revealTargets.forEach(el => observer.observe(el));

  /* Re-observe when menu tab changes */
  function observeMenuCards() {
    document.querySelectorAll('.menu-card.visible').forEach(el => {
      el.classList.remove('in-view');
      observer.observe(el);
    });
  }

  /* ---- MENU TABS ---- */
  const tabs     = document.querySelectorAll('.tab');
  const allCards = document.querySelectorAll('.menu-card');

  function showTab(tab) {
    tabs.forEach(t => t.classList.toggle('active', t.dataset.tab === tab));
    allCards.forEach(card => {
      const show = card.dataset.cat === tab;
      card.classList.toggle('visible', show);
      card.classList.toggle('in-view', false);
    });
    setTimeout(observeMenuCards, 50);
  }

  // Init: show drinks
  showTab('drinks');

  tabs.forEach(t => {
    t.addEventListener('click', () => showTab(t.dataset.tab));
  });

  /* ---- TABLE BOOKING FORM ---- */
  const form      = document.getElementById('bookingForm');
  const success   = document.getElementById('bookingSuccess');
  const submitBtn = document.getElementById('submitBtn');

  // WhatsApp number (country code + number, no spaces or +)
  const WHATSAPP_NUMBER = '919404930627';

  // Set min date to today
  const dateInput = document.getElementById('bdate');
  if (dateInput) {
    const today = new Date().toISOString().split('T')[0];
    dateInput.setAttribute('min', today);
  }

  form.addEventListener('submit', e => {
    e.preventDefault();

    // Validation
    const required = form.querySelectorAll('[required]');
    let valid = true;
    required.forEach(field => {
      field.classList.remove('error');
      if (!field.value.trim()) {
        field.classList.add('error');
        valid = false;
      }
    });
    if (!valid) return;

    // Collect values
    const name     = document.getElementById('fname').value.trim();
    const phone    = document.getElementById('phone').value.trim();
    const email    = document.getElementById('email').value.trim() || 'Not provided';
    const guests   = document.getElementById('guests').value;
    const date     = document.getElementById('bdate').value;
    const time     = document.getElementById('btime').value;
    const occasion = document.getElementById('occasion').value || 'None';
    const requests = document.getElementById('requests').value.trim() || 'None';

    // Format date nicely
    const formattedDate = date
      ? new Date(date).toLocaleDateString('en-IN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })
      : 'Not specified';

    // Build WhatsApp message
    const message =
`🌿 *New Table Reservation — Enlighten Café* 🌿

━━━━━━━━━━━━━━━━━━━━
👤 *Guest Name:* ${name}
📞 *Phone:* ${phone}
📧 *Email:* ${email}
━━━━━━━━━━━━━━━━━━━━
🗓️ *Date:* ${formattedDate}
⏰ *Time:* ${time}
👥 *Guests:* ${guests}
🎉 *Occasion:* ${occasion}
━━━━━━━━━━━━━━━━━━━━
📝 *Special Requests:*
${requests}
━━━━━━━━━━━━━━━━━━━━
✦ Please confirm this reservation by calling or messaging the guest.`;

    // Encode and open WhatsApp
    const encodedMsg = encodeURIComponent(message);
    const waURL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMsg}`;

    // Show loading state
    submitBtn.textContent = 'Opening WhatsApp...';
    submitBtn.disabled    = true;
    submitBtn.style.opacity = '0.7';

    // Open WhatsApp in new tab
    setTimeout(() => {
      lastWaURL = waURL;
      window.open(waURL, '_blank');

      // Show success screen
      form.style.display    = 'none';
      success.style.display = 'block';
      success.style.animation = 'fadeIn 0.6s ease forwards';
    }, 800);
  });

  // Remove error on input
  form.querySelectorAll('input, select').forEach(el => {
    el.addEventListener('input', () => el.classList.remove('error'));
  });

  /* ---- SCROLL TO TOP ---- */
  const scrollTopBtn = document.getElementById('scrollTop');

  function toggleScrollTop() {
    if (scrollTopBtn) scrollTopBtn.classList.toggle('visible', window.scrollY > 600);
  }

  if (scrollTopBtn) {
    scrollTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ---- SMOOTH ANCHOR SCROLL ---- */
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const target = document.querySelector(a.getAttribute('href'));
      if (target) {
        e.preventDefault();
        const offset = 80;
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });

  /* ---- BTN RIPPLE EFFECT ---- */
  document.querySelectorAll('.btn-gold').forEach(btn => {
    btn.addEventListener('click', function(e) {
      const ripple = document.createElement('span');
      ripple.classList.add('ripple');
      const rect = btn.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height);
      ripple.style.width  = size + 'px';
      ripple.style.height = size + 'px';
      ripple.style.left   = (e.clientX - rect.left - size/2) + 'px';
      ripple.style.top    = (e.clientY - rect.top  - size/2) + 'px';
      btn.appendChild(ripple);
      setTimeout(() => ripple.remove(), 700);
    });
  });

  /* ---- GALLERY HOVER TILT ---- */
  document.querySelectorAll('.g-item').forEach(item => {
    item.addEventListener('mousemove', e => {
      const rect = item.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width  - 0.5;
      const y = (e.clientY - rect.top)  / rect.height - 0.5;
      item.style.transform = `perspective(600px) rotateY(${x * 4}deg) rotateX(${-y * 4}deg) scale(1.02)`;
    });
    item.addEventListener('mouseleave', () => {
      item.style.transform = '';
    });
  });

  /* ---- TESTIMONIAL AUTO-SCROLL (mobile) ---- */
  // Already responsive via CSS grid, no JS needed

  /* ---- SCROLL TOP BUTTON (add to DOM) ---- */
  if (!document.getElementById('scrollTop')) {
    const btn = document.createElement('button');
    btn.id = 'scrollTop';
    btn.innerHTML = '↑';
    btn.setAttribute('aria-label', 'Scroll to top');
    document.body.appendChild(btn);
    btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  }

});

/* ---- WHATSAPP RETRY LINK ---- */
let lastWaURL = '';
document.addEventListener('click', e => {
  if (e.target && e.target.id === 'waRetryLink') {
    e.preventDefault();
    if (lastWaURL) window.open(lastWaURL, '_blank');
  }
});

/* ---- GLOBAL reset booking ---- */
function resetBooking() {
  const form    = document.getElementById('bookingForm');
  const success = document.getElementById('bookingSuccess');
  const submitBtn = document.getElementById('submitBtn');

  form.reset();
  form.style.display   = 'block';
  success.style.display = 'none';
  if (submitBtn) {
    submitBtn.textContent = 'Confirm Reservation ✦';
    submitBtn.disabled    = false;
    submitBtn.style.opacity = '1';
  }
}