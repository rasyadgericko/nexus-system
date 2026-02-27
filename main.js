/* ============================================================
   NEXUS_SYSTEM — main.js
   Interactions, animations, and page logic
   ============================================================ */

'use strict';

/* ── Init lucide icons ─────────────────────────────────────── */
lucide.createIcons();

/* ── Hero background boxes ─────────────────────────────────── */
(function initHeroBoxes() {
  const container = document.getElementById('hero-boxes-container');
  if (!container) return;

  // Reduced from 150×100 (15 000 nodes) → 80×60 (4 800 nodes) for DOM performance
  const COLS = 80;
  const ROWS = 60;

  const colors = [
    'rgb(163 230 53)',   // lime-400 (brand green)
    'rgb(190 242 100)',  // lime-300 (lighter green)
    'rgb(132 204 22)',   // lime-500 (deeper green)
    'rgb(255 255 255)',  // white
    'rgb(240 253 244)',  // near-white with green tint
  ];

  const getColor = () => colors[Math.floor(Math.random() * colors.length)];

  // SVG plus icon (placed at every even col/row intersection)
  const plusPath = 'M12 6v12m6-6H6';
  const makePlus = () => {
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('class', 'hb-plus');
    svg.setAttribute('viewBox', '0 0 24 24');
    const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    path.setAttribute('d', plusPath);
    svg.appendChild(path);
    return svg;
  };

  const build = () => {
    // Build the whole grid in a DocumentFragment — single reflow on insert
    const wrap = document.createElement('div');
    wrap.className = 'hb-wrap';

    const frag = document.createDocumentFragment();
    for (let i = 0; i < COLS; i++) {
      const col = document.createElement('div');
      col.className = 'hb-col';
      for (let j = 0; j < ROWS; j++) {
        const cell = document.createElement('div');
        cell.className = 'hb-cell';
        if (i % 2 === 0 && j % 2 === 0) cell.appendChild(makePlus());
        col.appendChild(cell);
      }
      frag.appendChild(col);
    }
    wrap.appendChild(frag);
    container.appendChild(wrap);

    // Event delegation — one listener per event, not 4 800
    wrap.addEventListener('mouseover', (e) => {
      const cell = e.target.closest('.hb-cell');
      if (!cell) return;
      cell.style.transition = 'none';
      cell.style.backgroundColor = getColor();
    });

    wrap.addEventListener('mouseout', (e) => {
      const cell = e.target.closest('.hb-cell');
      if (!cell || cell.contains(e.relatedTarget)) return;
      cell.style.transition = 'background-color 2s ease';
      cell.style.backgroundColor = '';
    });
  };

  // Defer grid build to idle time — purely decorative, never on critical path
  if (typeof requestIdleCallback !== 'undefined') {
    requestIdleCallback(build, { timeout: 800 });
  } else {
    setTimeout(build, 0);
  }
})();

