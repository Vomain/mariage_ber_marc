/* Classement du petit jeu : les scores sont gardés dans un Google Sheet, via un script Apps Script.
   Tout s'affiche à partir de ce que l'appareil connaît déjà ; l'envoi et la mise à jour se font ensuite. */
(function () {
  "use strict";
  var ENDPOINT = window.CLASSEMENT_URL || ""; // adresse …/exec du script ; vide = pas de classement

  var board = document.getElementById("board");
  if (!board) return;
  var form = board.querySelector("form"), input = form.querySelector("input");
  var who = board.querySelector(".board__who"), list = board.querySelector("ol"), note = board.querySelector(".board__note");

  function get(k) { try { return localStorage.getItem(k) || ""; } catch (e) { return memory[k] || ""; } }
  function set(k, v) { memory[k] = String(v); try { localStorage.setItem(k, v); } catch (e) {} }
  var memory = {};

  var id = get("game-id");
  if (!id) set("game-id", id = Date.now().toString(36) + "-" + Math.random().toString(36).slice(2, 10));
  var top = [];
  try { top = JSON.parse(get("game-top")) || []; } catch (e) {}
  var failed = false, sending = false;

  function best() { return Number(get("game-record")) || 0; }

  function render() {
    var name = get("game-name");
    form.hidden = !!name;
    who.hidden = !name;
    who.querySelector("b").textContent = name;

    var rows = top.filter(function (r) { return !r.me; });
    var mine = top.filter(function (r) { return r.me; })[0];
    var record = Math.max(best(), mine ? mine.score : 0);
    if (record) rows.push({ name: name || input.value.trim() || "Vous", score: record, me: true });
    rows.sort(function (a, b) { return b.score - a.score; });

    list.textContent = "";
    var shown = rows.slice(0, 10);
    // Les trois marches du podium restent visibles, même vides.
    while (shown.length < 3) shown.push({ name: "À prendre", score: "–", empty: true });
    shown.forEach(function (r, i) {
      var li = document.createElement("li");
      li.className = (r.me ? "is-me " : "") + (r.empty ? "is-empty" : "");
      [["rank", i + 1], ["name", r.name], ["score", r.score]].forEach(function (p) {
        var el = document.createElement("span");
        el.className = "board__" + p[0];
        el.textContent = p[1];
        li.appendChild(el);
      });
      list.appendChild(li);
    });
    note.textContent = failed ? "Classement en ligne indisponible pour le moment." :
      record && !rows.slice(0, 10).some(function (r) { return r.me; }) ? "Votre record : " + record : "";
  }

  function call(url, options) {
    return fetch(url, options).then(function (r) { return r.json(); }).then(function (r) {
      if (!r.ok) throw new Error("refusé");
      failed = false;
      top = r.top;
      set("game-top", JSON.stringify(top));
    });
  }

  /* Envoie le record s'il est nouveau (ou si le pseudo a changé). Un échec sera retenté plus tard. */
  function send() {
    var name = get("game-name"), score = best(), key = score + "|" + name;
    if (sending || !name || !score || get("game-sent") === key) return;
    sending = true;
    call(ENDPOINT, { method: "POST", body: JSON.stringify({ id: id, name: name, score: score }) })
      .then(function () { set("game-sent", key); sending = false; render(); send(); })
      .catch(function () { failed = true; sending = false; render(); });
  }

  if (!ENDPOINT) return;

  window.dinoScore = function (score) {
    if (score > best()) set("game-record", score);
    if (!get("game-name") && !input.value) input.value = get("wedding-guest-name").slice(0, 24);
    board.hidden = false;
    render();
    send();
  };

  // Le classement ne s'affiche qu'à l'écran « game over ».
  window.dinoPlaying = function () { board.hidden = true; };

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var name = input.value.trim();
    if (!name) { input.focus(); return; }
    set("game-name", name);
    input.blur();
    render();
    send();
  });
  who.querySelector("button").addEventListener("click", function () {
    input.value = get("game-name");
    set("game-name", "");
    render();
    input.focus();
  });

  call(ENDPOINT + "?id=" + encodeURIComponent(id))
    .then(function () { render(); send(); })
    .catch(function () { failed = true; render(); });
})();
