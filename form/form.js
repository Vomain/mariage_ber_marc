// Formulaire RSVP — version d'essai : rien n'est envoyé ni enregistré.
(function () {
  "use strict";
  var $ = function (id) { return document.getElementById(id); };
  var form = $("form"), people = $("people");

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
    if (e.target.name === "venue") { $("details").hidden = false; refresh(); }
  });
  form.addEventListener("input", function () { $("error").textContent = ""; });
  form.querySelectorAll("[data-add]").forEach(function (b) {
    b.addEventListener("click", function () { add(b.dataset.add); });
  });

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var email = $("email");
    var names = Array.prototype.filter.call(people.children, function (c) { return !c.hidden; })
      .map(function (c) { return c.querySelector(".name").value.trim(); });
    if (!email.value.trim() || !email.checkValidity() || names.some(function (n) { return !n; })) {
      $("error").textContent = "Indiquez une adresse e-mail valide et le nom de chaque personne.";
      return;
    }
    $("doneTitle").textContent = coming() ? "Merci, à bientôt en Bretagne !" : "Merci de nous avoir prévenus.";
    $("doneNames").textContent = names.join(", ");
    form.hidden = true;
    $("done").hidden = false;
    $("done").focus();
  });
  $("again").addEventListener("click", function () { $("done").hidden = true; form.hidden = false; });

  add("adult", true);
})();
