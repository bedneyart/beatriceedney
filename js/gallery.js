// Builds the gallery from artworks.js, in the page's language (see site.js).
(function () {
  var gallery = document.getElementById("gallery");
  var html = "";

  ARTWORKS.forEach(function (a) {
    var meta = [a.year, tr(a.technique), trSize(a.size)].filter(Boolean).join(" | ");
    var inner =
      '<img src="' + escapeHTML(a.image) + '" alt="' + escapeHTML(trTitle(a.title) + (a.technique ? ", " + tr(a.technique) : "")) + '" loading="lazy">' +
      '<div class="image-details">' +
        '<p class="title">' + escapeHTML(trTitle(a.title)) + '</p>' +
        '<p class="metadata">' + escapeHTML(meta) + '</p>' +
        (a.sold ? '<p class="sold-label"><span class="sold-dot" aria-hidden="true"></span>' + T.soldShort + '</p>' : '') +
      '</div>';

    if (a.sold) {
      html += '<div class="gallery-item is-sold">' + inner + '</div>';
    } else {
      html += '<a class="gallery-item gallery-link" href="' + pieceLink(a.id) + '">' + inner + '</a>';
    }
  });

  gallery.innerHTML = html;
})();
