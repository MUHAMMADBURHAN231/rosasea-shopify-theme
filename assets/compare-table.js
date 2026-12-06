/* Comparison rows: the chevron button opens a detail row with the explanation and sources. */
(() => {
  class CompareTable extends HTMLElement {
    connectedCallback() {
      this.addEventListener('click', (event) => {
        const button = event.target.closest('.compare__toggle[aria-controls]');
        if (!button || !this.contains(button)) return;
        const open = button.getAttribute('aria-expanded') !== 'true';
        button.setAttribute('aria-expanded', String(open));
        button.closest('tr').classList.toggle('is-open', open);
        const detail = document.getElementById(button.getAttribute('aria-controls'));
        if (detail) detail.hidden = !open;
      });
    }
  }
  if (!customElements.get('compare-table')) customElements.define('compare-table', CompareTable);
})();
