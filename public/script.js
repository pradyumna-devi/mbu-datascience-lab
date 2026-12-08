document.addEventListener('DOMContentLoaded', () => {
  const VALID_TABS = new Set([
    'home',
    'data-science',
    'subjects',
    'hackathons',
    'project',
    'skill-learn',
    'career',
  ]);

  const menuToggle = document.getElementById('menuToggle');
  const menuClose = document.getElementById('menuClose');
  const drawerNav = document.getElementById('drawerNav');
  const drawerBackdrop = document.getElementById('drawerBackdrop');

  const tabTriggers = document.querySelectorAll('[data-tab]');
  const navTabs = document.querySelectorAll('.nav-tab');
  const drawerLinks = document.querySelectorAll('.drawer-link');
  const tabPanels = document.querySelectorAll('.tab-panel');

  function openDrawer() {
    drawerBackdrop.hidden = false;
    drawerNav.setAttribute('aria-hidden', 'false');
    menuToggle.setAttribute('aria-expanded', 'true');
    requestAnimationFrame(() => {
      drawerBackdrop.classList.add('open');
      drawerNav.classList.add('open');
    });
  }

  function closeDrawer() {
    drawerBackdrop.classList.remove('open');
    drawerNav.classList.remove('open');
    drawerNav.setAttribute('aria-hidden', 'true');
    menuToggle.setAttribute('aria-expanded', 'false');
    setTimeout(() => {
      if (!drawerNav.classList.contains('open')) {
        drawerBackdrop.hidden = true;
      }
    }, 200);
  }

  function activateTab(tabId, updateHash = true) {
    if (!VALID_TABS.has(tabId)) {
      tabId = 'home';
    }

    tabPanels.forEach((panel) => {
      const isMatch = panel.id === `tab-${tabId}`;
      panel.hidden = !isMatch;
      panel.classList.toggle('active', isMatch);
    });

    navTabs.forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.tab === tabId);
    });

    drawerLinks.forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.tab === tabId);
    });

    if (updateHash) {
      history.replaceState(null, '', `#${tabId}`);
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  tabTriggers.forEach((el) => {
    el.addEventListener('click', (event) => {
      const targetTab = el.dataset.tab;
      if (!targetTab) return;
      if (el.tagName === 'A') {
        event.preventDefault();
      }
      activateTab(targetTab);
      closeDrawer();
    });
  });

  drawerLinks.forEach((el) => {
    el.addEventListener('click', () => {
      if (!el.dataset.tab) {
        closeDrawer();
      }
    });
  });

  menuToggle.addEventListener('click', () => {
    if (drawerNav.classList.contains('open')) {
      closeDrawer();
    } else {
      openDrawer();
    }
  });

  menuClose.addEventListener('click', closeDrawer);
  drawerBackdrop.addEventListener('click', closeDrawer);

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && drawerNav.classList.contains('open')) {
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
