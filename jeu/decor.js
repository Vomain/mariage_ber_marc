/* Décor du petit jeu (Bretagne et mariage). Purement visuel : les zones de collision et la physique
   restent celles du jeu de Chrome, dans dino.js. Chaque image : [x, y, largeur, hauteur, origine x, origine y]. */
(function () {
  "use strict";
  var MAP = {"corps_a": [269, 134, 68, 60, 14, 8], "corps_b": [338, 134, 68, 60, 14, 8], "corps_saut": [407, 134, 68, 60, 14, 8], "corps_perdu": [476, 134, 68, 60, 14, 8], "corps_duck0": [53, 197, 86, 34, 12, -18], "corps_duck1": [140, 197, 86, 34, 12, -18], "voile0": [0, 134, 56, 62, 28, 16], "voile_duck0": [264, 197, 66, 30, 20, -2], "voile1": [57, 134, 56, 62, 28, 16], "voile_duck1": [331, 197, 66, 30, 20, -2], "voile2": [114, 134, 56, 62, 28, 16], "voile_duck2": [398, 197, 66, 30, 20, -2], "voile3": [171, 134, 56, 62, 28, 16], "voile_duck3": [465, 197, 66, 30, 20, -2], "voile_saut": [0, 0, 54, 66, 26, 16], "voile_chute": [545, 134, 66, 50, 38, 24], "voile_perdu": [228, 134, 40, 62, 12, 14], "couronne": [652, 234, 30, 14, 14, 0], "grand0": [689, 134, 52, 36, 26, 34], "petit0": [653, 197, 36, 24, 18, 22], "grand1": [742, 134, 52, 36, 26, 34], "petit1": [690, 197, 36, 24, 18, 22], "grand2": [0, 197, 52, 36, 26, 34], "petit2": [727, 197, 36, 24, 18, 22], "goeland0": [55, 0, 76, 66, 2, 28], "goeland1": [612, 134, 76, 44, 2, -2], "nuage": [0, 234, 50, 20, 6, 15], "fond": [0, 67, 800, 66, 0, 0], "sol": [51, 234, 600, 18, 0, 6], "chiffres": [0, 255, 120, 13, 0, 0], "gameover": [121, 255, 191, 11, 0, 0], "rejouer": [227, 197, 36, 32, 0, 0], "lampions": [532, 197, 120, 28, 0, 0], "lune": [764, 197, 24, 24, 0, 0]};
  var day = null, night = null;
  var D = window.decor = {
    night: 0, // 0 = jour, 1 = nuit
    load: function (loadImage) {
      return Promise.all([
        loadImage("decor.png?v=3").then(function (i) { day = i; }),
        loadImage("decor-nuit.png?v=3").then(function (i) { night = i; })
      ]);
    },
    /* (x, y) = origine du dessin ; sx, sw = découpe horizontale facultative */
    draw: function (ctx, name, x, y, sx, sw) {
      var m = MAP[name], smooth = ctx.imageSmoothingEnabled;
      sx = sx || 0; sw = sw || m[2];
      ctx.imageSmoothingEnabled = false;
      ctx.drawImage(D.night > .5 ? night : day, m[0] + sx, m[1], sw, m[3], Math.round(x) - m[4], Math.round(y) - m[5], sw, m[3]);
      ctx.imageSmoothingEnabled = smooth;
    },
    /* Bande qui se répète et défile */
    strip: function (ctx, name, shift, y, width) {
      var w = MAP[name][2], x = -(Math.floor(shift) % w);
      for (; x < width; x += w) D.draw(ctx, name, x + MAP[name][4], y);
    }
  };
})();
