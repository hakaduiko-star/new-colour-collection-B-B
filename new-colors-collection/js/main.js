/* =========================================================
   NEW COLORS COLLECTION — Interactions
   GSAP + Lenis + custom behavior
   ========================================================= */

(() => {
  'use strict';

  // ---------- Loader ----------
  window.addEventListener('load', () => {
    const loader = document.getElementById('loader');
    if (!loader) return;
    setTimeout(() => loader.classList.add('hidden'), 900);
  });

  // ---------- Year ----------
  const y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();

  // ---------- Lenis smooth scroll ----------
  let lenis = null;
  if (typeof Lenis !== 'undefined') {
    lenis = new Lenis({
      duration: 1.2,
      easing: t => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    function raf(time){ lenis.raf(time); requestAnimationFrame(raf); }
    requestAnimationFrame(raf);
  }

  // ---------- GSAP + ScrollTrigger ----------
  if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);

    // Hero entrance
    const heroTl = gsap.timeline({ delay: 0.95 });
    heroTl
      .from('.hero-eyebrow', { opacity: 0, y: 20, duration: 0.9, ease: 'power3.out' })
      .from('.hero-title .line', { yPercent: 110, duration: 1.1, ease: 'power4.out', stagger: 0.12 }, '-=0.5')
      .from('.hero-sub', { opacity: 0, y: 20, duration: 0.9, ease: 'power3.out' }, '-=0.7')
      .from('.hero-cta .btn', { opacity: 0, y: 20, duration: 0.7, ease: 'power3.out', stagger: 0.08 }, '-=0.6')
      .from('.hero-meta .meta-item', { opacity: 0, y: 20, duration: 0.7, ease: 'power3.out', stagger: 0.1 }, '-=0.5')
      .from('.hero-scroll', { opacity: 0, duration: 0.8 }, '-=0.4');

    // Reveal on scroll
    document.querySelectorAll('[data-reveal]').forEach(el => {
      ScrollTrigger.create({
        trigger: el,
        start: 'top 88%',
        onEnter: () => el.classList.add('visible'),
      });
    });

    // Hero parallax orbs
    gsap.to('.orb-1', { y: -100, x: 50, scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: 1 } });
    gsap.to('.orb-2', { y: -80, x: -60, scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: 1 } });
    gsap.to('.orb-3', { y: -60, x: 40, scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: 1 } });

    // Hero floaters parallax
    gsap.to('.floater', { y: -120, scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: 1 } });

    // Category card 3D tilt
    document.querySelectorAll('.cat-card').forEach(card => {
      card.addEventListener('mousemove', e => {
        const r = card.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        gsap.to(card, { rotateY: x * 8, rotateX: -y * 8, transformPerspective: 800, duration: 0.4, ease: 'power2.out' });
      });
      card.addEventListener('mouseleave', () => {
        gsap.to(card, { rotateY: 0, rotateX: 0, duration: 0.6, ease: 'power3.out' });
      });
    });

    // Animated counters
    document.querySelectorAll('[data-count]').forEach(el => {
      const target = parseInt(el.dataset.count, 10);
      const obj = { v: 0 };
      ScrollTrigger.create({
        trigger: el,
        start: 'top 85%',
        once: true,
        onEnter: () => {
          gsap.to(obj, {
            v: target,
            duration: 2.2,
            ease: 'power2.out',
            onUpdate: () => { el.textContent = Math.floor(obj.v).toLocaleString('en-IN'); }
          });
        }
      });
    });

    // Section title split
    gsap.utils.toArray('.section-title').forEach(title => {
      gsap.from(title, {
        y: 60,
        opacity: 0,
        duration: 1.2,
        ease: 'power4.out',
        scrollTrigger: { trigger: title, start: 'top 88%' }
      });
    });

    // Banner parallax bg
    gsap.to('.banner::before', {});
    gsap.from('.banner-text > *', { y: 40, opacity: 0, duration: 1, stagger: 0.15, ease: 'power3.out', scrollTrigger: { trigger: '.banner', start: 'top 75%' } });
  }

  // ---------- Magnetic buttons ----------
  document.querySelectorAll('.magnetic').forEach(btn => {
    btn.addEventListener('mousemove', e => {
      const r = btn.getBoundingClientRect();
      const x = e.clientX - r.left - r.width / 2;
      const y = e.clientY - r.top - r.height / 2;
      btn.style.transform = `translate(${x * 0.25}px, ${y * 0.35}px)`;
    });
    btn.addEventListener('mouseleave', () => { btn.style.transform = ''; });
  });

  // ---------- Custom cursor ----------
  const cursor = document.getElementById('cursor');
  const follower = document.getElementById('cursorFollower');
  if (cursor && follower && window.matchMedia('(min-width: 901px)').matches) {
    let mx = 0, my = 0, fx = 0, fy = 0;
    document.addEventListener('mousemove', e => {
      mx = e.clientX; my = e.clientY;
      cursor.style.transform = `translate(${mx}px, ${my}px) translate(-50%, -50%)`;
    });
    function loop(){
      fx += (mx - fx) * 0.15;
      fy += (my - fy) * 0.15;
      follower.style.transform = `translate(${fx}px, ${fy}px) translate(-50%, -50%)`;
      requestAnimationFrame(loop);
    }
    loop();
    document.querySelectorAll('a, button, .cat-card, .product, .insta-tile').forEach(el => {
      el.addEventListener('mouseenter', () => follower.style.transform += ' scale(1.6)');
      el.addEventListener('mouseleave', () => follower.style.transform = follower.style.transform.replace(' scale(1.6)', ''));
    });
  }

  // ---------- Nav scroll state ----------
  const nav = document.getElementById('nav');
  const onScroll = () => {
    if (window.scrollY > 40) nav?.classList.add('scrolled');
    else nav?.classList.remove('scrolled');
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // ---------- Mobile menu ----------
  const toggle = document.getElementById('navToggle');
  const mobileMenu = document.getElementById('mobileMenu');
  toggle?.addEventListener('click', () => {
    toggle.classList.toggle('active');
    mobileMenu?.classList.toggle('open');
    document.body.style.overflow = mobileMenu?.classList.contains('open') ? 'hidden' : '';
  });
  mobileMenu?.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    toggle.classList.remove('active');
    mobileMenu.classList.remove('open');
    document.body.style.overflow = '';
  }));

  // ---------- Theme toggle ----------
  const themeBtn = document.getElementById('themeBtn');
  const stored = localStorage.getItem('ncc-theme');
  if (stored === 'dark') document.documentElement.setAttribute('data-theme', 'dark');
  themeBtn?.addEventListener('click', () => {
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    if (isDark) {
      document.documentElement.removeAttribute('data-theme');
      localStorage.setItem('ncc-theme', 'light');
    } else {
      document.documentElement.setAttribute('data-theme', 'dark');
      localStorage.setItem('ncc-theme', 'dark');
    }
  });

  // ---------- Smooth anchor scroll ----------
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const href = a.getAttribute('href');
      if (href.length > 1) {
        const target = document.querySelector(href);
        if (target) {
          e.preventDefault();
          if (lenis) lenis.scrollTo(target, { offset: -60, duration: 1.4 });
          else target.scrollIntoView({ behavior: 'smooth' });
        }
      }
    });
  });

  // ---------- Search button (placeholder) ----------
  document.getElementById('searchBtn')?.addEventListener('click', () => {
    alert('Search coming soon — try our categories below.');
  });

  // ---------- Add to cart micro-interaction ----------
  document.querySelectorAll('.add').forEach(btn => {
    btn.addEventListener('click', e => {
      e.preventDefault();
      const original = btn.textContent;
      btn.textContent = '✓';
      btn.style.background = 'var(--c-gold)';
      btn.style.color = '#0d0d0d';
      setTimeout(() => {
        btn.textContent = original;
        btn.style.background = '';
        btn.style.color = '';
      }, 1200);
    });
  });

})();

