/* In-page links (and the page hash) that point at a <details> element open it. Used by accordions with anchor ids. */
(() => {
  if (window.RosaeaDetailsLink) return;
  window.RosaeaDetailsLink = true;
  const openDetailsFromHash = (hash) => {
    if (!hash || hash.length < 2) return;
    const target = document.getElementById(decodeURIComponent(hash.slice(1)));
    if (target instanceof HTMLDetailsElement) target.open = true;
  };
  document.addEventListener('click', (event) => {
    const link = event.target.closest('a[href^="#"]');
    if (link) openDetailsFromHash(link.getAttribute('href'));
  });
  openDetailsFromHash(window.location.hash);
  window.addEventListener('hashchange', () => openDetailsFromHash(window.location.hash));
})();
