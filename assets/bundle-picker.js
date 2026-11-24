(function () {
  'use strict';

  var pickers = document.querySelectorAll('[data-bundle-picker]');
  if (!pickers.length) return;

  pickers.forEach(function (picker) {
    var radios = picker.querySelectorAll('input[type="radio"]');
    if (!radios.length) return;

    function handleChange() {
      var checked = picker.querySelector('input[type="radio"]:checked');
      if (!checked) return;

      var card = checked.closest('.rosaea-radio-card');
      if (!card) return;

      picker.setAttribute('data-selected', checked.value);

      var variantId = card.getAttribute('data-variant-id');
      if (variantId) {
        var url = new URL(window.location.href);
        url.searchParams.set('variant', variantId);
        window.history.replaceState({}, '', url.toString());

        var event = new CustomEvent('rosaea:variant-change', {
          bubbles: true,
          detail: { variantId: variantId }
        });
        picker.dispatchEvent(event);
      }

      var productUrl = card.getAttribute('data-product-url');
      if (productUrl && !variantId) {
        window.location.href = productUrl;
      }
    }

    radios.forEach(function (radio) {
      radio.addEventListener('change', handleChange);
    });

    handleChange();
  });
})();
