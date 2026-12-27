/* Décor du petit jeu (Bretagne et mariage). Purement visuel : les zones de collision et la physique
   restent celles du jeu de Chrome, dans dino.js. Chaque image : [x, y, largeur, hauteur, origine x, origine y]. */
(function () {
  "use strict";
  var MAP = {"corps_a": [269, 134, 68, 60, 14, 8], "corps_b": [338, 134, 68, 60, 14, 8], "corps_saut": [407, 134, 68, 60, 14, 8], "corps_perdu": [476, 134, 68, 60, 14, 8], "corps_duck0": [141, 359, 86, 34, 12, -18], "corps_duck1": [228, 359, 86, 34, 12, -18], "voile0": [0, 134, 56, 62, 28, 16], "voile_duck0": [352, 359, 66, 30, 20, -2], "voile1": [57, 134, 56, 62, 28, 16], "voile_duck1": [419, 359, 66, 30, 20, -2], "voile2": [114, 134, 56, 62, 28, 16], "voile_duck2": [486, 359, 66, 30, 20, -2], "voile3": [171, 134, 56, 62, 28, 16], "voile_duck3": [553, 359, 66, 30, 20, -2], "voile_saut": [0, 0, 54, 66, 26, 16], "voile_chute": [427, 256, 66, 50, 38, 24], "voile_perdu": [228, 134, 40, 62, 12, 14], "couronne": [601, 432, 30, 14, 14, 0], "crepes_g0": [545, 134, 60, 58, 29, 56], "crepes_p0": [571, 256, 46, 43, 22, 41], "crepes_g1": [606, 134, 60, 58, 29, 56], "crepes_p1": [618, 256, 46, 43, 22, 41], "crepes_g2": [667, 134, 60, 58, 29, 56], "crepes_p2": [665, 256, 46, 43, 22, 41], "crepes_g3": [728, 134, 60, 58, 29, 56], "crepes_p3": [712, 256, 46, 43, 22, 41], "crepes_g4": [0, 197, 60, 58, 29, 56], "crepes_p4": [0, 315, 46, 43, 22, 41], "crepes_g5": [61, 197, 60, 58, 29, 56], "crepes_p5": [47, 315, 46, 43, 22, 41], "crepes_g6": [122, 197, 60, 58, 29, 56], "crepes_p6": [94, 315, 46, 43, 22, 41], "crepes_g7": [183, 197, 60, 58, 29, 56], "crepes_p7": [141, 315, 46, 43, 22, 41], "chapeau_crepes_g": [620, 359, 38, 30, 18, 10], "chapeau_crepes_p": [121, 403, 30, 24, 14, 8], "peche_g0": [244, 197, 60, 58, 29, 56], "peche_p0": [188, 315, 46, 43, 22, 41], "peche_g1": [305, 197, 60, 58, 29, 56], "peche_p1": [235, 315, 46, 43, 22, 41], "peche_g2": [366, 197, 60, 58, 29, 56], "peche_p2": [282, 315, 46, 43, 22, 41], "peche_g3": [427, 197, 60, 58, 29, 56], "peche_p3": [329, 315, 46, 43, 22, 41], "peche_g4": [488, 197, 60, 58, 29, 56], "peche_p4": [376, 315, 46, 43, 22, 41], "peche_g5": [549, 197, 60, 58, 29, 56], "peche_p5": [423, 315, 46, 43, 22, 41], "peche_g6": [610, 197, 60, 58, 29, 56], "peche_p6": [470, 315, 46, 43, 22, 41], "peche_g7": [671, 197, 60, 58, 29, 56], "peche_p7": [517, 315, 46, 43, 22, 41], "chapeau_peche_g": [659, 359, 38, 30, 18, 10], "chapeau_peche_p": [152, 403, 30, 24, 14, 8], "sonneur_g0": [732, 197, 60, 58, 29, 56], "sonneur_p0": [564, 315, 46, 43, 22, 41], "sonneur_g1": [0, 256, 60, 58, 29, 56], "sonneur_p1": [611, 315, 46, 43, 22, 41], "sonneur_g2": [61, 256, 60, 58, 29, 56], "sonneur_p2": [658, 315, 46, 43, 22, 41], "sonneur_g3": [122, 256, 60, 58, 29, 56], "sonneur_p3": [705, 315, 46, 43, 22, 41], "sonneur_g4": [183, 256, 60, 58, 29, 56], "sonneur_p4": [752, 315, 46, 43, 22, 41], "sonneur_g5": [244, 256, 60, 58, 29, 56], "sonneur_p5": [0, 359, 46, 43, 22, 41], "sonneur_g6": [305, 256, 60, 58, 29, 56], "sonneur_p6": [47, 359, 46, 43, 22, 41], "sonneur_g7": [366, 256, 60, 58, 29, 56], "sonneur_p7": [94, 359, 46, 43, 22, 41], "chapeau_sonneur_g": [698, 359, 38, 30, 18, 10], "chapeau_sonneur_p": [183, 403, 30, 24, 14, 8], "goeland0": [55, 0, 76, 66, 2, 28], "goeland1": [494, 256, 76, 44, 2, -2], "nuage": [239, 403, 50, 20, 6, 15], "fond": [0, 67, 800, 66, 0, 0], "sol": [0, 432, 600, 18, 0, 6], "chiffres": [632, 432, 120, 13, 0, 0], "gameover": [0, 451, 191, 11, 0, 0], "rejouer": [315, 359, 36, 32, 0, 0], "lampions": [0, 403, 120, 28, 0, 0], "lune": [214, 403, 24, 24, 0, 0]};
  var day = null, night = null;
  var D = window.decor = {
    night: 0, // 0 = jour, 1 = nuit
    load: function (loadImage) {
      return Promise.all([
        loadImage("decor.png?v=4").then(function (i) { day = i; }),
        loadImage("decor-nuit.png?v=4").then(function (i) { night = i; })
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
