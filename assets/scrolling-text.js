/* <scrolling-text>: pause/play button for the scrolling text band (WCAG 2.2.2). */
(() => {
  class ScrollingText extends HTMLElement {
    connectedCallback() {
      this.button = this.querySelector('[data-toggle]');
      if (!this.button) return;
      this.onClick = () => this.toggle();
      this.button.addEventListener('click', this.onClick);
    }
    disconnectedCallback() {
      this.button?.removeEventListener('click', this.onClick);
    }
    toggle() {
      const paused = this.toggleAttribute('paused');
      this.button.setAttribute('aria-pressed', String(paused));
      this.button.setAttribute('aria-label', paused ? this.dataset.playLabel : this.dataset.pauseLabel);
    }
  }
  if (!customElements.get('scrolling-text')) customElements.define('scrolling-text', ScrollingText);
})();
