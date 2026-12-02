/**
 * HabitForge AI — Shared App Logic
 */

(function () {
  function initTheme() {
    const settings = Store.getSettings();
    const theme = settings.theme || 'dark';
    document.documentElement.setAttribute('data-theme', theme);

    const btn = document.getElementById('themeToggle');
    if (btn) {
      btn.addEventListener('click', () => {
        const current = document.documentElement.getAttribute('data-theme') || 'dark';
        const next = current === 'dark' ? 'light' : 'dark';
        document.documentElement.setAttribute('data-theme', next);
        Store.updateSettings({ theme: next });
      });
    }
  }

  function initSidebar() {
    const toggle = document.getElementById('sidebarToggle');
    const sidebar = document.getElementById('sidebar');
    if (toggle && sidebar) {
      toggle.addEventListener('click', () => sidebar.classList.toggle('open'));
    }
    document.querySelectorAll('.nav-item').forEach(link => {
      link.addEventListener('click', () => {
        if (window.innerWidth <= 768 && sidebar) sidebar.classList.remove('open');
      });
    });
  }

  function initCheckInModal() {
    const modal = document.getElementById('checkInModal');
    if (!modal) return;

    const openBtn = document.getElementById('checkInBtn');
    const closeBtn = document.getElementById('closeCheckIn');
    const cancelBtn = document.getElementById('cancelCheckIn');
    const saveBtn = document.getElementById('saveCheckIn');
    const energy = document.getElementById('energyLevel');
    const energyVal = document.getElementById('energyValue');

    let selectedMood = 5;

    document.querySelectorAll('.mood-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.mood-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        selectedMood = parseInt(btn.dataset.mood, 10);
      });
    });

    if (energy) {
      energy.addEventListener('input', () => {
        if (energyVal) energyVal.textContent = energy.value;
      });
    }

    function open() { modal.classList.add('open'); }
    function close() {
      modal.classList.remove('open');
      document.getElementById('checkInNote').value = '';
    }

    if (openBtn) openBtn.addEventListener('click', open);
    if (closeBtn) closeBtn.addEventListener('click', close);
    if (cancelBtn) cancelBtn.addEventListener('click', close);
    modal.addEventListener('click', e => { if (e.target === modal) close(); });

    if (saveBtn) {
      saveBtn.addEventListener('click', () => {
        Store.addCheckIn({
          mood: selectedMood,
          energy: parseInt(energy?.value || 5, 10),
          note: document.getElementById('checkInNote')?.value || ''
        });
        Utils.showToast('Check-in saved!');
        close();
        if (typeof refreshDashboard === 'function') refreshDashboard();
      });
    }
  }

  function highlightNav() {
    const path = window.location.pathname;
    document.querySelectorAll('.nav-item').forEach(item => {
      item.classList.remove('active');
      const href = item.getAttribute('href') || '';
      if ((path.endsWith('/') || path.endsWith('index.html')) && href.includes('index.html')) {
        item.classList.add('active');
      } else if (href && path.includes(href.replace('../', '').replace('./', ''))) {
        item.classList.add('active');
      }
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    initSidebar();
    initCheckInModal();
    highlightNav();
  });
})();
