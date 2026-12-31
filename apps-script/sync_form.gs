/** Réponses RSVP – Bérénice & Marc */
const NOTIFY_EMAIL = 'contact@marcetberenice.fr';      // facultatif : votre adresse pour être prévenu à chaque réponse
const SHEET_RESPONSES = 'Réponses'; // une ligne par réponse
const SHEET_GUESTS = 'Invités';     // une ligne par personne
const SHEET_ROOMING = 'Rooming';   // une ligne par chambre, mêmes colonnes que le fichier du Mezo (rempli tout seul)
const HEAD_BEDS = ['Quantité', 'Lits supp.', 'Lits bébé', 'Type de lit']; // quantité : chambres, lits (lofts) ou yourtes
const OLD_BEDS = ['Chambres (lits, yourtes)', 'Lits supplémentaires']; // anciens titres, renommés tout seuls
const HEAD_RESPONSES = ['Date', 'Présence', 'E-mail', 'Téléphone', 'Hébergement', ...HEAD_BEDS, 'Adultes', 'Enfants', 'Invités', 'Mot pour les mariés', 'Mot pour Marc', 'Langue', 'Statut'];
const HEAD_GUESTS = ['Date', 'E-mail', 'Nom', 'Type', 'Âge', 'Cérémonie', 'Cocktail', 'Dîner & soirée', 'Brunch', 'Régime', 'Allergies / précisions', 'Statut'];
const REPLACED = 'Remplacée';

// À lancer une fois à la main : crée les deux onglets et demande les autorisations
function setup() {
  sheet_(SHEET_RESPONSES, HEAD_RESPONSES);
  sheet_(SHEET_GUESTS, HEAD_GUESTS);
  rooming();
}

// ajoute un menu « Mariage » dans le Sheet
function onOpen() {
  SpreadsheetApp.getUi().createMenu('Mariage').addItem('Mettre à jour le Rooming', 'rooming').addToUi();
}

function sheet_(name, head) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sh = ss.getSheetByName(name) || ss.insertSheet(name);
  if (sh.getLastRow() === 0) {
    sh.appendRow(head);
    sh.setFrozenRows(1);
    sh.getRange(1, 1, 1, head.length).setFontWeight('bold');
  }
  if (name === SHEET_RESPONSES) addBeds_(sh);
  // ajoute la colonne « Statut » aux onglets déjà existants
  sh.getRange(1, head.length).setValue(head[head.length - 1]).setFontWeight('bold');
  return sh;
}

// ajoute une seule fois les colonnes quantité et lits, juste après « Hébergement »
function addBeds_(sh) {
  const head = sh.getRange(1, 1, 1, sh.getLastColumn()).getValues()[0];
  OLD_BEDS.forEach((old, i) => {
    const c = head.indexOf(old);
    if (c !== -1) { sh.getRange(1, c + 1).setValue(HEAD_BEDS[i]); head[c] = HEAD_BEDS[i]; }
  });
  if (head.indexOf(HEAD_BEDS[0]) !== -1) return;
  const at = head.indexOf('Hébergement') + 1;
  if (!at) throw new Error('Colonne « Hébergement » introuvable');
  sh.insertColumnsAfter(at, HEAD_BEDS.length);
  sh.getRange(1, at + 1, 1, HEAD_BEDS.length).setValues([HEAD_BEDS]).setFontWeight('bold');
  sh.setColumnWidths(at + 1, HEAD_BEDS.length, 90);
}

// marque « Remplacée » les lignes déjà présentes pour cet e-mail ; renvoie leur nombre
function replace_(sh, emailCol, statusCol, email, lastRow) {
  if (lastRow < 2) return 0;
  const key = email.toLowerCase();
  const values = sh.getRange(2, emailCol, lastRow - 1, 1).getValues();
  let n = 0;
  values.forEach((v, i) => {
    if (String(v[0]).trim().toLowerCase() === key) {
      sh.getRange(i + 2, statusCol).setValue(REPLACED);
      n++;
    }
  });
  return n;
}