/* ── Navbar scroll behaviour ───────────────────────────────── */
(function initNavbar() {
  const navbar = document.getElementById('navbar');
  if (!navbar) return;

  const onScroll = () => {
    if (window.scrollY > 24) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll(); // run once on load
})();

/* ── Mobile menu ───────────────────────────────────────────── */
(function initMobileMenu() {
  const btn  = document.getElementById('mobile-menu-btn');
  const menu = document.getElementById('mobile-menu');
  if (!btn || !menu) return;

  btn.addEventListener('click', () => {
    menu.classList.toggle('open');
    // swap icon
    const icon = btn.querySelector('[data-lucide]');
    if (icon) {
      const isOpen = menu.classList.contains('open');
      icon.setAttribute('data-lucide', isOpen ? 'x' : 'menu');
      lucide.createIcons();
    }
  });

  document.querySelectorAll('.menu-link').forEach(link => {
    link.addEventListener('click', () => menu.classList.remove('open'));
  });
})();

/* ── Tab switcher (demo section) ───────────────────────────── */
(function initTabs() {
  window.switchTab = function(tabId) {
    // Hide all content
    document.querySelectorAll('.tab-content').forEach(el => {
      el.classList.remove('active');
    });

    // Show target
    const target = document.getElementById(`content-${tabId}`);
    if (target) target.classList.add('active');

    // Reset all triggers
    document.querySelectorAll('.tab-trigger').forEach(trigger => {
      trigger.classList.remove('active-tab');
      const dot = trigger.querySelector('.tab-dot');
      if (dot) dot.remove();
    });

    // Activate trigger
    const activeTrigger = document.getElementById(`trigger-${tabId}`);
    if (activeTrigger) {
      activeTrigger.classList.add('active-tab');
      const dot = document.createElement('div');
      dot.className = 'tab-dot w-1.5 h-1.5 bg-lime-400 animate-pulse rounded-none';
      activeTrigger.appendChild(dot);
    }
  };
})();

/* ── Collaborative cursors ─────────────────────────────────── */
(function initCursors() {
  const cursors = [
    document.getElementById('cursor-1'),
    document.getElementById('cursor-2'),
  ].filter(Boolean);

  if (!cursors.length) return;

  const clamp = (v, min, max) => Math.max(min, Math.min(max, v));

  const positions = cursors.map(c => ({
    left: parseFloat(c.style.left) || 20,
    top:  parseFloat(c.style.top)  || 30,
  }));

  setInterval(() => {
    cursors.forEach((c, i) => {
      positions[i].left = clamp(positions[i].left + (Math.random() - 0.5) * 6, 5, 90);
      positions[i].top  = clamp(positions[i].top  + (Math.random() - 0.5) * 6, 5, 85);
      c.style.left = `${positions[i].left}%`;
      c.style.top  = `${positions[i].top}%`;
    });
  }, 2200);
})();

/* ── Scroll-reveal (IntersectionObserver) ──────────────────── */
(function initReveal() {
  const els = document.querySelectorAll('[data-reveal]');
  if (!els.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );

  els.forEach(el => observer.observe(el));
})();

/* ── Animated stat bars (chart) ────────────────────────────── */
(function initStatBars() {
  const bars = document.querySelectorAll('.stat-bar');
  if (!bars.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          // Stagger bar animations
          const barEls = entry.target.querySelectorAll('.stat-bar');
          barEls.forEach((bar, i) => {
            setTimeout(() => bar.classList.add('animated'), i * 60);
          });
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.3 }
  );

  // Observe the chart container
  const chart = document.getElementById('bar-chart');
  if (chart) observer.observe(chart);
})();

/* ── Animated counters ─────────────────────────────────────── */
(function initCounters() {
  const counters = document.querySelectorAll('[data-count]');
  if (!counters.length) return;

  const animateCounter = (el) => {
    const target   = parseFloat(el.dataset.count);
    const suffix   = el.dataset.suffix || '';
    const prefix   = el.dataset.prefix || '';
    const decimals = el.dataset.decimals ? parseInt(el.dataset.decimals) : 0;
    const duration = 1800;
    const start    = performance.now();

    const tick = (now) => {
      const elapsed  = now - start;
      const progress = Math.min(elapsed / duration, 1);
      // Ease out expo
      const eased    = 1 - Math.pow(1 - progress, 4);
      const value    = target * eased;
      el.textContent = prefix + value.toFixed(decimals) + suffix;
      if (progress < 1) requestAnimationFrame(tick);
    };

    requestAnimationFrame(tick);
  };

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.5 }
  );

  counters.forEach(el => observer.observe(el));
})();

