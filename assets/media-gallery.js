/* <media-gallery>: arrows and a thumbnail strip on a snap-scrolling track. */
(() => {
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
})();
