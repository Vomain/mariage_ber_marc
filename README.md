# Bérénice & Marc — site de mariage

Site statique (HTML/CSS/JS, sans build) pour le mariage du 10 juillet 2027
au Domaine Le Mezo, Golfe du Morbihan.

Domaine : **marcetberenice.fr**

## Structure

| Fichier | Rôle |
|---|---|
| `index.html` | Structure de la page (FR par défaut) |
| `styles.css` | Thème visuel (palette issue de la charte) |
| `script.js` | Traductions FR/EN, compte à rebours |
| `CNAME` | Domaine personnalisé pour GitHub Pages |
| `.nojekyll` | Empêche Jekyll de traiter le site |

## Modifier le contenu

- **Textes** : tout est centralisé dans l'objet `I18N` en haut de `script.js`
  (deux langues : `fr` et `en`). Les clés correspondent aux attributs
  `data-i18n` dans `index.html`.
- **Date du compte à rebours** : variable `WEDDING_DATE` dans `script.js`.
- **Palette** : variables CSS dans le bloc `:root` de `styles.css`.
- **Formulaire RSVP** : intégré à la section « Serez-vous là ? » (`#rsvp` dans
  `index.html`). Le comportement et les textes FR/EN sont dans `rsvp.js`, le style
  à la fin de `styles.css`. C'est une version d'essai : rien n'est encore envoyé.
  L'ancienne adresse `/form/` redirige vers `/#rsvp`.
- **Cagnotte** : le lien OnParticipe est un lien provisoire (`https://www.onparticipe.fr`) dans `index.html`.

## Points à compléter plus tard

- [ ] Date limite RSVP
- [ ] Liens Google Form (RSVP + hébergement)
- [ ] Lien de la cagnotte OnParticipe
- [ ] Horaires du programme
- [ ] Photos réelles (actuellement des emplacements)
- [ ] Adresse email de contact
- [ ] Détails par hébergement (fenêtre ouverte au clic sur une carte) : à compléter dans `STAY` et `I18N`
      (section « Comment venir ») semble inutile et ambiguë, le domaine pouvant accueillir tout le monde

## Déploiement

Hébergé via **GitHub Pages**. Le domaine `marcetberenice.fr` est déclaré
dans `CNAME`. Les DNS sont gérés côté IONOS (voir les instructions fournies
séparément).

## Illustrations du faire-part

`img/faire-part/` contient les dessins du faire-part, détourés (fond transparent, WebP).
Utilisés : branches (RSVP), maison (Où dormir), porte (Contact), bateau (À visiter), icônes de voyage (Cadeaux), pousses (FAQ), lettrage des noms (pied de page).
Disponibles mais pas encore placés : escalier, arbre, cocktails, brin.

## Police Tall Films
`fonts/TallFilmsExpanded.woff` : Tall Films Expanded (Graham Meade), licence « usage personnel » fournie par l'utilisateur. Utilisée pour les titres de section (h2). Pour un usage commercial, contacter l'auteur.
