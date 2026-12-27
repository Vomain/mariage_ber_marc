/* Prépare la boîte du jeu puis lance jeu/dino.js. Page /jeu, indépendante du reste du site. */
(function () {
  "use strict";
  var box = document.getElementById("game");
  if (!box) return;
  var stage = box.querySelector(".game__stage"), hint = document.querySelector(".game__hint");

  /* Le jeu est dessiné petit puis agrandi, pour que les têtes se voient bien. */
  /* Il remplit la largeur (tablette, ordinateur) sans dépasser la hauteur de l'écran. */
  var ZOOM = 1.3;
  function zoom() {
    var w = box.clientWidth;
    if (w < 600) return 1.3;
    var visible = window.innerWidth > window.innerHeight ? 500 : 400; // largeur de piste affichée
    return Math.max(1.3, Math.min(w / visible, (window.innerHeight - 190) / 150));
  }
  window.dinoWidth = function () { return Math.min(600, Math.floor(box.clientWidth / ZOOM)); };
  window.dinoRatio = function () { return Math.min(4, Math.ceil((window.devicePixelRatio || 1) * ZOOM)); }; // entier : net, sans bavures
  function place() {
    ZOOM = zoom();
    box.style.height = Math.ceil(150 * ZOOM) + "px";
    var w = window.dinoWidth();
    stage.style.width = w + "px";
    stage.style.transform = "scale(" + ZOOM + ")";
    stage.style.marginLeft = Math.max(0, (box.clientWidth - w * ZOOM) / 2) + "px";
  }
  place();
  window.addEventListener("resize", place);

  /* Têtes : une version en négatif sert pendant le "mode nuit", qui inverse les couleurs. */
  var heads = {};
  window.dinoHead = function (ctx, key, x, y, width, height, centred) {
    var h = heads[key];
    if (!h) return;
    var img = window.Runner.instance_ && window.Runner.instance_.inverted ? h.neg : h.img;
    var w = width || height * h.img.width / h.img.height;
    var ht = height || w * h.img.height / h.img.width;
    ctx.drawImage(img, centred ? x - w / 2 : x, y, w, ht);
  };
  /* Petits cœurs qui s'envolent de Bérénice quand elle perd, en pixel art comme le reste du jeu :
     un « pixel » vaut 2 unités, et les cœurs avancent par à-coups sur cette grille. */
  var hearts = null;
  var SHAPES = [
    [".XX.XX.", "XXXXXXX", "XXXXXXX", ".XXXXX.", "..XXX..", "...X..."],
    [".XX...XX.", "XXXX.XXXX", "XXXXXXXXX", "XXXXXXXXX", ".XXXXXXX.", "..XXXXX..", "...XXX...", "....X...."]
  ];
  function pixelHeart(shape, color) {
    var rects = "";
    shape.forEach(function (row, y) {
      for (var x = 0; x < row.length; x++) if (row[x] === "X") rects += '<rect x="' + x + '" y="' + y + '" width="1" height="1"/>';
    });
    return '<svg viewBox="0 0 ' + shape[0].length + ' ' + shape.length + '" width="100%" height="100%" fill="' + color +
      '" shape-rendering="crispEdges">' + rects + '</svg>';
  }
  function grid(v) { return Math.round(v / 2) * 2; }
  window.dinoLost = function (x, y) {
    window.dinoRestart();
    hearts = document.createElement("div");
    hearts.className = "game__hearts";
    var pinks = ["#ff5c93", "#ff85ad", "#f43f7f", "#ffa6c4"];
    for (var i = 0; i < 16 && Element.prototype.animate; i++) {
      var h = document.createElement("span"), shape = SHAPES[Math.random() < .4 ? 1 : 0];
      var w = shape[0].length * 2, ht = shape.length * 2;
      var dx = (Math.random() - .5) * 36, sway = 4 + Math.random() * 6, rise = 55 + Math.random() * 45;
      h.innerHTML = pixelHeart(shape, pinks[i % pinks.length]);
      h.style.cssText = "left:" + grid(x - w / 2 + (Math.random() - .5) * 30) + "px;top:" + grid(y - ht / 2) + "px;width:" + w + "px;height:" + ht + "px";
      hearts.appendChild(h);
      var frames = [];
      for (var f = 0; f <= 16; f++) {
        var t = f / 16;
        frames.push({
          offset: t, easing: "steps(1, end)",
          opacity: f === 0 || f >= 15 ? 0 : t < .5 ? 1 : t < .7 ? .75 : t < .85 ? .5 : .25,
          transform: "translate(" + grid(dx * t + Math.sin(t * 3 * Math.PI) * sway) + "px," + grid(-rise * t) + "px)"
        });
      }
      var time = { duration: 1300 + Math.random() * 700, delay: i * 90, fill: "both" };
      h.animate(frames, time);
      // Retiré pour de bon à la fin : Safari peut rester figé sur l'avant-dernière image.
      setTimeout(h.remove.bind(h), time.delay + time.duration);
    }
    stage.appendChild(hearts);
  };
  window.dinoRestart = function () {
    if (hearts) hearts.remove();
    hearts = null;
  };
  function loadHead(key) {
    return loadImage(key + ".webp").then(function (img) {
      var neg = document.createElement("canvas"), c;
      neg.width = img.width; neg.height = img.height;
      c = neg.getContext("2d");
      c.drawImage(img, 0, 0);
      var d;
      try { d = c.getImageData(0, 0, neg.width, neg.height); } catch (e) { heads[key] = { img: img, neg: img }; return; }
      var p = d.data;
      for (var i = 0; i < p.length; i += 4) { p[i] = 255 - p[i]; p[i + 1] = 255 - p[i + 1]; p[i + 2] = 255 - p[i + 2]; }
      c.putImageData(d, 0, 0);
      heads[key] = { img: img, neg: neg };
    });
  }
  function loadImage(src, id) {
    return new Promise(function (ok, ko) {
      var i = new Image();
      if (id) { i.id = id; i.hidden = true; document.body.appendChild(i); }
      i.onload = function () { ok(i); };
      i.onerror = ko;
      i.src = src;
    });
  }
  function loadScript(src) {
    return new Promise(function (ok, ko) {
      var s = document.createElement("script");
      s.src = src; s.onload = ok; s.onerror = ko;
      document.body.appendChild(s);
    });
  }

  var hd = window.devicePixelRatio > 1 ? "2x" : "1x";
  Promise.all([
    loadImage("sprite-" + hd + ".png", "offline-resources-" + hd),
    loadScript("sons.js?v=1"),
    loadScript("dino.js?v=10")
  ].concat(["course1", "course2", "saut", "perdu", "m1", "m2", "m3", "m4", "m5"].map(loadHead))).then(start);

  function start() {
    var t = document.createElement("template");
    t.id = "audio-resources";
    Object.keys(window.dinoSounds).forEach(function (id) {
      var a = document.createElement("audio");
      a.id = id; a.src = window.dinoSounds[id];
      t.content.appendChild(a);
    });
    document.body.appendChild(t);

    var runner = new window.Runner("#game .game__stage");
    box.classList.add("is-ready");

    /* Premier lancement sur écran tactile : un vrai appui, pas un doigt qui fait défiler. */
    stage.addEventListener("click", function () {
      stage.focus({ preventScroll: true });
      if (!runner.activated && !runner.playing && "ontouchstart" in window) {
        var e = { type: "touchstart", synthetic: true, target: stage, preventDefault: function () {} };
        runner.onKeyDown(e);
        runner.tRex.endJump();
      }
    });
    stage.addEventListener("mousedown", function () { stage.focus({ preventScroll: true }); hint.style.visibility = "hidden"; }, true);
    stage.addEventListener("keydown", function (e) { if (e.keyCode === 32 || e.keyCode === 38) hint.style.visibility = "hidden"; });
    stage.addEventListener("click", function () { hint.style.visibility = "hidden"; });

    /* Pause quand le jeu sort de l'écran. */
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (es) {
        if (!es[es.length - 1].isIntersecting) { if (runner.playing) runner.stop(); }
        else if (runner.paused && runner.activated && !runner.crashed) { runner.tRex.reset(); runner.play(); }
      }).observe(box);
    }
  }
})();
