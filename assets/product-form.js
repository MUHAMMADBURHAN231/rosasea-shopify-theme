/* <product-form>: variant pills, price swap, URL update and AJAX add to cart (opens the cart drawer). */
(() => {
  const root = window.Shopify?.routes?.root || '/';

  class ProductForm extends HTMLElement {
    connectedCallback() {
      this.form = this.querySelector('form');
      this.idInput = this.querySelector('[data-variant-id]');
      this.button = this.querySelector('[data-atc]');
      this.label = this.querySelector('[data-atc-label]');
      this.error = this.querySelector('[data-form-error]');
      this.variants = JSON.parse(this.querySelector('[data-variants]')?.textContent || '[]');
      this.addEventListener('change', (e) => { if (e.target.matches('[data-option-index]')) this.onOptionChange(); });
      this.form.addEventListener('submit', (e) => this.onSubmit(e));
    }
    get variant() {
      return this.variants.find((v) => String(v.id) === this.idInput.value);
    }
    onOptionChange() {
      const selected = [...this.querySelectorAll('[data-option-index]:checked')]
        .sort((a, b) => a.dataset.optionIndex - b.dataset.optionIndex)
        .map((i) => i.value);
      const match = this.variants.find((v) => v.options.every((o, i) => o === selected[i]));
      this.setVariant(match);
    }
    setVariant(variant) {
      if (!variant) {
        this.button.disabled = true;
        this.label.textContent = this.dataset.unavailable;
        return;
      }
      this.idInput.value = variant.id;
      this.querySelectorAll('[data-option-index]:checked').forEach((input) => {
        const current = this.querySelector(`[data-option-current="${input.dataset.optionIndex}"]`);
        if (current) current.textContent = input.value;
      });
      this.button.disabled = !variant.available;
      this.label.textContent = variant.available ? this.dataset.addToCart : this.dataset.soldOut;
      const tpl = this.querySelector(`[data-price-for="${variant.id}"]`);
      const scope = this.closest('[data-product-root]') || document;
      if (tpl) scope.querySelectorAll('[data-price-block]').forEach((el) => el.replaceWith(tpl.content.cloneNode(true)));
      if (this.dataset.url && this.closest('[data-main-product]')) {
        const url = new URL(window.location.href);
        url.searchParams.set('variant', variant.id);
        window.history.replaceState({}, '', url);
      }
      if (variant.featured_media_id) scope.querySelector('media-gallery')?.showMedia(variant.featured_media_id);
      document.dispatchEvent(new CustomEvent('variant:change', { detail: { variant, source: this } }));
    }
    async onSubmit(e) {
      e.preventDefault();
      if (this.button.disabled) return;
      this.error.hidden = true;
      this.button.setAttribute('aria-busy', 'true');
      this.button.disabled = true;
      try {
        const res = await fetch(`${root}cart/add.js`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({ items: [{ id: Number(this.idInput.value), quantity: 1 }], sections: 'cart-drawer' }),
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.description || data.message || this.dataset.error);
        if (!document.querySelector('cart-drawer')) { window.location.href = `${root}cart`; return; }
        document.dispatchEvent(new CustomEvent('cart:updated', { detail: { sections: data.sections, open: true, message: this.dataset.added } }));
      } catch (err) {
        this.error.textContent = err.message;
        this.error.hidden = false;
      } finally {
        this.button.removeAttribute('aria-busy');
        const v = this.variant;
        this.button.disabled = v ? !v.available : false;
      }
    }
  }
  if (!customElements.get('product-form')) customElements.define('product-form', ProductForm);
})();