function clean_(v, max) { return String(v == null ? '' : v).trim().slice(0, max || 200); }
// empêche qu'un texte commençant par = + - @ soit pris pour une formule
function safe_(v, max) { const s = clean_(v, max || 1000); return /^[=+\-@]/.test(s) ? ' ' + s : s; }
// nombre entier entre 0 et 20, vide si non précisé
function num_(v) { return v === '' || v == null || isNaN(v) ? '' : Math.min(20, Math.max(0, Math.floor(Number(v)))); }
function yn_(b) { return b ? 'Oui' : 'Non'; }
function json_(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }

function doGet() { return ContentService.createTextOutput('OK'); }

function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(20000);
    const d = JSON.parse(e.postData.contents);
    if (d.website) return json_({ ok: true }); // piège à robots : champ caché rempli = on ignore

    const email = clean_(d.email, 120);
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return json_({ ok: false, error: 'email' });

    const people = (Array.isArray(d.people) ? d.people : []).slice(0, 15);
    if (!people.length) return json_({ ok: false, error: 'people' });

    const now = new Date();
    const coming = d.venue === 'oui';
    const adults = people.filter(p => p.type !== 'child').length;
    const children = people.length - adults;

    const r = sheet_(SHEET_RESPONSES, HEAD_RESPONSES);
    const g = sheet_(SHEET_GUESTS, HEAD_GUESTS);
    const lastR = r.getLastRow();
    const lastG = g.getLastRow();

    r.appendRow([
      now, coming ? 'Oui' : 'Non', safe_(email, 120), d.phone ? "'" + clean_(d.phone, 30) : '', safe_(d.lodging, 100),
      num_(d.rooms), num_(d.extraBeds), num_(d.babyBeds),
      safe_(d.bedType, 30), adults, children, safe_(people.map(p => clean_(p.name, 80)).join(', ')),
      safe_(d.messageB), safe_(d.messageM), safe_(d.lang, 5), ''
    ]);

    const rows = people.map(p => {
      const ev = p.events || {};
      return [now, safe_(email, 120), safe_(p.name, 80), p.type === 'child' ? 'Enfant' : 'Adulte', safe_(p.age, 3),
        yn_(ev.ceremony), yn_(ev.cocktail), yn_(ev.dinner), yn_(ev.brunch), safe_(p.diet, 60), safe_(p.allergies, 200), ''];
    });
    g.getRange(lastG + 1, 1, rows.length, HEAD_GUESTS.length).setValues(rows);

    // on ne marque les anciennes lignes qu'une fois la nouvelle réponse écrite
    const replaced = replace_(r, 3, HEAD_RESPONSES.length, email, lastR);
    replace_(g, 2, HEAD_GUESTS.length, email, lastG);

    // la réponse est déjà enregistrée : un souci dans le Rooming ne doit pas la faire croire perdue
    try { rooming(); } catch (roomErr) { console.error(roomErr); }

    if (NOTIFY_EMAIL) {
      // un échec du mail ne doit pas faire croire à l'invité que sa réponse est perdue
      try {
        MailApp.sendEmail(NOTIFY_EMAIL, (replaced ? 'Réponse modifiée : ' : 'Nouvelle réponse : ') + (coming ? 'présent' : 'absent'),
          people.map(p => clean_(p.name, 80)).join(', ') + '\n' + email + '\nHébergement : ' + (d.rooms ? num_(d.rooms) + ' × ' : '') + clean_(d.lodging, 100)
          + (d.rooms ? '\nLits supplémentaires : ' + (num_(d.extraBeds) || 0) + '\nLits bébé : ' + (num_(d.babyBeds) || 0)
            + '\nType de lit : ' + (clean_(d.bedType, 30) || '-') : ''));
      } catch (mailErr) {
        console.error(mailErr);
      }
    }
    return json_({ ok: true });
  } catch (err) {
    return json_({ ok: false, error: String(err) });
  } finally {
    lock.releaseLock();
  }
}

