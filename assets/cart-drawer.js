/* <cart-drawer>: AJAX cart drawer. Re-renders through the Section Rendering API; listens for cart:updated. */
(() => {
  class CartDrawer extends HTMLElement {
    connectedCallback() {
      this.dialog = this.querySelector('dialog');
      this.abort = new AbortController();
      // Delegated, so header cart links keep working after the header reloads in the editor.
      document.addEventListener('click', (e) => {
        const opener = e.target.closest('[data-cart-open]');
        if (!opener) return;
        e.preventDefault();
        this.open(opener);
      }, { signal: this.abort.signal });
      this.addEventListener('click', (e) => {
        if (e.target === this.dialog || e.target.closest('[data-cart-close]')) this.dialog.close();
        const qty = e.target.closest('[data-qty-change]');
        if (qty) this.change(qty.dataset.line, Number(qty.dataset.qtyChange));
      });
      this.dialog.addEventListener('close', () => this.opener?.focus());
      document.addEventListener('cart:updated', (e) => this.render(e.detail.sections, e.detail.open, e.detail.message), { signal: this.abort.signal });
    }
    disconnectedCallback() {
      this.abort?.abort();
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
        this.render(data.sections, true, this.dataset.updated);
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
          el.setAttribute('aria-label', (this.dataset.cartLabel || '__COUNT__').replace('__COUNT__', count));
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
  if (!customElements.get('cart-drawer')) customElements.define('cart-drawer', CartDrawer);
})();
