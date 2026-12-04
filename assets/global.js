/* Rosaea global web components: announcement bar, header menus, cart drawer. Vanilla, deferred. */
(() => {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Announcement bar: up to 2 messages, 5s rotation, arrows ---------- */
  class AnnouncementBar extends HTMLElement {
    connectedCallback() {
      this.messages = [...this.querySelectorAll('[data-message]')];
      if (this.messages.length < 2) return;
      this.index = 0;
      this.querySelector('[data-prev]')?.addEventListener('click', () => this.go(-1, true));
      this.querySelector('[data-next]')?.addEventListener('click', () => this.go(1, true));
      this.addEventListener('mouseenter', () => this.stop());
      this.addEventListener('mouseleave', () => this.start());
      this.addEventListener('focusin', () => this.stop());
      this.addEventListener('focusout', () => this.start());
      this.start();
    }
    start() {
      if (reduceMotion || this.timer) return;
      this.timer = setInterval(() => this.go(1), 5000);
    }
    stop() {
      clearInterval(this.timer);
      this.timer = null;
    }
    go(step, manual) {
      if (manual) this.stop();
      this.messages[this.index].hidden = true;
      this.index = (this.index + step + this.messages.length) % this.messages.length;
      this.messages[this.index].hidden = false;
    }
  }
  customElements.define('announcement-bar', AnnouncementBar);

  /* ---------- Header: menu drawer, mega menu, sticky height ---------- */
  const header = document.querySelector('[data-header-group]');
  if (header) {
    const setHeight = () => document.documentElement.style.setProperty('--header-total-height', `${header.offsetHeight}px`);
    setHeight();
    new ResizeObserver(setHeight).observe(header);
  }

  const menuDrawer = document.querySelector('[data-menu-drawer]');
  const menuToggle = document.querySelector('[data-menu-open]');
  if (menuDrawer && menuToggle) {
    menuToggle.addEventListener('click', () => {
      menuDrawer.showModal();
      menuToggle.setAttribute('aria-expanded', 'true');
    });
    menuDrawer.querySelector('[data-menu-close]')?.addEventListener('click', () => menuDrawer.close());
    menuDrawer.addEventListener('close', () => {
      menuToggle.setAttribute('aria-expanded', 'false');
      menuToggle.focus();
    });
    menuDrawer.addEventListener('click', (e) => { if (e.target === menuDrawer) menuDrawer.close(); });
  }

  const megas = [...document.querySelectorAll('[data-mega]')];
  megas.forEach((mega) => {
    mega.addEventListener('toggle', () => {
      if (mega.open) megas.filter((m) => m !== mega).forEach((m) => (m.open = false));
    });
  });
  document.addEventListener('click', (e) => {
    megas.forEach((m) => { if (m.open && !m.contains(e.target)) m.open = false; });
  });
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    megas.forEach((m) => {
      if (m.open) { m.open = false; m.querySelector('summary').focus(); }
    });
  });

  /* ---------- Cart drawer ---------- */
  class CartDrawer extends HTMLElement {
    connectedCallback() {
      this.dialog = this.querySelector('dialog');
      document.querySelectorAll('[data-cart-open]').forEach((el) =>
        el.addEventListener('click', (e) => { e.preventDefault(); this.open(el); })
      );
      this.addEventListener('click', (e) => {
        if (e.target === this.dialog || e.target.closest('[data-cart-close]')) this.dialog.close();
        const qty = e.target.closest('[data-qty-change]');
        if (qty) this.change(qty.dataset.line, Number(qty.dataset.qtyChange));
      });
      this.dialog.addEventListener('close', () => this.opener?.focus());
      document.addEventListener('cart:updated', (e) => this.render(e.detail.sections, e.detail.open, e.detail.message));
    }
    open(opener) {
      this.opener = opener || document.activeElement;
      if (!this.dialog.open) this.dialog.showModal();
    }
    async change(line, quantity) {
      this.setAttribute('aria-busy', 'true');
      try {
        const res = await fetch(`${window.Shopify?.routes?.root || '/'}cart/change.js`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({ line: Number(line), quantity, sections: 'cart-drawer' }),
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.description || data.message);
        this.render(data.sections, true, window.RosaeaStrings?.cartUpdated);
      } catch (err) {
        const status = this.querySelector('[data-cart-status]');
        if (status) status.textContent = err.message;
      } finally {
        this.removeAttribute('aria-busy');
      }
    }
    render(sections, open, message) {
      const html = sections?.['cart-drawer'];
      if (html) {
        const doc = new DOMParser().parseFromString(html, 'text/html');
        const next = doc.querySelector('[data-cart-drawer-inner]');
        const current = this.querySelector('[data-cart-drawer-inner]');
        if (next && current) current.replaceWith(next);
        const count = Number(doc.querySelector('[data-cart-drawer]')?.dataset.count || 0);
        document.querySelectorAll('[data-cart-count]').forEach((el) => {
          el.textContent = count;
          el.hidden = count === 0;
        });
        document.querySelectorAll('[data-cart-open]').forEach((el) => {
          el.setAttribute('aria-label', (window.RosaeaStrings?.cartLabel || '__COUNT__').replace('__COUNT__', count));
        });
      }
      if (message) {
        const status = this.querySelector('[data-cart-status]');
        if (status) status.textContent = message;
      }
      if (open) {
        this.open();
        this.querySelector('[data-cart-close]')?.focus();
      }
    }
  }
  customElements.define('cart-drawer', CartDrawer);

  /* ---------- in-page links that point at a <details> open it (PDP anchor nav) ---------- */
  const openDetailsFromHash = (hash) => {
    if (!hash || hash.length < 2) return;
    const target = document.getElementById(decodeURIComponent(hash.slice(1)));
    if (target instanceof HTMLDetailsElement) target.open = true;
  };
  document.addEventListener('click', (event) => {
    const link = event.target.closest('a[href^="#"]');
    if (link) openDetailsFromHash(link.getAttribute('href'));
  });
  openDetailsFromHash(window.location.hash);

  /* ---------- content-tabs: thumbnail tabs (What's included). Arrow keys move between tabs. ---------- */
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
  customElements.define('content-tabs', ContentTabs);

  /* ---------- copy-code: copies a discount code and confirms in place ---------- */
  class CopyCode extends HTMLElement {
    connectedCallback() {
      this.querySelector('[data-copy]')?.addEventListener('click', () => this.copy());
    }
    async copy() {
      const code = this.dataset.code;
      try {
        await navigator.clipboard.writeText(code);
      } catch (e) {
        const range = document.createRange();
        range.selectNodeContents(this.querySelector('.offer-card__code-value'));
        const sel = window.getSelection(); sel.removeAllRanges(); sel.addRange(range);
        document.execCommand('copy');
      }
      const label = this.querySelector('[data-copy-label]');
      const status = this.querySelector('[data-copy-status]');
      const strings = window.RosaeaStrings || {};
      if (label) label.textContent = strings.copied || 'Copied';
      if (status) status.textContent = (strings.codeCopied || 'Code __CODE__ copied').replace('__CODE__', code);
      this.classList.add('is-copied');
      clearTimeout(this.timer);
      this.timer = setTimeout(() => {
        if (label) label.textContent = strings.copy || 'Copy';
        this.classList.remove('is-copied');
      }, 2000);
    }
  }
  customElements.define('copy-code', CopyCode);
})();
