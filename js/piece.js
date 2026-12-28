// Builds a piece's detail page from artworks.js, in the page's language (see site.js).
(function () {
  var box = document.getElementById("piece");
  var id = new URLSearchParams(window.location.search).get("id");
  var a = ARTWORKS.find(function (x) { return x.id === id; });
  var workPage = T.pagePrefix + "work";
  var back = '<p class="back-link"><a href="' + workPage + '">' + T.back + '</a></p>';

  if (!a) {
    box.innerHTML = back + '<p>' + T.notFound + '</p>';
    return;
  }

  var title = trTitle(a.title);
  document.title = title + " — Bea Edney";

  if (a.sold) {
    box.innerHTML = back +
      '<h1>' + escapeHTML(title) + '</h1>' +
      '<p class="sold-label"><span class="sold-dot" aria-hidden="true"></span>' + T.soldText + '</p>' +
      '<p><a href="' + workPage + '">' + T.seeAvailable + '</a></p>';
    return;
  }

  var price = trPrice(a.price);
  var facts = [[T.year, a.year], [T.technique, tr(a.technique)], [T.size, trSize(a.size)], [T.price, price]]
    .filter(function (f) { return f[1]; })
    .map(function (f) { return '<dt>' + f[0] + '</dt><dd>' + escapeHTML(f[1]) + '</dd>'; })
    .join("");

  var label = title + (price ? " (" + price + ")" : "");
  var contactPage = T.pagePrefix + "contact";
  var buyHref = ENQUIRE_EMAIL ? "mailto:" + ENQUIRE_EMAIL + "?subject=" + encodeURIComponent(T.buySubject + label) + "&body=" + encodeURIComponent(T.buyBody(label)) : contactPage;
  var questionHref = ENQUIRE_EMAIL ? "mailto:" + ENQUIRE_EMAIL + "?subject=" + encodeURIComponent(T.questionSubject + label) : contactPage;

  function zoomable(src, alt) {
    return '<a href="' + escapeHTML(src) + '" target="_blank" rel="noopener">' +
           '<img src="' + escapeHTML(src) + '" alt="' + escapeHTML(alt) + '" loading="lazy"></a>';
  }

  var description = tr(a.description);
  var html = back +
    '<div class="piece-main">' +
      '<div class="piece-image">' + zoomable(a.image, a.alt || title) + '</div>' +
      '<div class="piece-info">' +
        '<h1>' + escapeHTML(title) + '</h1>' +
        (facts ? '<dl class="piece-facts">' + facts + '</dl>' : '') +
        (description ? '<p class="piece-description">' + escapeHTML(description) + '</p>' : '') +
        '<a class="enquire-button" href="' + escapeHTML(buyHref) + '">' + T.buy + '</a>' +
        '<p class="buy-note">' + T.note(escapeHTML(questionHref)) + '</p>' +
      '</div>' +
    '</div>';

  if (a.closeups && a.closeups.length) {
    html += '<div class="piece-extra"><h2>' + T.details + '</h2><div class="closeups">' +
      a.closeups.map(function (src, i) { return zoomable(src, title + T.closeupAlt + (i + 1)); }).join("") +
      '</div></div>';
  }

  if (a.scale) {
    html += '<div class="piece-extra"><h2>' + T.scale + '</h2><div class="scale">' +
      zoomable(a.scale, title + T.scaleAlt) + '</div></div>';
  }

  html += '<p class="caption">' + T.caption + '</p>';
  box.innerHTML = html;

  // Count clicks on the Buy button in GoatCounter
  var buyBtn = box.querySelector(".enquire-button");
  if (buyBtn) {
    buyBtn.addEventListener("click", function () {
      if (window.goatcounter && window.goatcounter.count) {
        window.goatcounter.count({ path: "buy-" + a.id, title: "Buy: " + a.title, event: true });
      }
    });
  }
})();