/* ── Testimonial carousel ──────────────────────────────────── */
(function initTestimonialCarousel() {
  const viewport = document.querySelector('.testimonial-viewport');
  const track    = document.getElementById('testimonial-track');
  const prevBtn  = document.getElementById('testimonial-prev');
  const nextBtn  = document.getElementById('testimonial-next');
  const dotsWrap = document.getElementById('testimonial-dots');

  if (!track || !viewport) return;

  const cards   = Array.from(track.children);
  const total   = cards.length;
  let current   = 0;
  let autoTimer = null;

  const getVisibleCount = () => {
    if (window.innerWidth >= 1024) return 3;
    if (window.innerWidth >= 640)  return 2;
    return 1;
  };

  // Max index so the last page fills the container without over-scrolling
  const getMaxIndex = () => Math.max(0, total - getVisibleCount());

  // Build dots
  if (dotsWrap) {
    cards.forEach((_, i) => {
      const dot = document.createElement('button');
      dot.setAttribute('aria-label', `Go to slide ${i + 1}`);
      dot.style.cssText = 'width:6px; height:6px; padding:0; border:none; border-radius:0; flex-shrink:0; background:#3f3f46; transition:width 0.3s, background 0.3s; cursor:pointer;';
      dot.addEventListener('click', () => goTo(i));
      dotsWrap.appendChild(dot);
    });
  }

  const updateDots = () => {
    if (!dotsWrap) return;
    Array.from(dotsWrap.children).forEach((dot, i) => {
      dot.style.width      = i === current ? '20px' : '6px';
      dot.style.background = i === current ? '#a3e635' : '#3f3f46';
    });
  };

  // Core: translate by pixel width of one card (= container ÷ visibleCount)
  // Wraps: past max → 0, below 0 → max
  const goTo = (idx) => {
    const max = getMaxIndex();
    if (idx > max) idx = 0;
    if (idx < 0)   idx = max;
    current = idx;

    const containerWidth = viewport.offsetWidth;
    const cardWidth      = containerWidth / getVisibleCount();
    track.style.transform = `translateX(${-current * cardWidth}px)`;
    updateDots();
  };

  const startAuto = () => {
    stopAuto();
    autoTimer = setInterval(() => goTo(current + 1), 5000);
  };
  const stopAuto = () => { clearInterval(autoTimer); autoTimer = null; };

  if (prevBtn) prevBtn.addEventListener('click', () => { goTo(current - 1); startAuto(); });
  if (nextBtn) nextBtn.addEventListener('click', () => { goTo(current + 1); startAuto(); });

  // Pause on hover
  track.addEventListener('mouseenter', stopAuto);
  track.addEventListener('mouseleave', startAuto);

  // Touch / swipe
  let touchStartX = 0;
  track.addEventListener('touchstart', e => {
    touchStartX = e.touches[0].clientX;
    stopAuto();
  }, { passive: true });
  track.addEventListener('touchend', e => {
    const diff = touchStartX - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 44) goTo(diff > 0 ? current + 1 : current - 1);
    startAuto();
  });

  // Recalculate on resize without debounce lag
  let resizeRaf;
  window.addEventListener('resize', () => {
    cancelAnimationFrame(resizeRaf);
    resizeRaf = requestAnimationFrame(() => goTo(current));
  });

  goTo(0);
  startAuto();
})();

/* ── Comparison table hover ────────────────────────────────── */
(function initCompareHover() {
  document.querySelectorAll('.compare-row').forEach(row => {
    row.addEventListener('mouseenter', () => {
      row.style.background = 'rgba(163,230,53,0.03)';
    });
    row.addEventListener('mouseleave', () => {
      row.style.background = '';
    });
  });
})();

/* ── CTA mouse spotlight ───────────────────────────────────── */
(function initCtaSpotlight() {
  const section   = document.querySelector('.cta-section');
  const ctaBorder = section && section.querySelector('.cta-border');
  const cursor    = section && section.querySelector('.cta-spotlight-cursor');
  if (!section || !ctaBorder || !cursor) return;

  section.addEventListener('mousemove', (e) => {
    const rect = ctaBorder.getBoundingClientRect();
    cursor.style.setProperty('--cx', `${e.clientX - rect.left}px`);
    cursor.style.setProperty('--cy', `${e.clientY - rect.top}px`);
  });
})();

/* ── Active nav link highlighting ──────────────────────────── */
(function initActiveNav() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('nav a[href^="#"]');

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          navLinks.forEach(link => {
            const isMatch = link.getAttribute('href') === `#${entry.target.id}`;
            link.classList.toggle('text-lime-400', isMatch);
            link.classList.toggle('text-zinc-500', !isMatch);
          });
        }
      });
    },
    { threshold: 0.4 }
  );

  sections.forEach(s => observer.observe(s));
})();
