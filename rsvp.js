// Formulaire RSVP intégré à la section « Serez-vous là ? ».
// Les réponses sont envoyées à un Google Sheet via un script Google Apps Script (application web).
// Textes FR/EN : les éléments portent data-t="clé" ; la langue suit celle du site (bouton drapeau).
(function () {
  "use strict";

  var ENDPOINT = "https://script.google.com/macros/s/AKfycby9xivsbttlv4H3VDFi7wCo0awISCpRZBVcopCe8nybzG5pKNKm7LPBhvFdXfJbDzaT/exec";
  var DIET_FR = ["Pas de régime particulier", "Végétarien", "Végan", "Sans porc", "Sans gluten", "Autre (précisez)"];
  var LODGING_FR = ["Je ne me loge pas au Château du Mezo", "Les Lodges", "Les Farm Houses", "Les Lofts", "Les Yourtes"];

  var T = {
    fr: {
      test: "Version d'essai : aucune réponse n'est encore envoyée.",
      legend: "Votre réponse", yes: "Oui, avec joie", no: "Non, hélas",
      email: "Votre adresse e-mail", phone: "Votre numéro de téléphone (facultatif)", phoneStay: "Votre numéro de téléphone",
      addAdult: "+ Un adulte", addChild: "+ Un enfant",
      lodging: "Hébergement", lodgingNone: "Je ne me loge pas au Château du Mezo",
      lodges: "Les Lodges", farms: "Les Farm Houses", lofts: "Les Lofts", yurts: "Les Yourtes",
      lodgingMore: "Voir le détail",
      lodgingNote: "Nous vous recontacterons pour confirmer votre réservation et vous envoyer le lien de paiement.",
      rooms: ["", "Chambres", "Chambres", "", "Yourtes"],
      tight: ["{p} personnes pour {c} places : pensez à ajouter ", " ou ", "une chambre", "une yourte", "un lit supplémentaire", "un lit bébé"],
      loftBeds: ["Un lit simple par personne.", "Un lit simple par personne, soit {n} lits.", " (hors lit bébé)"],
      extraBeds: "Lits supplémentaires (50 €, draps fournis)",
      babyBeds: "Lits bébé (15 €, sans draps)",
      bedType: "Type de lit", bedDouble: "Lit double", bedTwin: "Deux lits séparés", bedBoth: "Les deux, selon les chambres",
      night: "Nuit du samedi 10 au dimanche 11 juillet",
      errorPhone: "Indiquez un numéro de téléphone : il nous sert à organiser votre hébergement.",
      message: "Un petit mot pour les mariés",
      privacy: "Vos réponses, allergies comprises, serviront uniquement à organiser le mariage.",
      send: "Envoyer ma réponse",
      guest: "Invité", name: "Prénom et nom",
      sitterInfo: "Nous prévoyons une baby-sitter sur place.", age: "Âge",
      presentAt: "Présence",
      eachOpen: "Quelqu’un ne vient pas à tout ?", eachClose: "Même présence pour tout le monde", ceremony: "Cérémonie", cocktail: "Cocktail", dinner: "Dîner & soirée", brunch: "Brunch",
      dietAsk: "Régime particulier ou allergie",
      diet: "Régime alimentaire", dietNone: "Pas de régime particulier", vegetarian: "Végétarien", vegan: "Végan",
      noPork: "Sans porc", glutenFree: "Sans gluten", dietOther: "Autre (précisez)",
      allergies: "Allergies ou précisions", remove: "Retirer",
      you: "Vous", companion: "Accompagnant ", child: "Enfant ",
      error: "Indiquez une adresse e-mail valide et le nom de chaque personne.",
      limitNote: "Maximum atteint : pour plus de personnes, contactez-nous.",
      sendError: "L'envoi a échoué. Vérifiez votre connexion et réessayez. Si le problème persiste, écrivez-nous à contact@marcetberenice.fr.",
      thanksYes: "Merci, à bientôt en Bretagne !", thanksNo: "Merci de nous avoir prévenus.",
      doneNote: "Votre réponse a bien été envoyée.", again: "Modifier"
    },
    en: {
      test: "Trial version: no answer is sent yet.",
      legend: "Your answer", yes: "Yes, with joy", no: "No, sadly",
      email: "Your email address", phone: "Your phone number (optional)", phoneStay: "Your phone number",
      addAdult: "+ An adult", addChild: "+ A child",
      lodging: "Accommodation", lodgingNone: "I won't be staying at the Château du Mezo",
      lodges: "The Lodges", farms: "The Farm Houses", lofts: "The Lofts", yurts: "The Yurts",
      lodgingMore: "See details",
      lodgingNote: "We will get back to you to confirm your booking and send you the payment link.",
      rooms: ["", "Rooms", "Rooms", "", "Yurts"],
      tight: ["{p} people for {c} places: consider adding ", " or ", "a room", "a yurt", "an extra bed", "a baby cot"],
      loftBeds: ["One single bed per person.", "One single bed per person: {n} beds.", " (not counting cots)"],
      extraBeds: "Extra beds (€50, sheets included)",
      babyBeds: "Baby cots (€15, no sheets)",
      bedType: "Bed type", bedDouble: "Double bed", bedTwin: "Two single beds", bedBoth: "Both, depending on the room",
      night: "Night of Saturday 10 to Sunday 11 July",
      errorPhone: "Please enter a phone number: we need it to arrange your accommodation.",
      message: "A little note for the couple",
      privacy: "Your answers, allergies included, will only be used to organise the wedding.",
      send: "Send my answer",
      guest: "Guest", name: "First and last name",
      sitterInfo: "We plan a babysitter on site.", age: "Age",
      presentAt: "Attendance",
      eachOpen: "Is someone not coming to everything?", eachClose: "Same for everyone", ceremony: "Ceremony", cocktail: "Cocktail", dinner: "Dinner & party", brunch: "Brunch",
      dietAsk: "Special diet or allergy",
      diet: "Diet", dietNone: "No particular diet", vegetarian: "Vegetarian", vegan: "Vegan",
      noPork: "No pork", glutenFree: "Gluten-free", dietOther: "Other (please specify)",
      allergies: "Allergies or details", remove: "Remove",
      you: "You", companion: "Guest ", child: "Child ",
      error: "Please enter a valid email address and each person's name.",
      limitNote: "Maximum reached: for more guests, please contact us.",
      sendError: "Sending failed. Please check your connection and try again. If the problem persists, write to us at contact@marcetberenice.fr.",
      thanksYes: "Thank you, see you soon in Brittany!", thanksNo: "Thank you for letting us know.",
      doneNote: "Your answer has been sent.", again: "Edit"
    }
  };

  var $ = function (id) { return document.getElementById(id); };
  var form = $("form"), people = $("people");
  if (!form || !people) return;

  var doneState = null;      // "yes" | "no" once the form was "sent"
  var errorShown = "";       // clé du message affiché, vide sinon

  function lang() { return document.documentElement.lang === "en" ? "en" : "fr"; }
  function t(key) { return (T[lang()] || T.fr)[key]; }

  // Libellé d'un champ : la précision entre parenthèses est affichée plus discrètement.
  function setLabel(el, text) {
    var m = el.matches(".field > span") && /^(.+?) \((.+)\)$/.exec(text);
    el.textContent = m ? m[1] + " " : text;
    if (m) { var hint = document.createElement("small"); hint.textContent = m[2]; el.appendChild(hint); }
  }

  function translate(root) {
    var dict = T[lang()] || T.fr;
    Array.prototype.forEach.call(root.querySelectorAll("[data-t]"), function (el) {
      var key = el.getAttribute("data-t");
      if (Object.prototype.hasOwnProperty.call(dict, key)) setLabel(el, dict[key]);
    });
    Array.prototype.forEach.call(root.querySelectorAll("[data-ph]"), function (el) { el.placeholder = dict[el.getAttribute("data-ph")]; });
  }

  function coming() {
    var r = form.querySelector("input[name=venue]:checked");
    return !r || r.value === "oui";
  }

  var MAX = { adult: 4, child: 5 };

  // Présence : une seule fois pour tout le groupe, ou personne par personne si quelqu'un ne vient pas à tout.
  var each = false;
  function boxes(root) { return Array.prototype.slice.call(root.querySelectorAll("input[type=checkbox]")); }
  function copyMoments(from, to) { var f = boxes(from); boxes(to).forEach(function (b, i) { b.checked = f[i].checked; }); }
  function setEach(on) {
    each = on;
    if (on) Array.prototype.forEach.call(people.children, function (c) { copyMoments($("groupMoments"), c.moments); });
    refresh();
  }
  function refreshMoments() {
    var many = people.children.length > 1;
    // De retour à une seule personne : ses cases redeviennent celles du groupe.
    if (each && !many) { copyMoments(people.children[0].moments, $("groupMoments")); each = false; }
    $("groupMoments").hidden = each;
    $("eachMoments").hidden = !each;
    $("eachToggle").hidden = !many;
    $("eachToggle").textContent = t(each ? "eachClose" : "eachOpen");
    $("eachToggle").setAttribute("aria-expanded", String(each));
    Array.prototype.forEach.call(people.children, function (c) {
      var who = c.querySelector(".name").value.trim() || c.querySelector("h3").textContent;
      c.moments.querySelector(".each__name").textContent = who;
      c.moments.setAttribute("aria-label", who);
    });
  }
  function refreshDiet(card) { card.querySelector(".person__diet").hidden = !coming() || !card.querySelector(".ask").checked; }

  function refresh() {
    var yes = coming();
    form.querySelectorAll("[data-coming]").forEach(function (el) { el.hidden = !yes; });
    var counts = { adult: 0, child: 0 };
    Array.prototype.forEach.call(people.children, function (card, i) {
      var type = card.dataset.type;
      card.hidden = !yes && i > 0;
      card.querySelector("h3").textContent =
        i === 0 ? t("you") : (type === "child" ? t("child") : t("companion")) + (++counts[type]);
      var sitter = card.querySelector(".person__sitter");
      if (sitter) sitter.hidden = !yes || counts.child > 1; // dit une seule fois
      refreshDiet(card);
    });
    var full = false;
    form.querySelectorAll("[data-add]").forEach(function (b) {
      var total = people.querySelectorAll('.person[data-type="' + b.dataset.add + '"]').length;
      var atMax = total >= MAX[b.dataset.add];
      b.disabled = atMax;
      full = full || atMax;
    });
    $("limitNote").hidden = !full;
    refreshMoments();
    refreshBeds();
  }

  // Nombre de chambres : seulement avec un hébergement choisi ; lit bébé seulement s'il y a un enfant.
  // L'unité suit le tarif : chambre, lit (lofts) ou yourte.
  function hasChild() { return !!people.querySelector('.person[data-type="child"]'); }
  // Le Mezo ne propose le lit supplémentaire que dans les chambres des Farm Houses (2e choix) : un par chambre au plus.
  // Type de lit : sans objet dans les lofts (réservés au lit) ; « les deux » seulement à partir de deux chambres (une yourte en a deux).
  var BEDS_FR = ["Double", "Twin", "Double et twin"];
  function isLoft() { return $("lodging").selectedIndex === 3; }
  function hasBedType() { return !isLoft(); }
  // Lofts : un lit simple par personne, donc rien à demander ; un enfant en lit bébé n'en prend pas.
  function loftBeds() {
    var kids = people.querySelectorAll('.person[data-type="child"]').length;
    return Math.max(1, people.children.length - Math.min(kids, Number($("babyBeds").value)));
  }
  function takesExtraBed() { return $("lodging").selectedIndex === 2; }
  // Aperçu du logement choisi : photo et prix repris des cartes « Où dormir ? », pour n'avoir qu'un endroit à modifier.
  function stayButton(i) {
    return document.querySelector('[data-stay="' + ["", "lodges", "farms", "lofts", "yurts"][i] + '"]');
  }
  function refreshPeek(i) {
    var btn = i > 0 && stayButton(i), card = btn && btn.closest(".card");
    $("stayPeek").hidden = !card;
    $("lodgingLink").hidden = !!card;
    if (!card) return;
    $("stayPeekImg").src = card.querySelector("img").getAttribute("src");
    $("stayPeekPrice").innerHTML = card.querySelector(".card__price").innerHTML;
  }
  $("stayPeek").addEventListener("click", function () { stayButton($("lodging").selectedIndex).click(); });

  function refreshBeds() {
    var i = $("lodging").selectedIndex;
    var extra = $("extraBeds"), max = Number($("rooms").value);
    $("extraField").hidden = !takesExtraBed();
    Array.prototype.forEach.call(extra.options, function (o, n) { o.hidden = o.disabled = n > max; });
    if (extra.selectedIndex > max) extra.selectedIndex = max;
    var type = $("bedType"), both = i === 4 || max > 1;
    $("bedTypeField").hidden = !hasBedType();
    type.options[2].hidden = type.options[2].disabled = !both;
    if (!both && type.selectedIndex === 2) type.selectedIndex = 0;
    $("beds").hidden = i <= 0;
    refreshPeek(i);
    // Le Mezo demande un téléphone pour chaque chambre : obligatoire seulement avec un hébergement.
    setLabel(form.querySelector('[data-t="phone"]'), t(coming() && i > 0 ? "phoneStay" : "phone"));
    $("lodgingNote").hidden = i <= 0;
    $("roomsLabel").textContent = t("rooms")[i] || t("rooms")[1];
    $("roomsField").hidden = isLoft();
    $("babyField").hidden = !hasChild();
    // Un lit bébé par enfant au plus.
    var baby = $("babyBeds"), kids = people.querySelectorAll('.person[data-type="child"]').length;
    Array.prototype.forEach.call(baby.options, function (o, n) { o.hidden = o.disabled = n > kids; });
    if (baby.selectedIndex > kids) baby.selectedIndex = kids;
    // Plus de monde que de places : on le signale, sans bloquer l'envoi.
    var cots = Math.min(kids, baby.selectedIndex), extras = takesExtraBed() ? extra.selectedIndex : 0;
    var sleepers = people.children.length - cots, places = max * (i === 4 ? 4 : 2) + extras, w = t("tight");
    $("tightNote").hidden = i <= 0 || isLoft() || sleepers <= places;
    var ideas = [w[i === 4 ? 3 : 2]];
    if (takesExtraBed() && extras < Math.min(max, 5)) ideas.push(w[4]);
    if (cots < kids) ideas.push(w[5]);
    var tight = $("tightNote").hidden ? "" : w[0].replace("{p}", sleepers).replace("{c}", places)
      + (ideas.length > 2 ? ideas.slice(0, -1).join(", ") + w[1] + ideas[ideas.length - 1] : ideas.join(w[1])) + ".";
    if ($("tightNote").textContent !== tight) $("tightNote").textContent = tight;
    var n = loftBeds();
    $("loftNote").hidden = !isLoft();
    $("loftNote").textContent = t("loftBeds")[n > 1 ? 1 : 0].replace("{n}", n)
      .replace(/\.$/, (n < people.children.length ? t("loftBeds")[2] : "") + ".");
  }

  function renderDone() {
    if (!doneState) return;
    $("doneTitle").textContent = doneState === "yes" ? t("thanksYes") : t("thanksNo");
  }

  // Échec annoncé par le script, ou page d'erreur Google (HTML) à la place d'une réponse.
  function failed(body) {
    if (body.trim().charAt(0) === "<") return true;
    try {
      var r = JSON.parse(body);
      return !!r && (r.ok === false || r.success === false || r.result === "error" || r.status === "error");
    } catch (e) { return false; }
  }

  function renderError() { $("error").textContent = errorShown ? t(errorShown) : ""; }

  var seq = 0;

  function add(type, first) {
    if (people.querySelectorAll('.person[data-type="' + type + '"]').length >= MAX[type]) return;
    var card = $("person").content.firstElementChild.cloneNode(true);
    card.dataset.type = type;
    if (type !== "child") card.querySelectorAll("[data-child]").forEach(function (el) { el.remove(); });
    card.moments = $("personMoments").content.firstElementChild.cloneNode(true);
    copyMoments($("groupMoments"), card.moments);
    var remove = card.querySelector(".person__remove");
    // Seul le champ « Vous » est prérempli : les autres ne doivent pas recevoir le nom de l'expéditeur.
    var name = card.querySelector(".name");
    name.name = first ? "name" : "guest-" + (++seq);
    if (first) {
      name.autocomplete = "name";
      ["data-1p-ignore", "data-lpignore", "data-bwignore"].forEach(function (a) { name.removeAttribute(a); });
    }
    if (first) remove.remove();
    else remove.addEventListener("click", function () { card.remove(); card.moments.remove(); refresh(); });
    translate(card);
    translate(card.moments);
    $("eachMoments").appendChild(card.moments);
    people.appendChild(card);
    refresh();
  }

  form.addEventListener("change", function (e) {
    if (e.target.name === "venue") { $("details").hidden = false; refresh(); }
    if (["lodging", "rooms", "extraBeds", "babyBeds"].indexOf(e.target.id) !== -1) refreshBeds();
    if (e.target.classList.contains("ask")) refreshDiet(e.target.closest(".person"));
    if (e.target.classList.contains("name")) refreshMoments();
  });
  $("eachToggle").addEventListener("click", function () { setEach(!each); });
  form.addEventListener("input", function () { errorShown = ""; renderError(); });
  form.querySelectorAll("[data-add]").forEach(function (b) {
    b.addEventListener("click", function () { add(b.dataset.add); });
  });

  function showSendError(err) {
    console.error(err);
    $("error").textContent = t("sendError");
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    // Aucun échec ne doit rester muet, même une panne du script avant l'envoi.
    try { send(); } catch (err) {
      form.querySelector(".rsvpform__send").disabled = false;
      showSendError(err);
    }
  });

  function send() {
    var email = $("email");
    var names = Array.prototype.filter.call(people.children, function (c) { return !c.hidden; })
      .map(function (c) { return c.querySelector(".name").value.trim(); });
    if (!email.value.trim() || !email.checkValidity() || names.some(function (n) { return !n; })) {
      errorShown = "error"; renderError();
      return;
    }
    var yes = coming(), stays = yes && $("lodging").selectedIndex > 0;
    if (stays && $("phone").value.replace(/\D/g, "").length < 6) {
      errorShown = "errorPhone"; renderError();
      $("phone").focus();
      return;
    }
    // Gardé sur l'appareil pour préremplir d'autres champs du site.
    try { localStorage.setItem("wedding-guest-name", names[0]); } catch (e) {}
    // Le script ignore les envois dont le champ piège est rempli tout en répondant « ok » :
    // on prévient l'invité au lieu de le remercier.
    var trap = ($("hpcheck") || $("website") || {}).value || "";
    if (trap) return showSendError("champ piège rempli");
    var cards = Array.prototype.filter.call(people.children, function (c) { return !c.hidden; });
    var payload = {
      venue: yes ? "oui" : "non",
      email: email.value.trim(),
      phone: $("phone").value.trim(),
      lodging: yes ? LODGING_FR[$("lodging").selectedIndex] || "" : "",
      rooms: stays ? (isLoft() ? loftBeds() : Number($("rooms").value)) : "",
      extraBeds: stays && takesExtraBed() ? Number($("extraBeds").value) : "",
      babyBeds: stays && hasChild() ? Number($("babyBeds").value) : "",
      bedType: stays && hasBedType() ? BEDS_FR[$("bedType").selectedIndex] : "",
      // Un seul mot : il part dans la colonne « messageB » attendue par le script.
      messageB: $("message").value.trim(),
      messageM: "",
      lang: lang(),
      website: "",
      people: cards.map(function (c) {
        var at = boxes(each ? c.moments : $("groupMoments"));
        var age = c.querySelector(".person__age input");
        var asked = yes && c.querySelector(".ask").checked; // champs repliés : pas de régime ni d'allergie
        var diet = c.querySelector("select");
        return {
          type: c.dataset.type,
          name: c.querySelector(".name").value.trim(),
          age: age ? age.value : "",
          events: yes ? { ceremony: at[0].checked, cocktail: at[1].checked, dinner: at[2].checked, brunch: at[3].checked } : {},
          diet: yes ? DIET_FR[asked ? diet.selectedIndex : 0] : "",
          allergies: asked ? c.querySelector(".allergies").value.trim() : ""
        };
      })
    };
    var btn = form.querySelector(".rsvpform__send");
    btn.disabled = true;
    errorShown = ""; renderError();
    // La réponse du script est lue : « Merci » ne s'affiche que si l'envoi n'a pas échoué.
    var abort = new AbortController();
    var timer = setTimeout(function () { abort.abort(); }, 30000);
    fetch(ENDPOINT, { method: "POST", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify(payload), signal: abort.signal })
      .then(function (res) {
        if (!res.ok) throw new Error("HTTP " + res.status);
        return res.text();
      })
      .then(function (body) {
        if (failed(body)) throw new Error(body.slice(0, 200));
        doneState = yes ? "yes" : "no";
        renderDone();
        $("doneNames").textContent = names.join(", ");
        form.hidden = true;
        $("done").hidden = false;
        // Le formulaire disparaît : la page raccourcit, il faut revenir en haut de la section.
        $("done").focus({ preventScroll: true });
        $("formulaire").scrollIntoView({ block: "start" });
      })
      .catch(showSendError)
      .then(function () { clearTimeout(timer); btn.disabled = false; });
  }
  $("again").addEventListener("click", function () {
    doneState = null;
    $("done").hidden = true;
    form.hidden = false;
  });

  function applyLanguage() {
    translate(document.getElementById("formulaire"));
    translate($("person").content);
    translate($("personMoments").content);
    Array.prototype.forEach.call(people.children, translate);
    refresh(); renderDone(); renderError();
  }

  add("adult", true);
  applyLanguage();
  document.addEventListener("langchange", applyLanguage);
})();
