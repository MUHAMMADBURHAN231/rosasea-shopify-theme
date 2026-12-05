/* <copy-code>: copies a discount code and confirms in place. Labels come from data attributes (locales). */
(() => {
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
      if (label) label.textContent = this.dataset.copied;
      if (status) status.textContent = (this.dataset.codeCopied || '').replace('__CODE__', code);
      this.classList.add('is-copied');
      clearTimeout(this.timer);
      this.timer = setTimeout(() => {
        if (label) label.textContent = this.dataset.copy;
        this.classList.remove('is-copied');
      }, 2000);
    }
  }
  if (!customElements.get('copy-code')) customElements.define('copy-code', CopyCode);
})();
