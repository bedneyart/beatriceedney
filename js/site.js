// Shared by the French (root) and English (/en/) pages.
// The page language comes from <html lang="fr"> or <html lang="en">.
var LANG = (document.documentElement.lang || "fr").slice(0, 2) === "en" ? "en" : "fr";

var TEXT = {
  en: {
    pagePrefix: "/en/",
    back: "&larr; Back to the gallery",
    notFound: "Sorry, this piece could not be found.",
    soldText: "This piece has been sold.",
    soldShort: "Sold",
    seeAvailable: "See available work",
    year: "Year", technique: "Technique", size: "Size", price: "Price",
    buy: "Buy this print",
    buySubject: "I'd like to buy: ",
    buyBody: function (label) { return "Hello Bea,\n\nI'd like to buy " + label + ".\n\nMy name:\nShipping country:\n\nThank you!"; },
    questionSubject: "Question about: ",
    note: function (q) { return "I'll post it to you within the EU. Or see it in person at Artisans d'ici, Grand'Rue 68, Gembloux. Questions? <a href=\"" + q + "\">Email me</a>, I answer within 24 hours. <a href=\"/en/buying\">Where to buy</a>"; },
    details: "Details", scale: "Scale",
    closeupAlt: ", close-up ", scaleAlt: ", shown to give a sense of scale",
    caption: "Click any image to see a larger image."
  },
  fr: {
    pagePrefix: "/",
    back: "&larr; Retour à la galerie",
    notFound: "Désolée, cette œuvre est introuvable.",
    soldText: "Cette œuvre a été vendue.",
    soldShort: "Vendue",
    seeAvailable: "Voir les œuvres disponibles",
    year: "Année", technique: "Technique", size: "Format", price: "Prix",
    buy: "Acheter cette œuvre",
    buySubject: "Je souhaite acheter : ",
    buyBody: function (label) { return "Bonjour Bea,\n\nJe souhaite acheter " + label + ".\n\nMon nom :\nPays de livraison :\n\nMerci !"; },
    questionSubject: "Question sur : ",
    note: function (q) { return "Je vous l'envoie par la poste dans l'UE. Vous pouvez aussi la voir chez Artisans d'ici, Grand'Rue 68, Gembloux. Une question ? <a href=\"" + q + "\">Écrivez-moi</a>, je réponds sous 24 heures. <a href=\"/buying\">Où acheter</a>"; },
    details: "Détails", scale: "Échelle",
    closeupAlt: ", détail ", scaleAlt: ", présentée pour donner une idée de sa taille",
    caption: "Cliquez sur une image pour l'agrandir."
  }
};
var T = TEXT[LANG];

// ---- French versions of the words used in artworks.js ----
// Add a line here when you use a new technique or description in artworks.js.
var FR_WORDS = {
  "Inks & Collages": "Encres et collages",
  "Inks": "Encres",
  "Oils": "Huiles",
  "Collage & Oils": "Collage et huiles",
  "Collages & Oils": "Collages et huiles",
  "Oils and Collage": "Huiles et collage",
  "Oils & Chine Collé": "Huiles et chine-collé",
  "Mixed Media": "Techniques mixtes",
  "Collages & Chine Collé on Inked Collagraph": "Collages et chine-collé sur collagraphie encrée",
  "Sold together as a pair.": "Vendues ensemble, en diptyque."
};

function tr(text) {
  if (LANG !== "fr" || !text) return text;
  return FR_WORDS[text] || text;
}

function trTitle(title) {
  return LANG === "fr" ? String(title).replace("(diptych)", "(diptyque)") : title;
}

function trSize(size) {
  if (LANG !== "fr" || !size) return size;
  return String(size)
    .replace(/(\d)\.(\d)/g, "$1,$2")
    .replace(/2 pieces, ([^,]+) each/, "2 pièces de $1")
    .replace("(paper)", "(papier)")
    .replace("incl. mat", "passe-partout compris")
    .replace("incl. backing", "support compris");
}

function trPrice(price) {
  if (LANG !== "fr" || !price) return price;
  var m = String(price).match(/^€\s?(\d+(?:[.,]\d+)?)$/);
  return m ? m[1].replace(".", ",") + " €" : price;
}

function pieceLink(id) {
  return T.pagePrefix + "piece.html?id=" + encodeURIComponent(id);
}

// Keep ?id=... when switching language on a piece page
document.addEventListener("DOMContentLoaded", function () {
  var links = document.querySelectorAll("a.lang-switch");
  for (var i = 0; i < links.length; i++) {
    links[i].href = links[i].getAttribute("href") + window.location.search;
  }
});
