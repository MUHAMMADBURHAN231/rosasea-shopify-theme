/* <content-tabs>: thumbnail tabs (What's included). Arrow keys, Home and End move between tabs. */
(() => {
  class ContentTabs extends HTMLElement {
    connectedCallback() {
      this.tabs = [...this.querySelectorAll('[role="tab"]')];
      this.panels = [...this.querySelectorAll('[role="tabpanel"]')];
      this.tabs.forEach((tab, i) => {
        tab.addEventListener('click', () => this.select(i));
        tab.addEventListener('keydown', (e) => {
          const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
          if (e.key === 'Home' || e.key === 'End' || step) {
            e.preventDefault();
            const next = e.key === 'Home' ? 0 : e.key === 'End' ? this.tabs.length - 1 : (i + step + this.tabs.length) % this.tabs.length;
            this.select(next, true);
          }
        });
      });
    }
    select(index, focus = false) {
      this.tabs.forEach((tab, i) => {
        const active = i === index;
        tab.setAttribute('aria-selected', String(active));
        tab.tabIndex = active ? 0 : -1;
        if (this.panels[i]) this.panels[i].hidden = !active;
      });
      if (focus) this.tabs[index].focus();
    }
  }
  if (!customElements.get('content-tabs')) customElements.define('content-tabs', ContentTabs);
})();
