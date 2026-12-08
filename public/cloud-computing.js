document.addEventListener('DOMContentLoaded', () => {
  const VALID_TABS = new Set([
    'modules',
    'lab',
    'tools',
    'resources',
    'projects',
  ]);

  const menuToggle = document.getElementById('ccMenuToggle');
  const drawerClose = document.getElementById('ccDrawerClose');
  const drawer = document.getElementById('ccDrawer');
  const backdrop = document.getElementById('ccBackdrop');
  const drawerBrand = document.getElementById('ccDrawerBrand');

  const tabTriggers = document.querySelectorAll('[data-cc-tab]');
  const topTabs = document.querySelectorAll('.portal-nav-tab');
  const drawerTabs = document.querySelectorAll('#ccDrawer [data-cc-tab]');
  const panels = document.querySelectorAll('.tab-panel');

  function openDrawer() {
    backdrop.hidden = false;
    drawer.setAttribute('aria-hidden', 'false');
    menuToggle.setAttribute('aria-expanded', 'true');
    requestAnimationFrame(() => {
      backdrop.classList.add('open');
      drawer.classList.add('open');
    });
  }

  function closeDrawer() {
    backdrop.classList.remove('open');
    drawer.classList.remove('open');
    drawer.setAttribute('aria-hidden', 'true');
    menuToggle.setAttribute('aria-expanded', 'false');
    setTimeout(() => {
      if (!drawer.classList.contains('open')) {
        backdrop.hidden = true;
      }
    }, 200);
  }

  function activateTab(tabId, updateHash = true) {
    if (!VALID_TABS.has(tabId)) {
      tabId = 'modules';
    }

    panels.forEach((panel) => {
      const match = panel.id === `cc-tab-${tabId}`;
      panel.hidden = !match;
      panel.classList.toggle('active', match);
    });

    topTabs.forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.ccTab === tabId);
    });

    drawerTabs.forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.ccTab === tabId);
    });

    if (updateHash) {
      history.replaceState(null, '', `#${tabId}`);
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  tabTriggers.forEach((el) => {
    el.addEventListener('click', (event) => {
      const targetTab = el.dataset.ccTab;
      if (!targetTab) return;
      if (el.tagName === 'A') {
        event.preventDefault();
      }
      activateTab(targetTab);
      closeDrawer();
    });
  });

  if (drawerBrand) {
    drawerBrand.addEventListener('click', () => {
      activateTab('modules');
      closeDrawer();
    });
  }

  menuToggle.addEventListener('click', () => {
    if (drawer.classList.contains('open')) {
      closeDrawer();
    } else {
      openDrawer();
    }
  });

  drawerClose.addEventListener('click', closeDrawer);
  backdrop.addEventListener('click', closeDrawer);

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && drawer.classList.contains('open')) {
      closeDrawer();
    }
  });

  const initialHash = window.location.hash.replace('#', '').trim();
  if (VALID_TABS.has(initialHash)) {
    activateTab(initialHash, false);
  }

  window.addEventListener('hashchange', () => {
    const hashTab = window.location.hash.replace('#', '').trim();
    if (VALID_TABS.has(hashTab)) {
      activateTab(hashTab, false);
    }
  });
});

