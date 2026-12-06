/* <review-slider>: horizontal review cards. Native scroll and swipe; arrow buttons scroll one card. */
(() => {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  class ReviewSlider extends HTMLElement {
    connectedCallback() {
      this.track = this.querySelector('[data-track]');
      this.nav = this.querySelector('[data-nav]');
      if (!this.track || !this.nav) return;
      this.prev = this.nav.querySelector('[data-prev]');
      this.next = this.nav.querySelector('[data-next]');
      this.abort = new AbortController();
      const { signal } = this.abort;
      this.prev.addEventListener('click', () => this.step(-1), { signal });
      this.next.addEventListener('click', () => this.step(1), { signal });
      this.track.addEventListener('scroll', () => this.update(), { passive: true, signal });
      window.addEventListener('resize', () => this.update(), { passive: true, signal });
      this.update();
    }
    disconnectedCallback() {
      this.abort?.abort();
    }
    step(dir) {
      const slide = this.track.querySelector('.review-slider__slide');
      const gap = parseFloat(getComputedStyle(this.track).columnGap) || 0;
      const by = slide ? slide.getBoundingClientRect().width + gap : this.track.clientWidth;
      const rtl = getComputedStyle(this).direction === 'rtl' ? -1 : 1;
      this.track.scrollBy({ left: dir * by * rtl, behavior: reduceMotion.matches ? 'auto' : 'smooth' });
    }
    update() {
      const max = this.track.scrollWidth - this.track.clientWidth;
      const pos = Math.abs(this.track.scrollLeft);
      this.nav.hidden = max <= 1;
      this.prev.disabled = pos <= 1;
      this.next.disabled = pos >= max - 1;
    }
  }
  if (!customElements.get('review-slider')) customElements.define('review-slider', ReviewSlider);
})();
