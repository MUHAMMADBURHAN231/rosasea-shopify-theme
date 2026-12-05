/* <sticky-atc>: slides in once the main Add to cart leaves the viewport and submits the main product form. */
(() => {
  class StickyAtc extends HTMLElement {
    connectedCallback() {
      const root = this.dataset.target ? document.getElementById(this.dataset.target) : document.querySelector('[data-main-product]');
      const target = root?.querySelector('[data-atc]');
      this.mainForm = root?.querySelector('product-form');
      this.button = this.querySelector('[data-sticky-atc]');
      if (!target || !this.mainForm) return;
      new IntersectionObserver(([entry]) => {
        const passed = !entry.isIntersecting && entry.boundingClientRect.top < 0;
        this.classList.toggle('is-visible', passed);
        this.inert = !passed;
      }).observe(target);
      this.inert = true;
      this.button.addEventListener('click', () => this.mainForm.form.requestSubmit());
      document.addEventListener('variant:change', (e) => {
        if (e.detail.source !== this.mainForm) return;
        const v = e.detail.variant;
        const name = this.querySelector('[data-sticky-variant]');
        if (name) name.textContent = v.title;
        const tpl = this.mainForm.querySelector(`[data-price-for="${v.id}"]`);
        const price = this.querySelector('[data-sticky-price]');
        if (tpl && price) price.replaceChildren(tpl.content.cloneNode(true));
        this.button.disabled = !v.available;
        this.button.textContent = v.available ? this.dataset.addToCart : this.dataset.soldOut;
      });
    }
  }
  if (!customElements.get('sticky-atc')) customElements.define('sticky-atc', StickyAtc);
})();
