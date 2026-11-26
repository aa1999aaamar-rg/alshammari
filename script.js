// ===== بيانات التواصل — عدّلها هنا =====
// رقم الواتساب بالصيغة الدولية بدون + (مثال: 9665XXXXXXXX)
const WHATSAPP_NUMBER = '966551234567';

(function () {
  const root = document.documentElement;
  root.classList.add('js');
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const isSmall = window.matchMedia('(max-width: 760px)').matches;

  // ---------- loader: hide as soon as the page is ready (CSS also hides it at ~1.1s) ----------
  const loader = document.querySelector('.loader');
  const hideLoader = () => { root.classList.add('loaded'); setTimeout(() => loader && loader.remove(), 900); };
  setTimeout(hideLoader, reduce ? 0 : 1250);

  // ---------- header: shrink/blur, progress, menu ----------
  const header = document.querySelector('.site-header');
  const progress = document.querySelector('.scroll-progress');
  const btn = document.querySelector('.menu-btn');
  const menu = document.getElementById('menu');
  const heroMedia = document.querySelector('.hero-media');
  const watermark = document.querySelector('.watermark');
  const hero = document.querySelector('.hero');
  let ticking = false;
  function onScroll() {
    if (ticking) return; ticking = true;
    requestAnimationFrame(() => {
      const y = window.scrollY;
      header.classList.toggle('scrolled', y > 30);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (progress) progress.style.setProperty('--p', max > 0 ? (y / max).toFixed(4) : 0);
      if (!reduce) {
        if (heroMedia && y < hero.offsetHeight) heroMedia.style.transform = 'translate3d(0,' + (y * 0.28).toFixed(1) + 'px,0)';
        if (watermark) {
          const r = watermark.parentElement.getBoundingClientRect();
          if (r.bottom > 0 && r.top < window.innerHeight) watermark.style.setProperty('--py', (r.top * -0.15).toFixed(1) + 'px');
        }
      }
      ticking = false;
    });
  }
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();

  function closeMenu() { menu.classList.remove('open'); header.classList.remove('menu-open'); btn.setAttribute('aria-expanded', 'false'); }
  btn.addEventListener('click', () => {
    const open = !menu.classList.contains('open');
    menu.classList.toggle('open', open); header.classList.toggle('menu-open', open);
    btn.setAttribute('aria-expanded', String(open));
  });
  menu.querySelectorAll('a').forEach(a => a.addEventListener('click', closeMenu));

  // ---------- active nav highlight ----------
  const navLinks = [...menu.querySelectorAll('a[href^="#"]:not(.btn)')];
  const sections = navLinks.map(a => document.querySelector(a.getAttribute('href'))).filter(Boolean);
  if ('IntersectionObserver' in window) {
    const navIO = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          navLinks.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + e.target.id));
        }
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    sections.forEach(s => navIO.observe(s));
    // clear when back in hero
    new IntersectionObserver(([e]) => { if (e.isIntersecting) navLinks.forEach(a => a.classList.remove('active')); }, { threshold: 0.6 }).observe(hero);
  }

  // ---------- gold particles in hero ----------
  const pWrap = document.querySelector('.particles');
  if (pWrap && !reduce) {
    const n = isSmall ? 16 : 30;
    const frag = document.createDocumentFragment();
    for (let i = 0; i < n; i++) {
      const p = document.createElement('i');
      const s = (Math.random() * 4 + 2).toFixed(1);
      p.style.cssText = 'left:' + (Math.random() * 100).toFixed(1) + '%;--s:' + s + 'px;--dur:' + (Math.random() * 9 + 9).toFixed(1) + 's;--delay:' + (-Math.random() * 16).toFixed(1) + 's;--dx:' + (Math.random() * 80 - 40).toFixed(0) + 'px;--o:' + (Math.random() * 0.5 + 0.35).toFixed(2);
      frag.appendChild(p);
    }
    pWrap.appendChild(frag);
    // pause when hero off-screen
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(([e]) => { pWrap.style.display = e.isIntersecting ? '' : 'none'; }).observe(hero);
    }
  }

  // ---------- split section headings into words ----------
  document.querySelectorAll('.section h2').forEach(h => {
    const words = h.textContent.trim().split(/\s+/);
    h.setAttribute('aria-label', h.textContent.trim());
    h.innerHTML = words.map((w, i) => '<span class="w" aria-hidden="true"><span style="--i:' + i + '">' + w + '</span></span>').join(' ');
    h.classList.add('split-h');
  });

  // ---------- assign reveal variants ----------
  const mark = (sel, type, step, base) => {
    document.querySelectorAll(sel).forEach((el, i) => {
      if (el.hasAttribute('data-reveal')) return;
      el.setAttribute('data-reveal', type);
      el.style.setProperty('--d', ((base || 0) + i * (step || 0)).toFixed(2) + 's');
    });
  };
  mark('.kicker', 'right');
  document.querySelectorAll('.section-head > p:not(.kicker), .about .lead, .about-grid > div > p:not(.kicker):not(.lead), .contact .lead').forEach(el => { el.setAttribute('data-reveal', 'blur'); el.style.setProperty('--d', '.15s'); });
  mark('.about-points li', 'left', 0.12, 0.1);
  mark('.card', 'card', isSmall ? 0 : 0.15);
  mark('.stat', 'zoom', 0.1);
  mark('.value', 'up', 0.1, 0.1);
  mark('.contact-list li', 'right', 0.09, 0.1);
  mark('.contact .btn-wa', 'up', 0, 0.3);
  mark('.form', 'left', 0, 0.1);

  const revealTargets = document.querySelectorAll('[data-reveal], h2.split-h, .divider');
  if ('IntersectionObserver' in window && !reduce) {
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -8% 0px' });
    revealTargets.forEach(el => io.observe(el));
  } else {
    revealTargets.forEach(el => el.classList.add('in'));
  }

  // ---------- animated counters ----------
  const counters = document.querySelectorAll('[data-count]');
  const runCounter = el => {
    const to = +el.dataset.count, from = +(el.dataset.from || 0), suffix = el.dataset.suffix || '';
    const dur = 1800, t0 = performance.now();
    const step = now => {
      const t = Math.min(1, (now - t0) / dur);
      const eased = 1 - Math.pow(1 - t, 4);
      el.textContent = Math.round(from + (to - from) * eased) + suffix;
      if (t < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };
  if ('IntersectionObserver' in window && !reduce) {
    const cIO = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) { runCounter(e.target); cIO.unobserve(e.target); } });
    }, { threshold: 0.6 });
    counters.forEach(el => { el.textContent = (el.dataset.from || 0) + (el.dataset.suffix || ''); cIO.observe(el); });
  }

  // ---------- service cards: 3D tilt (desktop) / focus glow (touch) ----------
  const cards = document.querySelectorAll('.card');
  if (finePointer && !reduce) {
    cards.forEach(card => {
      let raf = null;
      card.addEventListener('pointerenter', () => {
        card.classList.add('hot');
        card.style.transition = 'transform .25s cubic-bezier(.16,1,.3,1), box-shadow .6s, opacity .9s';
      });
      card.addEventListener('pointermove', ev => {
        if (raf) return;
        raf = requestAnimationFrame(() => {
          const r = card.getBoundingClientRect();
          const x = (ev.clientX - r.left) / r.width, y = (ev.clientY - r.top) / r.height;
          card.style.transform = 'perspective(1000px) rotateX(' + ((0.5 - y) * 10).toFixed(2) + 'deg) rotateY(' + ((x - 0.5) * 12).toFixed(2) + 'deg) translateY(-8px)';
          card.style.setProperty('--gx', (x * 100).toFixed(1) + '%');
          card.style.setProperty('--gy', (y * 100).toFixed(1) + '%');
          raf = null;
        });
      });
      card.addEventListener('pointerleave', () => {
        card.classList.remove('hot');
        card.style.transition = 'transform .8s cubic-bezier(.16,1,.3,1), box-shadow .6s, opacity .9s';
        card.style.transform = '';
      });
    });
  } else if ('IntersectionObserver' in window && !reduce) {
    // on phones: the card in the middle of the screen lights up
    const fIO = new IntersectionObserver(entries => {
      entries.forEach(e => e.target.classList.toggle('hot', e.isIntersecting));
    }, { rootMargin: '-38% 0px -38% 0px' });
    cards.forEach(c => fIO.observe(c));
  }

  // ---------- ripple on buttons ----------
  document.querySelectorAll('.btn').forEach(b => {
    b.addEventListener('pointerdown', ev => {
      if (reduce) return;
      const r = b.getBoundingClientRect();
      const size = Math.max(r.width, r.height) * 2;
      const s = document.createElement('span');
      s.className = 'ripple';
      s.style.cssText = 'width:' + size + 'px;height:' + size + 'px;left:' + (ev.clientX - r.left - size / 2) + 'px;top:' + (ev.clientY - r.top - size / 2) + 'px';
      b.appendChild(s);
      setTimeout(() => s.remove(), 700);
    });
  });

  // ---------- year ----------
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // contact form → opens WhatsApp with the message prefilled (no server needed)
  const form = document.getElementById('contact-form');
  const note = form.querySelector('.form-note');
  form.addEventListener('submit', e => {
    e.preventDefault();
    const d = new FormData(form);
    const name = (d.get('name') || '').trim(), phone = (d.get('phone') || '').trim(), msg = (d.get('message') || '').trim();
    if (!name || !phone || !msg) { note.textContent = 'فضلًا عبّئ الاسم ورقم الجوال والرسالة.'; return; }
    const text = `السلام عليكم، معكم ${name}\nالجوال: ${phone}\nالخدمة: ${d.get('service')}\n\n${msg}`;
    note.textContent = 'جارٍ فتح واتساب لإرسال رسالتك…';
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
  });
})();
