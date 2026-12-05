/* <announcement-bar>: rotates messages every 5s, arrows, pauses on hover/focus and with reduced motion. */
(() => {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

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
      if (reduceMotion.matches || this.timer) return;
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
  if (!customElements.get('announcement-bar')) customElements.define('announcement-bar', AnnouncementBar);
})();
