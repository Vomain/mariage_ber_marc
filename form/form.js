// Formulaire RSVP.
// Tant que ENDPOINT est vide, rien n'est envoyé ni enregistré (version d'essai).
(function () {
  "use strict";
  var $ = function (id) { return document.getElementById(id); };
  var form = $("form"), people = $("people");

  var ENDPOINT = ""; // adresse /exec du script Google
  var SITEKEY = "0x4AAAAAAG-gXacuxnuDUucK"; // clé publique ; la clé secrète reste chez Google
  var started = Date.now(), widget = null, sending = false;

  // Le widget est dessiné quand la partie détails est visible et le script Cloudflare chargé.
  function showTurnstile() {
    if (widget !== null || $("details").hidden || !window.turnstile) return;
    widget = window.turnstile.render("#turnstile", { sitekey: SITEKEY, language: "fr" });
  }
  window.turnstileReady = showTurnstile;

  if (ENDPOINT) { $("test").hidden = true; $("testDone").hidden = true; }

  function payload(cards, token) {
    return {
      token: token,
      website: $("website").value,
      elapsed: Date.now() - started,
      venue: coming() ? "oui" : "non",
      email: $("email").value.trim(),
      phone: $("phone").value.trim(),
      stay: $("stay").value,
      sitter: $("sitter").querySelector("input").checked,
      message: $("message").value,
      people: cards.map(function (c) {
        var age = c.querySelector("[data-child] input");
        return {
          type: c.dataset.type,
          name: c.querySelector(".name").value.trim(),
          age: age ? age.value : "",
          moments: Array.prototype.map.call(c.querySelectorAll(".moments input"), function (m) { return m.checked; }),
          diet: c.querySelector(".diet").value,
          allergies: c.querySelector(".allergies").value
        };
      })
    };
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
        i === 0 ? "Vous" : (type === "child" ? "Enfant " : "Accompagnant ") + (++counts[type]);
    });
    $("sitter").hidden = !yes || !people.querySelector("[data-type=child]");
  }

  function add(type, first) {
    var card = $("person").content.firstElementChild.cloneNode(true);
    card.dataset.type = type;
    if (type !== "child") card.querySelector("[data-child]").remove();
    var remove = card.querySelector(".person__remove");
    if (first) remove.remove();
    else remove.addEventListener("click", function () { card.remove(); refresh(); });
    people.appendChild(card);
    refresh();
  }

  form.addEventListener("change", function (e) {
    if (e.target.name === "venue") { $("details").hidden = false; refresh(); showTurnstile(); }
  });
  form.addEventListener("input", function () { $("error").textContent = ""; });
  form.querySelectorAll("[data-add]").forEach(function (b) {
    b.addEventListener("click", function () { add(b.dataset.add); });
  });

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var email = $("email");
    if (sending) return;
    var cards = Array.prototype.filter.call(people.children, function (c) { return !c.hidden; });
    var names = cards.map(function (c) { return c.querySelector(".name").value.trim(); });
    if (!email.value.trim() || !email.checkValidity() || names.some(function (n) { return !n; })) {
      $("error").textContent = "Indiquez une adresse e-mail valide et le nom de chaque personne.";
      return;
    }
    if (!ENDPOINT) return finish(names);

    var token = widget !== null ? window.turnstile.getResponse(widget) : "";
    if (!token) {
      $("error").textContent = "La vérification anti-robot n'est pas terminée. Patientez un instant puis réessayez.";
      return;
    }
    sending = true;
    $("send").disabled = true;
    // Corps envoyé en texte simple : Apps Script ne gère pas la pré-requête CORS du JSON.
    fetch(ENDPOINT, { method: "POST", body: JSON.stringify(payload(cards, token)) })
      .then(function (r) { return r.json(); })
      .then(function (r) {
        if (!r.ok) throw new Error(r.error);
        finish(names);
      })
      .catch(function (err) {
        $("error").textContent = err.message === "closed"
          ? "Les réponses sont closes. Écrivez-nous à contact@marcetberenice.fr."
          : "L'envoi a échoué. Réessayez ou écrivez-nous à contact@marcetberenice.fr.";
      })
      .then(function () {
        sending = false;
        $("send").disabled = false;
        window.turnstile.reset(widget); // un jeton ne sert qu'une fois
      });
  });

  function finish(names) {
    $("doneTitle").textContent = coming() ? "Merci, à bientôt en Bretagne !" : "Merci de nous avoir prévenus.";
    $("doneNames").textContent = names.join(", ");
    form.hidden = true;
    $("done").hidden = false;
    $("done").focus();
  }
  $("again").addEventListener("click", function () { $("done").hidden = true; form.hidden = false; });

  add("adult", true);
})();
