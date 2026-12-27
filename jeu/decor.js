/* Décor du petit jeu (Bretagne et mariage). Purement visuel : les zones de collision et la physique
   restent celles du jeu de Chrome, dans dino.js. Chaque image : [x, y, largeur, hauteur, origine x, origine y]. */
(function () {
  "use strict";
  var MAP = {"voile_a": [0, 0, 64, 68, 32, 16], "corps_a": [0, 136, 68, 60, 14, 8], "voile_b": [65, 0, 64, 68, 32, 16], "corps_b": [69, 136, 68, 60, 14, 8], "voile_saut": [130, 0, 64, 68, 32, 16], "corps_saut": [138, 136, 68, 60, 14, 8], "voile_perdu": [195, 0, 64, 68, 32, 16], "corps_perdu": [207, 136, 68, 60, 14, 8], "voile_duck0": [121, 197, 66, 24, 20, -6], "corps_duck0": [512, 136, 86, 34, 12, -18], "voile_duck1": [188, 197, 66, 24, 20, -6], "corps_duck1": [599, 136, 86, 34, 12, -18], "couronne": [601, 226, 30, 14, 14, 0], "grand0": [353, 136, 52, 36, 26, 34], "petit0": [255, 197, 36, 24, 18, 22], "grand1": [406, 136, 52, 36, 26, 34], "petit1": [292, 197, 36, 24, 18, 22], "grand2": [459, 136, 52, 36, 26, 34], "petit2": [329, 197, 36, 24, 18, 22], "goeland0": [260, 0, 76, 66, 2, 28], "goeland1": [276, 136, 76, 44, 2, -2], "nuage": [391, 197, 50, 20, 6, 15], "fond": [0, 69, 800, 66, 0, 0], "sol": [0, 226, 600, 18, 0, 6], "chiffres": [632, 226, 120, 13, 0, 0], "gameover": [0, 245, 191, 11, 0, 0], "rejouer": [686, 136, 36, 32, 0, 0], "lampions": [0, 197, 120, 28, 0, 0], "lune": [366, 197, 24, 24, 0, 0]};
  var day = null, night = null;
  var D = window.decor = {
    night: 0, // 0 = jour, 1 = nuit
    load: function (loadImage) {
      return Promise.all([
        loadImage("decor.png?v=2").then(function (i) { day = i; }),
        loadImage("decor-nuit.png?v=2").then(function (i) { night = i; })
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
