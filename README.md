# Bérénice & Marc — site de mariage

Site statique pour le mariage du 10 juillet 2027
au Château du Mezo, Golfe du Morbihan.

Domaine : **marcetberenice.fr**

## Structure

| Fichier | Rôle |
|---|---|
| `index.html` | Structure de la page (FR par défaut) |
| `styles.css` | Thème visuel (palette issue de la charte) |
| `script.js` | Traductions FR/EN, compte à rebours |
| `apps-script/sync_form.gs` | Copie du script Google Apps Script qui reçoit les réponses |
| `CNAME` | Domaine personnalisé pour GitHub Pages |
| `.nojekyll` | Empêche Jekyll de traiter le site |

## Modifier le contenu

- **Textes** : tout est centralisé dans l'objet `I18N` en haut de `script.js`
  (deux langues : `fr` et `en`). Les clés correspondent aux attributs
  `data-i18n` dans `index.html`.
- **Date du compte à rebours** : variable `WEDDING_DATE` dans `script.js`.
- **Palette** : variables CSS dans le bloc `:root` de `styles.css`.
- **Formulaire RSVP** : dernière section de la page (`#formulaire` dans
  `index.html`). Le comportement et les textes FR/EN sont dans `rsvp.js`, le style
  à la fin de `styles.css`. Les réponses sont envoyées à un Google Sheet
  par un script Google Apps Script (adresse : `ENDPOINT` dans `rsvp.js`).
  `apps-script/sync_form.gs` en est une copie : la modifier ici ne change rien en
  ligne, il faut coller le code dans Apps Script puis déployer une nouvelle version.
  L'ancienne adresse `/form/` redirige vers `/#formulaire`.
- **Cagnotte** : lien OnParticipe dans `index.html`.
