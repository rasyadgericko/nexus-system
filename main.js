/* ============================================================
   NEXUS_SYSTEM — main.js
   Interactions, animations, and page logic
   ============================================================ */

'use strict';

/* ── Init lucide icons ─────────────────────────────────────── */
lucide.createIcons();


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
      lucide.createIcons({ nodes: [btn] });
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
  }, { passive: true });
})();

/* ── Scramble text (hacker cypher effect) ───────────────────── */
(function initScramble() {
  const CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%_/\\<>|?!';

  const scramble = (el) => {
    const duration = parseInt(el.dataset.scrambleDuration || '900');
    const textNodes = [];

    const walk = (node) => {
      if (node.nodeType === Node.TEXT_NODE) {
        textNodes.push({ node, original: node.textContent });
      } else {
        node.childNodes.forEach(walk);
      }
    };
    walk(el);

    if (!textNodes.length) return;

    const totalChars = textNodes.reduce((sum, t) => sum + t.original.length, 0);
    const start = performance.now();

    const tick = (now) => {
      const progress    = Math.min((now - start) / duration, 1);
      const resolved    = Math.floor(progress * totalChars);
      let idx = 0;

      textNodes.forEach(({ node, original }) => {
        let out = '';
        for (let i = 0; i < original.length; i++) {
          const ch   = original[i];
          const pass = ch === ' ' || ch === '\n' || ch === '\t' || ch === '\u00a0';
          out += (idx < resolved || pass)
            ? ch
            : CHARS[Math.floor(Math.random() * CHARS.length)];
          idx++;
        }
        node.textContent = out;
      });

      if (progress < 1) {
        requestAnimationFrame(tick);
      } else {
        textNodes.forEach(({ node, original }) => { node.textContent = original; });
      }
    };

    requestAnimationFrame(tick);
  };

  const els = document.querySelectorAll('[data-scramble]');
  if (!els.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const delay = parseInt(entry.target.dataset.scrambleDelay || '0');
          if (delay > 0) {
            setTimeout(() => scramble(entry.target), delay);
          } else {
            scramble(entry.target);
          }
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.3 }
  );

  els.forEach(el => observer.observe(el));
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