/* ---------- onglet Rooming ----------
   Colonnes C à U : exactement celles du fichier « ROOMING MARIAGE » du Mezo, à copier-coller telles quelles.
   L'onglet est réécrit à chaque réponse : ne rien y saisir à la main. */
const HEAD_ROOMING = ['Hébergement demandé', 'Chambre du groupe', 'Adultes', 'Enfants (hors bébé)', 'Format chambre', '', 'Nom & prénom', 'Mail', 'Téléphone',
  'Nombre de nuitées', 'Nuitée J-1', 'Nuitée Jour J', 'Nuitée J+1', '', 'Lit supplémentaire', 'Lit bébé', 'Animaux de compagnie', 'Early check-in', 'Late check-out',
  'Petit déjeuner', 'Transfert', 'À vérifier'];
const LODGINGS = { 'Les Farm Houses': 'Farm House', 'Les Yourtes': 'Yourte', 'Les Lofts': 'Loft', 'Les Lodges': 'Lodge' };

function table_(name) {
  const sh = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(name);
  if (!sh || sh.getLastRow() < 2) return [];
  const v = sh.getRange(1, 1, sh.getLastRow(), sh.getLastColumn()).getValues();
  return v.slice(1).map(row => { const o = {}; v[0].forEach((h, i) => { if (h) o[h] = row[i]; }); return o; });
}

function rooming() {
  const guests = table_(SHEET_GUESTS);
  const active = table_(SHEET_RESPONSES).filter(r => r['Présence'] === 'Oui' && r['Statut'] !== REPLACED && LODGINGS[r['Hébergement']]);
  const same = (a, b) => String(a['E-mail']).trim().toLowerCase() === String(b['E-mail']).trim().toLowerCase() && +new Date(a['Date']) === +new Date(b['Date']);
  let rows = [];
  Object.keys(LODGINGS).forEach(type => active.filter(r => r['Hébergement'] === type).forEach(r => {
    rows = rows.concat(rooms_(r, guests.filter(g => same(g, r))));
  }));
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sh = ss.getSheetByName(SHEET_ROOMING) || ss.insertSheet(SHEET_ROOMING);
  const w = HEAD_ROOMING.length;
  if (sh.getLastRow()) sh.getRange(1, 1, sh.getLastRow(), Math.max(w, sh.getLastColumn())).clearContent();
  sh.getRange(1, 1, 1, w).setValues([HEAD_ROOMING]).setFontWeight('bold').setWrap(true).setBackground('#26385c').setFontColor('#ffffff');
  sh.setFrozenRows(1);
  if (rows.length) sh.getRange(2, 1, rows.length, w).setValues(rows);
}

