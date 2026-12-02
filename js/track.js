// Click tracking for Google Analytics (G-JT1C0092MH).
// Sends one "link_click" event for every link or button clicked, with what was clicked.
(function () {
  function send(name, params) {
    if (typeof window.gtag === 'function') window.gtag('event', name, params);
  }

  function kind(href) {
    if (!href) return 'button';
    if (href.indexOf('mailto:') === 0) return 'email';
    if (href.indexOf('tel:') === 0) return 'phone';
    if (/linkedin\.com/.test(href)) return 'linkedin';
    if (/instagram\.com/.test(href)) return 'instagram';
    if (/\.pdf($|\?)/i.test(href)) return 'pdf';
    if (/projects\//.test(href)) return 'project';
    if (href.charAt(0) === '#') return 'section';
    return 'link';
  }

  document.addEventListener('click', function (e) {
    var el = e.target.closest && e.target.closest('a, button');
    if (!el) return;
    var href = el.getAttribute('href') || '';
    var text = (el.getAttribute('aria-label') || el.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 80);
    send('link_click', {
      link_type: kind(href),
      link_text: text,
      link_url: href,
      page: location.pathname
    });
  }, true);
})();
