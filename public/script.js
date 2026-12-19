document.addEventListener('DOMContentLoaded', () => {
  const VALID_TABS = new Set([
    'home',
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

  // Student Profile, Resume & Hackathon Certificate Modals
  const profileModal = document.getElementById('profileModal');
  const resumeModal = document.getElementById('resumeModal');
  const certificateModal = document.getElementById('certificateModal');

  function openProfileModal() {
    closeDrawer();
    resumeModal.hidden = true;
    if (certificateModal) certificateModal.hidden = true;
    profileModal.hidden = false;
  }

  function closeProfileModal() {
    profileModal.hidden = true;
  }

  function openResumeModal() {
    closeDrawer();
    profileModal.hidden = true;
    if (certificateModal) certificateModal.hidden = true;
    resumeModal.hidden = false;
  }

  function closeResumeModal() {
    resumeModal.hidden = true;
  }

  function openCertificateModal() {
    closeDrawer();
    profileModal.hidden = true;
    resumeModal.hidden = true;
    if (certificateModal) certificateModal.hidden = false;
  }

  function closeCertificateModal() {
    if (certificateModal) certificateModal.hidden = true;
  }

  ['headerProfileBtn', 'drawerProfileBtn', 'heroProfileBtn', 'homeOpenProfileModalBtn'].forEach((id) => {
    document.getElementById(id)?.addEventListener('click', openProfileModal);
  });

  ['homeViewResumeBtn', 'openResumeFromProfileBtn'].forEach((id) => {
    document.getElementById(id)?.addEventListener('click', openResumeModal);
  });

  document.getElementById('openHackathonCertBtn')?.addEventListener('click', openCertificateModal);
  document.getElementById('closeProfileModalBtn')?.addEventListener('click', closeProfileModal);
  document.getElementById('closeResumeModalBtn')?.addEventListener('click', closeResumeModal);
  document.getElementById('closeCertModalBtn')?.addEventListener('click', closeCertificateModal);

  document.getElementById('printResumeBtn')?.addEventListener('click', () => {
    window.print();
  });

  profileModal?.addEventListener('click', (e) => {
    if (e.target === profileModal) closeProfileModal();
  });

  resumeModal?.addEventListener('click', (e) => {
    if (e.target === resumeModal) closeResumeModal();
  });

  certificateModal?.addEventListener('click', (e) => {
    if (e.target === certificateModal) closeCertificateModal();
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      if (drawerNav.classList.contains('open')) closeDrawer();
      if (!profileModal.hidden) closeProfileModal();
      if (!resumeModal.hidden) closeResumeModal();
      if (certificateModal && !certificateModal.hidden) closeCertificateModal();
    }
  });
});
