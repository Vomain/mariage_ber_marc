// Formulaire RSVP intégré à la section « Serez-vous là ? ».
// Version d'essai : rien n'est envoyé ni enregistré.
// Textes FR/EN : les éléments portent data-t="clé" ; la langue suit celle du site (bouton drapeau).
(function () {
  "use strict";

  var T = {
    fr: {
      test: "Version d'essai : aucune réponse n'est encore envoyée.",
      legend: "Votre réponse", yes: "Oui, avec joie", no: "Non, hélas",
      email: "Votre adresse e-mail", phone: "Votre numéro de téléphone (facultatif)",
      addAdult: "+ Ajouter un adulte", addChild: "+ Ajouter un enfant",
      lodging: "Hébergement", lodgingNone: "Je ne me loge pas sur le domaine du Mezo",
      lodges: "Les Lodges", farms: "Les Farm Houses", lofts: "Les Lofts", yurts: "Les Yourtes",
      lodgingMore: "Voir le détail des hébergements →",
      lodgingNote: "Nous vous recontacterons pour confirmer votre réservation et vous envoyer le lien de paiement.",
      messageB: "Un petit mot pour Bérénice", messageM: "Un petit mot pour Marc",
      privacy: "Vos réponses, allergies comprises, serviront uniquement à organiser le mariage.",
      send: "Envoyer ma réponse",
      guest: "Invité", name: "Prénom et nom",
      sitterInfo: "Nous prévoyons une baby-sitter sur place.", age: "Âge",
      presentAt: "Présent(e) à :", ceremony: "Cérémonie", cocktail: "Cocktail", dinner: "Dîner & soirée", brunch: "Brunch",
      diet: "Régime alimentaire", dietNone: "Pas de régime particulier", vegetarian: "Végétarien", vegan: "Végan",
      noPork: "Sans porc", glutenFree: "Sans gluten", dietOther: "Autre (précisez)",
      allergies: "Allergies ou précisions", remove: "Retirer",
      you: "Vous", companion: "Accompagnant ", child: "Enfant ",
      error: "Indiquez une adresse e-mail valide et le nom de chaque personne.",
      thanksYes: "Merci, à bientôt en Bretagne !", thanksNo: "Merci de nous avoir prévenus.",
      doneNote: "Essai terminé : rien n'a été envoyé.", again: "Modifier"
    },
    en: {
      test: "Trial version: no answer is sent yet.",
      legend: "Your answer", yes: "Yes, with joy", no: "No, sadly",
      email: "Your email address", phone: "Your phone number (optional)",
      addAdult: "+ Add an adult", addChild: "+ Add a child",
      lodging: "Accommodation", lodgingNone: "I won't be staying at Domaine Le Mezo",
      lodges: "The Lodges", farms: "The Farm Houses", lofts: "The Lofts", yurts: "The Yurts",
      lodgingMore: "See accommodation details →",
      lodgingNote: "We will get back to you to confirm your booking and send you the payment link.",
      messageB: "A little note for Bérénice", messageM: "A little note for Marc",
      privacy: "Your answers, allergies included, will only be used to organise the wedding.",
      send: "Send my answer",
      guest: "Guest", name: "First and last name",
      sitterInfo: "We plan a babysitter on site.", age: "Age",
      presentAt: "Attending:", ceremony: "Ceremony", cocktail: "Cocktail", dinner: "Dinner & party", brunch: "Brunch",
      diet: "Diet", dietNone: "No particular diet", vegetarian: "Vegetarian", vegan: "Vegan",
      noPork: "No pork", glutenFree: "Gluten-free", dietOther: "Other (please specify)",
      allergies: "Allergies or details", remove: "Remove",
      you: "You", companion: "Guest ", child: "Child ",
      error: "Please enter a valid email address and each person's name.",
      thanksYes: "Thank you, see you soon in Brittany!", thanksNo: "Thank you for letting us know.",
      doneNote: "Trial finished: nothing was sent.", again: "Edit"
    }
  };

  var $ = function (id) { return document.getElementById(id); };
  var form = $("form"), people = $("people");
  if (!form || !people) return;

  var doneState = null;      // "yes" | "no" once the form was "sent"
  var errorShown = false;

  function lang() { return document.documentElement.lang === "en" ? "en" : "fr"; }
  function t(key) { return (T[lang()] || T.fr)[key]; }

  function translate(root) {
    var dict = T[lang()] || T.fr;
    Array.prototype.forEach.call(root.querySelectorAll("[data-t]"), function (el) {
      var key = el.getAttribute("data-t");
      if (Object.prototype.hasOwnProperty.call(dict, key)) el.textContent = dict[key];
    });
  }

  function coming() {
    var r = form.querySelector("input[name=venue]:checked");
    return !r || r.value === "oui";
  }

  function refresh() {
    var yes = coming();
    form.querySelectorAll("[data-coming]").forEach(function (el) { el.hidden = !yes; });
    var counts = { adult: 0, child: 0 };
    Array.prototype.forEach.call(people.children, function (card, i) {
      var type = card.dataset.type;
      card.hidden = !yes && i > 0;
      card.querySelector("h3").textContent =
        i === 0 ? t("you") : (type === "child" ? t("child") : t("companion")) + (++counts[type]);
    });
  }

  function renderDone() {
    if (!doneState) return;
    $("doneTitle").textContent = doneState === "yes" ? t("thanksYes") : t("thanksNo");
  }

  function renderError() { $("error").textContent = errorShown ? t("error") : ""; }

  function add(type, first) {
    var card = $("person").content.firstElementChild.cloneNode(true);
    card.dataset.type = type;
    if (type !== "child") card.querySelector("[data-child]").remove();
    var remove = card.querySelector(".person__remove");
    if (first) remove.remove();
    else remove.addEventListener("click", function () { card.remove(); refresh(); });
    translate(card);
    people.appendChild(card);
    refresh();
  }

  form.addEventListener("change", function (e) {
    if (e.target.name === "venue") { $("details").hidden = false; refresh(); }
    if (e.target.id === "lodging") $("lodgingNote").hidden = e.target.selectedIndex === 0;
  });
  form.addEventListener("input", function () { errorShown = false; renderError(); });
  form.querySelectorAll("[data-add]").forEach(function (b) {
    b.addEventListener("click", function () { add(b.dataset.add); });
  });

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var email = $("email");
    var names = Array.prototype.filter.call(people.children, function (c) { return !c.hidden; })
      .map(function (c) { return c.querySelector(".name").value.trim(); });
    if (!email.value.trim() || !email.checkValidity() || names.some(function (n) { return !n; })) {
      errorShown = true; renderError();
      return;
    }
    doneState = coming() ? "yes" : "no";
    renderDone();
    $("doneNames").textContent = names.join(", ");
    form.hidden = true;
    $("done").hidden = false;
    $("done").focus();
  });
  $("again").addEventListener("click", function () {
    doneState = null;
    $("done").hidden = true;
    form.hidden = false;
  });

  function applyLanguage() {
    translate(document.getElementById("formulaire"));
    translate($("person").content);
    Array.prototype.forEach.call(people.children, translate);
    refresh(); renderDone(); renderError();
  }

  add("adult", true);
  applyLanguage();
  document.addEventListener("langchange", applyLanguage);
})();
