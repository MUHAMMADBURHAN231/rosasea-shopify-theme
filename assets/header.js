/* <header-controls>: header height variable, menu drawer and mega menus. Re-binds when the header section reloads in the editor. */
(() => {
  class HeaderControls extends HTMLElement {
    connectedCallback() {
      this.abort = new AbortController();
      const signal = this.abort.signal;
      const scope = this.closest('.shopify-section') || document;

      const group = document.querySelector('[data-header-group]');
      if (group) {
        const setHeight = () => document.documentElement.style.setProperty('--header-total-height', `${group.offsetHeight}px`);
        setHeight();
        this.resize = new ResizeObserver(setHeight);
        this.resize.observe(group);
      }

      const menuDrawer = scope.querySelector('[data-menu-drawer]');
      const menuToggle = scope.querySelector('[data-menu-open]');
      if (menuDrawer && menuToggle) {
        menuToggle.addEventListener('click', () => {
          menuDrawer.showModal();
          menuToggle.setAttribute('aria-expanded', 'true');
        }, { signal });
        menuDrawer.querySelector('[data-menu-close]')?.addEventListener('click', () => menuDrawer.close(), { signal });
        menuDrawer.addEventListener('close', () => {
          menuToggle.setAttribute('aria-expanded', 'false');
          menuToggle.focus();
        }, { signal });
        menuDrawer.addEventListener('click', (e) => { if (e.target === menuDrawer) menuDrawer.close(); }, { signal });
      }

      const megas = [...scope.querySelectorAll('[data-mega]')];
      megas.forEach((mega) => {
        mega.addEventListener('toggle', () => {
          if (mega.open) megas.filter((m) => m !== mega).forEach((m) => (m.open = false));
        }, { signal });
      });
      document.addEventListener('click', (e) => {
        megas.forEach((m) => { if (m.open && !m.contains(e.target)) m.open = false; });
      }, { signal });
      document.addEventListener('keydown', (e) => {
        if (e.key !== 'Escape') return;
        megas.forEach((m) => {
          if (m.open) { m.open = false; m.querySelector('summary').focus(); }
        });
      }, { signal });
    }

    disconnectedCallback() {
      this.abort?.abort();
      this.resize?.disconnect();
    }
  }
  if (!customElements.get('header-controls')) customElements.define('header-controls', HeaderControls);
})();
