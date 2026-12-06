/* =========================================
   SHARED COLLAPSIBLE SIDEBAR COMPONENT
   One file controls the menu across EVERY page!
   To add a new room later, just add 1 line to NAV_ITEMS below.
   ========================================= */
(function initSidebar() {
  // Detect whether this page lives inside the /games/ subfolder
  const inSubfolder = window.location.pathname.replace(/\\/g, '/').includes('/games/');
  const prefix = inSubfolder ? '../' : '';

  const NAV_ITEMS = [
    { id: 'home',       icon: '🏠', label: 'Home',            href: `${prefix}index.html` },
    { id: 'arcade',     icon: '🕹️', label: 'The Arcade',      href: `${prefix}arcade.html` },
    { id: 'ambient',    icon: '☁️', label: 'Ambient Lounge',  href: `${prefix}ambient.html` },
    { id: 'dancefloor', icon: '🪩', label: 'Dance Floor',     href: `${prefix}dancefloor.html` },
    { id: 'bookshelf',  icon: '📚', label: 'My Bookshelf',    href: `${prefix}bookshelf.html` }
  ];

  const currentPage = document.body.dataset.page || '';

  // Floating menu toggle button (top-left)
  const toggleBtn = document.createElement('button');
  toggleBtn.className = 'sidebar-toggle';
  toggleBtn.id = 'sidebar-toggle';
  toggleBtn.setAttribute('aria-label', 'Open navigation menu');
  toggleBtn.setAttribute('aria-expanded', 'false');
  toggleBtn.innerHTML = '<span class="toggle-bars">☰</span><span class="toggle-text">Menu</span>';

  // Dim backdrop behind open sidebar
  const backdrop = document.createElement('div');
  backdrop.className = 'sidebar-backdrop';
  backdrop.id = 'sidebar-backdrop';

  // Collapsible Sidebar Drawer
  const sidebar = document.createElement('aside');
  sidebar.className = 'site-sidebar';
  sidebar.id = 'site-sidebar';
  sidebar.setAttribute('aria-label', 'Site navigation');

  const linksHTML = NAV_ITEMS.map((item) => {
    const isActive = item.id === currentPage ? 'active' : '';
    return `
      <a class="sidebar-link ${isActive}" href="${item.href}">
        <span class="sidebar-icon">${item.icon}</span>
        <span>${item.label}</span>
      </a>
    `;
  }).join('');

  sidebar.innerHTML = `
    <div class="sidebar-header">
      <a class="logo" href="${prefix}index.html">✦ playground</a>
      <button class="sidebar-close" id="sidebar-close" aria-label="Close navigation menu">✕</button>
    </div>
    <p class="sidebar-caption">Jump to any room</p>
    <nav class="sidebar-nav">
      ${linksHTML}
    </nav>
    <div class="sidebar-footer">
      <span>🌈 Built from scratch</span>
    </div>
  `;

  document.body.appendChild(toggleBtn);
  document.body.appendChild(backdrop);
  document.body.appendChild(sidebar);

  const closeBtn = sidebar.querySelector('#sidebar-close');

  function openSidebar() {
    sidebar.classList.add('open');
    backdrop.classList.add('show');
    toggleBtn.setAttribute('aria-expanded', 'true');
  }

  function closeSidebar() {
    sidebar.classList.remove('open');
    backdrop.classList.remove('show');
    toggleBtn.setAttribute('aria-expanded', 'false');
  }

  toggleBtn.addEventListener('click', () => {
    if (sidebar.classList.contains('open')) {
      closeSidebar();
    } else {
      openSidebar();
    }
  });

  closeBtn.addEventListener('click', closeSidebar);
  backdrop.addEventListener('click', closeSidebar);

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && sidebar.classList.contains('open')) {
      closeSidebar();
    }
  });
})();
