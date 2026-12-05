/* Rosaea product components: variant picker + AJAX Add to Cart, gallery, sticky ATC. */
(() => {
  const root = window.Shopify?.routes?.root || '/';
  const strings = window.RosaeaStrings || {};

  /* ---------- product-form ---------- */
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
        this.label.textContent = strings.unavailable;
        return;
      }
      this.idInput.value = variant.id;
      this.querySelectorAll('[data-option-index]:checked').forEach((input) => {
        const current = this.querySelector(`[data-option-current="${input.dataset.optionIndex}"]`);
        if (current) current.textContent = input.value;
      });
      this.button.disabled = !variant.available;
      this.label.textContent = variant.available ? strings.addToCart : strings.soldOut;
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
        if (!res.ok) throw new Error(data.description || data.message || strings.error);
        if (!document.querySelector('cart-drawer')) { window.location.href = `${root}cart`; return; }
        document.dispatchEvent(new CustomEvent('cart:updated', { detail: { sections: data.sections, open: true, message: strings.added } }));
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

  /* ---------- media-gallery: arrows + thumbnail strip on a snap-scrolling track ---------- */
  class MediaGallery extends HTMLElement {
    connectedCallback() {
      this.track = this.querySelector('[data-track]');
      this.slides = [...this.querySelectorAll('[data-slide]')];
      this.thumbs = [...this.querySelectorAll('[data-thumb]')];
      this.index = 0;
      this.querySelector('[data-prev]')?.addEventListener('click', () => this.go(this.index - 1));
      this.querySelector('[data-next]')?.addEventListener('click', () => this.go(this.index + 1));
      this.thumbs.forEach((t) => t.addEventListener('click', () => this.go(Number(t.dataset.thumb))));
      let raf;
      this.track.addEventListener('scroll', () => {
        cancelAnimationFrame(raf);
        raf = requestAnimationFrame(() => {
          const i = Math.round(this.track.scrollLeft / this.track.clientWidth);
          if (i !== this.index) this.mark(i);
        });
      });
    }
    go(i) {
      const n = this.slides.length;
      if (!n) return;
      const next = (i + n) % n;
      this.track.scrollTo({ left: next * this.track.clientWidth, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
      this.mark(next);
    }
    mark(i) {
      this.index = i;
      this.thumbs.forEach((t, j) => (j === i ? t.setAttribute('aria-current', 'true') : t.removeAttribute('aria-current')));
    }
    showMedia(mediaId) {
      const i = this.slides.findIndex((s) => s.id.endsWith(`-${mediaId}`));
      if (i > -1) this.go(i);
    }
  }
  if (!customElements.get('media-gallery')) customElements.define('media-gallery', MediaGallery);

  /* ---------- sticky-atc: slides in under the header once the main ATC leaves the viewport ---------- */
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
        this.button.textContent = v.available ? strings.addToCart : strings.soldOut;
      });
    }
  }
  if (!customElements.get('sticky-atc')) customElements.define('sticky-atc', StickyAtc);
})();