// répartit un groupe dans ses chambres : une ligne par chambre (par lit dans les lofts)
function rooms_(r, guests) {
  const type = LODGINGS[r['Hébergement']], loft = type === 'Loft', yurt = type === 'Yourte';
  const asked = Number(r[HEAD_BEDS[0]]) || 0, notes = [];
  if (!asked) notes.push('Nombre de chambres non précisé');
  const n = Math.max(1, asked) * (yurt ? 2 : 1), cap = loft ? 1 : 2;
  const babyBeds = Number(r[HEAD_BEDS[2]]) || 0;
  let extra = Number(r[HEAD_BEDS[1]]) || 0;
  const name = g => String(g['Nom']).trim();
  const adults = guests.filter(g => g['Type'] !== 'Enfant');
  // les bébés sont les plus jeunes enfants, un par lit bébé demandé
  const kids = guests.filter(g => g['Type'] === 'Enfant').sort((a, b) => (Number(a['Âge']) || 0) - (Number(b['Âge']) || 0));
  const babies = kids.slice(0, babyBeds), others = kids.slice(babyBeds);
  if (babyBeds > babies.length) notes.push('Plus de lits bébé que d’enfants');

  const list = Array.from({ length: n }, () => ({ a: [], k: [], b: [], extra: 0 }));
  // les couples restent ensemble (adultes deux par deux, dans l'ordre du formulaire), sans laisser vide une chambre demandée
  const queue = adults.slice(), full = c => c.a.length + c.k.length >= cap + c.extra;
  list.forEach((c, i) => {
    const keep = yurt ? 0 : Math.max(0, n - i - 1 - others.length); // adultes à garder pour les chambres suivantes
    c.a = queue.splice(0, Math.min(cap, Math.max(1, queue.length - keep)));
  });
  // un adulte de trop prend un lit supplémentaire s'il y en a
  while (queue.length && extra) { const c = list.find(x => !x.extra) || list[0]; c.extra++; extra--; c.a.push(queue.shift()); }
  let left = queue.length;
  if (left) list[0].a = list[0].a.concat(queue);
  others.forEach(k => {
    let c = list.find(x => x.a.length && !full(x)) || list.find(x => !full(x));
    if (!c && extra) { c = list.find(x => !x.extra) || list[0]; c.extra++; extra--; }
    if (!c) { c = list[0]; left++; }
    c.k.push(k);
  });
  while (extra > 0) { const c = list.find(x => !x.extra) || list[0]; c.extra++; extra--; }
  babies.forEach((b, i) => list[i % list.filter(x => x.a.length).length || 0].b.push(b));
  if (left) notes.push('Trop de monde pour le nombre de chambres');

  const bed = String(r[HEAD_BEDS[3]] || '');
  if (bed === 'Double et twin') notes.push('Lits doubles et séparés : à répartir');
  const used = list.filter(c => !yurt || c.a.length || c.k.length || c.b.length);
  if (used.length > 1 && !loft) notes.push('Répartition proposée, à confirmer');

  return used.map((c, i) => {
    const people = c.a.concat(c.k), alone = people.length === 1, w = [];
    if (!people.length) w.push('Personne dans cette chambre');
    if (yurt && used.length < n && (used.length % 2 === 0 || i === used.length - 1)) w.push('Yourte entière demandée : laisser l’autre chambre libre');
    if (!loft && c.k.length && !c.a.length) w.push('Enfants sans adulte dans cette chambre');
    const format = [alone ? 'Single' : (bed === 'Double et twin' ? 'Double ou twin' : bed)]
      .concat(c.b.length ? [c.b.length > 1 ? c.b.length + ' lits bébé' : 'lit bébé'] : [], c.extra ? [c.extra > 1 ? c.extra + ' lits supplémentaires' : 'lit supplémentaire'] : []).filter(String).join(' + ');
    return [type, used.length > 1 ? (i + 1) + ' sur ' + used.length : '', c.a.length, c.k.length, format, '', safe_(people.concat(c.b).map(name).join(', ')),
      safe_(r['E-mail'], 120), r['Téléphone'] ? "'" + String(r['Téléphone']).trim() : '', 1, '', 1, '', '', // une seule nuit, celle du mariage
      c.extra ? 'OUI' : 'NON', c.b.length ? 'OUI' : 'NON', '', '', '', '', '', notes.concat(w).join(' ; ')];
  });
}

// Test facultatif : ajoute une fausse réponse pour vérifier que tout s'écrit bien
function test() {
  const r = doPost({ postData: { contents: JSON.stringify({
    venue: 'oui', email: 'test@example.com', lodging: 'Les Yourtes', rooms: 1, extraBeds: '', babyBeds: 0, bedType: 'Double',
    people: [{ type: 'adult', name: 'Test Invité', age: '', events: { ceremony: true, cocktail: true, dinner: true, brunch: false }, diet: 'Végétarien', allergies: '' }]
  }) } });
  Logger.log(r.getContent());
}
