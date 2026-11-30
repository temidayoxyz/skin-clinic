function showProductMedia(section, id) {
  if (!id || !section.querySelector('[data-media-panel="' + CSS.escape(id) + '"]')) return;
  for (const panel of section.querySelectorAll('[data-media-panel]')) {
    panel.hidden = panel.dataset.mediaPanel !== id;
    if (panel.hidden) {
      panel.querySelector('video')?.pause();
      const iframe = panel.querySelector('iframe');
      if (iframe) iframe.src = iframe.getAttribute('src');
    }
  }
  for (const button of section.querySelectorAll('[data-media-button]')) {
    button.setAttribute('aria-pressed', String(button.dataset.mediaButton === id));
  }
}

document.addEventListener('click', (event) => {
  const toggle = event.target.closest('.mobile-nav-toggle');
  if (toggle) {
    const nav = document.getElementById(toggle.getAttribute('aria-controls'));
    if (nav) {
      nav.hidden = !nav.hidden;
      toggle.setAttribute('aria-expanded', String(!nav.hidden));
    }
  }

  const mediaButton = event.target.closest('[data-media-button]');
  if (mediaButton) showProductMedia(mediaButton.closest('[data-product-section]'), mediaButton.dataset.mediaButton);
});

document.addEventListener('change', (event) => {
  const picker = event.target.closest('[data-variant-select]');
  if (!picker) return;

  const option = picker.selectedOptions[0];
  const section = picker.closest('[data-product-section]');
  const price = section.querySelector('[data-variant-price]');
  const compare = section.querySelector('[data-variant-compare]');
  const button = section.querySelector('[data-add-to-cart]');

  if (price) price.textContent = option.dataset.price;
  if (compare) {
    compare.textContent = option.dataset.compare;
    compare.hidden = !option.dataset.compare;
  }
  if (button) {
    button.disabled = option.dataset.available !== 'true';
    button.textContent = button.disabled ? button.dataset.soldLabel : button.dataset.addLabel;
  }
  showProductMedia(section, option.dataset.media);

  if (!window.Shopify?.designMode) {
    const url = new URL(window.location.href);
    url.searchParams.set('variant', picker.value);
    window.history.replaceState({}, '', url);
  }
});
