/* =========================================================
   NEW COLORS COLLECTION — Owner Portal logic
   Passcode: 1984 · luxury motion
   ========================================================= */
(() => {
  'use strict';

  const PASSCODE = '1984';
  const SESSION_KEY = 'ncc-portal';

  const loginScreen = document.getElementById('loginScreen');
  const portal = document.getElementById('portal');
  const codeBoxes = Array.from(document.querySelectorAll('.code-box'));
  const codeError = document.getElementById('codeError');
  const codeForm = document.getElementById('codeForm');
  const logoutBtn = document.getElementById('logoutBtn');
  const todayEl = document.getElementById('today');
  const tabTitle = document.getElementById('tabTitle');
  const clockEl = document.getElementById('clock');

  // ---------- Today + live clock ----------
  const fmtDate = d => d.toLocaleDateString('en-IN', { weekday:'long', day:'numeric', month:'long', year:'numeric' });
  if (todayEl) todayEl.textContent = fmtDate(new Date()).toUpperCase();
  if (clockEl) {
    const tick = () => {
      const d = new Date();
      clockEl.textContent = d.toLocaleTimeString('en-IN', { hour:'2-digit', minute:'2-digit', second:'2-digit', hour12:false });
    };
    tick(); setInterval(tick, 1000);
  }

  // ---------- Magnetic effect on buttons ----------
  const magneticEls = document.querySelectorAll('.code-form button, .btn-ghost-sm, .side-logout');
  magneticEls.forEach(el => {
    el.addEventListener('mousemove', e => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left - r.width / 2) * 0.2;
      const y = (e.clientY - r.top - r.height / 2) * 0.3;
      el.style.transform = `translate(${x}px, ${y}px)`;
    });
    el.addEventListener('mouseleave', () => { el.style.transform = ''; });
  });

  // ---------- Subtle parallax on login card ----------
  const loginCard = document.querySelector('.login-card');
  if (loginCard && window.matchMedia('(min-width: 901px)').matches) {
    loginScreen.addEventListener('mousemove', e => {
      const r = loginScreen.getBoundingClientRect();
      const x = (e.clientX - r.left - r.width / 2) / r.width;
      const y = (e.clientY - r.top - r.height / 2) / r.height;
      loginCard.style.transform = `perspective(1200px) rotateY(${x * 4}deg) rotateX(${-y * 4}deg)`;
    });
    loginScreen.addEventListener('mouseleave', () => {
      loginCard.style.transform = '';
    });
  }

  // ---------- Code input handling ----------
  codeBoxes.forEach((box, idx) => {
    box.addEventListener('input', e => {
      const v = e.target.value.replace(/\D/g, '');
      e.target.value = v.slice(-1);
      if (v && idx < codeBoxes.length - 1) codeBoxes[idx + 1].focus();
      if (v) box.classList.add('filled'); else box.classList.remove('filled');
      hideError();
    });
    box.addEventListener('keydown', e => {
      if (e.key === 'Backspace' && !e.target.value && idx > 0) {
        codeBoxes[idx - 1].focus();
        codeBoxes[idx - 1].value = '';
        codeBoxes[idx - 1].classList.remove('filled');
      }
      if (e.key === 'ArrowLeft' && idx > 0) codeBoxes[idx - 1].focus();
      if (e.key === 'ArrowRight' && idx < codeBoxes.length - 1) codeBoxes[idx + 1].focus();
    });
    box.addEventListener('paste', e => {
      e.preventDefault();
      const data = (e.clipboardData.getData('text') || '').replace(/\D/g, '').slice(0, 4);
      data.split('').forEach((ch, i) => {
        if (codeBoxes[i]) {
          codeBoxes[i].value = ch;
          codeBoxes[i].classList.add('filled');
        }
      });
      const next = Math.min(data.length, codeBoxes.length - 1);
      codeBoxes[next].focus();
      hideError();
    });
    // Subtle press feedback
    box.addEventListener('mousedown', () => box.style.transform = 'scale(0.95)');
    box.addEventListener('mouseup', () => box.style.transform = '');
    box.addEventListener('blur', () => box.style.transform = '');
  });

  function getCode() { return codeBoxes.map(b => b.value).join(''); }
  function showError() {
    codeError.hidden = false;
    codeError.classList.add('show');
    codeBoxes.forEach(b => { b.classList.add('shake'); b.classList.remove('filled'); b.style.transform = ''; });
    setTimeout(() => codeBoxes.forEach(b => b.classList.remove('shake')), 500);
    // Haptic-style vibration
    if (navigator.vibrate) navigator.vibrate(80);
  }
  function hideError() {
    codeError.hidden = true;
    codeError.classList.remove('show');
  }
  function clearBoxes() {
    codeBoxes.forEach(b => { b.value = ''; b.classList.remove('filled'); });
    codeBoxes[0]?.focus();
  }

  function tryUnlock() {
    const code = getCode();
    if (code.length < 4) return;
    if (code === PASSCODE) {
      sessionStorage.setItem(SESSION_KEY, 'unlocked');
      // Cinematic curtain transition
      loginScreen.style.transition = 'opacity .6s var(--ease-out)';
      loginScreen.style.opacity = '0';
      setTimeout(() => {
        loginScreen.classList.add('hidden');
        loginScreen.style.opacity = '';
        loginScreen.style.transition = '';
        showPortal();
      }, 600);
    } else {
      showError();
      setTimeout(clearBoxes, 700);
    }
  }

  codeForm?.addEventListener('submit', e => { e.preventDefault(); tryUnlock(); });
  codeBoxes.forEach(b => b.addEventListener('input', () => {
    if (getCode().length === 4) setTimeout(tryUnlock, 200);
  }));

  // ---------- Lock screen key combo (Ctrl+Shift+L) ----------
  document.addEventListener('keydown', e => {
    if (e.ctrlKey && e.shiftKey && e.key === 'L') {
      e.preventDefault();
      lock();
    }
  });

  // ---------- Logout / Lock ----------
  function lock() {
    sessionStorage.removeItem(SESSION_KEY);
    portal.classList.add('curtain-out');
    setTimeout(() => {
      portal.classList.remove('curtain-out');
      portal.hidden = true;
      loginScreen.classList.remove('hidden');
      clearBoxes();
      hideError();
      setTimeout(() => codeBoxes[0]?.focus(), 400);
    }, 1000);
  }
  logoutBtn?.addEventListener('click', lock);

  function showPortal() {
    portal.hidden = false;
    portal.classList.add('curtain-in');
    setTimeout(() => portal.classList.remove('curtain-in'), 1000);

    // Smooth counter animation with easing
    document.querySelectorAll('[data-count]').forEach(el => {
      const target = parseFloat(el.dataset.count);
      const isFloat = target % 1 !== 0;
      const dur = 1800;
      const start = performance.now();
      const ease = t => 1 - Math.pow(1 - t, 4);
      function step(now) {
        const t = Math.min(1, (now - start) / dur);
        const v = target * ease(t);
        el.textContent = isFloat ? v.toFixed(1) : Math.floor(v).toLocaleString('en-IN');
        if (t < 1) requestAnimationFrame(step);
        else el.textContent = isFloat ? target.toFixed(1) : target.toLocaleString('en-IN');
      }
      requestAnimationFrame(step);
    });
  }

  // ---------- Tab switching with crossfade ----------
  const sideLinks = document.querySelectorAll('.side-link');
  const tabPanels = document.querySelectorAll('[data-tab-panel]');
  const titles = {
    dashboard: 'Dashboard',
    orders: 'Orders',
    inventory: 'Inventory',
    dealers: 'Dealer Applications',
    whatsapp: 'WhatsApp Inquiries',
    settings: 'Settings'
  };
  function switchTab(name) {
    if (!name) return;
    sideLinks.forEach(l => l.classList.toggle('active', l.dataset.tab === name));
    tabPanels.forEach(p => { p.hidden = p.dataset.tabPanel !== name; });
    if (tabTitle && titles[name]) {
      // Re-trigger tabIn animation
      tabTitle.style.animation = 'none';
      tabTitle.offsetHeight; // reflow
      tabTitle.style.animation = 'fadeUp .6s var(--ease-out)';
      tabTitle.textContent = titles[name];
    }
    // Re-trigger fade on active panel
    const active = document.querySelector(`[data-tab-panel="${name}"]`);
    if (active) {
      active.style.animation = 'none';
      active.offsetHeight;
      active.style.animation = 'tabIn .6s var(--ease-out)';
    }
  }
  sideLinks.forEach(link => {
    link.addEventListener('click', () => switchTab(link.dataset.tab));
  });

  // Focus first box on load
  setTimeout(() => codeBoxes[0]?.focus(), 200);

  // ---------- Stat card 3D tilt (desktop) ----------
  if (window.matchMedia('(min-width: 901px)').matches) {
    document.querySelectorAll('.stat').forEach(card => {
      card.addEventListener('mousemove', e => {
        const r = card.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        card.style.transform = `perspective(800px) rotateY(${x * 6}deg) rotateX(${-y * 6}deg) translateY(-6px)`;
      });
      card.addEventListener('mouseleave', () => { card.style.transform = ''; });
    });
  }

})();

