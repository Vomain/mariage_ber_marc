/* =========================================================
   Bérénice & Marc — site logic
   - i18n FR (default) / EN toggle, persisted in localStorage
   - live countdown to the wedding
   ========================================================= */

(function () {
  "use strict";

  /* ---------- config ---------- */
  // Change this single line when the real date/time is confirmed.
  var WEDDING_DATE = new Date("2027-07-10T16:30:00+02:00");

  /* ---------- translations ---------- */
  var I18N = {
    fr: {
      "nav.place": "Lieu &amp; date",
      "nav.programme": "Programme",
      "nav.stay": "Dormir",
      "nav.venue": "Venir",
      "nav.contact": "Contact",
      "nav.visit": "Visiter",
      "nav.gifts": "Cadeaux",
      "nav.faq": "Contact",
      "nav.rsvp": "RSVP",

      "hero.date": "10 juillet 2027",
      "hero.venue": "Château du Mezo",
      "hero.region": "Golfe du Morbihan",

      "countdown.days": "jours",
      "countdown.hours": "heures",
      "countdown.mins": "minutes",
      "countdown.secs": "secondes",

      "rsvp.title": "Serez-vous là ?",
      "rsvp.lead": "Merci de nous confirmer votre présence en remplissant le formulaire ci-dessous avant le <strong>14 février 2027</strong>.",
      "rsvp.stay": "<span class=\"phrase\">Vous pourrez également y choisir votre hébergement</span> <span class=\"phrase\">(plus d’informations dans la section <a href=\"#dormir\">découvrir les hébergements</a>).</span>",
      "rsvp.cta": "Remplir le formulaire",
      "form.title": "Serez-vous présents ?",
      "form.deadline": "Merci de répondre avant le <strong>14 février 2027</strong>.",

      "place.title": "Lieu &amp; date",
      "place.intro": "Le 10 juillet 2027, nous vous donnons rendez-vous au Château du Mezo, au cœur du Parc Naturel Régional du Golfe du Morbihan.",
      "place.dateLabel": "Date",
      "place.date": "Samedi 10 juillet 2027",
      "place.venueLabel": "Lieu",
      "place.venue": "Château du Mezo, Golfe du Morbihan, Bretagne",
      "place.timeLabel": "Check-in",
      "place.time": "À partir de 15h. Pour toute arrivée plus tôt, vous pouvez nous contacter.",
      "place.agenda": "Ajouter à l’agenda",
      "place.departLabel": "Retour",
      "place.depart": "Départ le lendemain avant 12h",
      "place.hint": "Les horaires définitifs vous seront confirmés plus tard.",
      "place.caption": "Le Château du Mezo.",
      "visit.caption": "Le Golfe du Morbihan vu du ciel.",

      "programme.title": "Quel est le programme ?",
      "programme.s1": "Cérémonie",
      "programme.s2": "Cocktail",
      "programme.s3": "Dîner &amp; soirée",
      "programme.s4": "Brunch",
      "programme.d1": "Samedi 10 juillet",
      "programme.d2": "Dimanche 11 juillet",
      "dress.tenues": "<h2>Comment s’habiller ?</h2><div class='outfits'><div class='outfit'><span class='timeline__icon'><svg viewBox='0 0 24 24' aria-hidden='true'><path d='M10.4 10.6 4 7.2v9.6l6.4-3.4M13.6 10.6 20 7.2v9.6l-6.4-3.4'/><rect x='10.4' y='9.8' width='3.2' height='4.4' rx='.8'/></svg></span><div><strong>Tenue élégante</strong><em>Samedi, cérémonie et soirée</em></div></div><div class='outfit'><span class='timeline__icon'><svg viewBox='0 0 24 24' aria-hidden='true'><path d='M9 3v3.2L7.8 10h8.4L15 6.2V3M9 6.2c1.8 1.6 4.2 1.6 6 0M7.8 10 4.8 20.5h14.4L16.2 10'/></svg></span><div><strong>Tenue blanche</strong><em>Dimanche, brunch</em></div></div></div>",
      "dress.activites": "<h2>Envie de bouger ?</h2><p>Si vous voulez profiter des activités sportives du Château du Mezo le dimanche (tennis, volley, piscine), n’oubliez pas d’apporter votre maillot et une paire de baskets.</p>",

      "stay.title": "Où dormir ?",
      "stay.intro": "Des hébergements se trouvent sur place, au Château du Mezo.",
      "stay.checkin": "<span class=\"phrase\"><strong>Check-in à partir de 15h, check-out avant 12h.</strong></span> <span class=\"phrase\">Pour toute arrivée plus tôt ou tout départ plus tard, merci de nous contacter.</span>",
      "stay.lodges": "Les Lodges",
      "stay.lodgesDesc": "<span class=\"phrase\">7 lodges</span> <span class=\"phrase\">1 à 7 chambres/lodge</span> <span class=\"phrase\">Environ 70 personnes</span>",
      "stay.lodgesPrice": "<strong>220 €</strong> par chambre et par nuit<small>2 personnes par chambre</small>",
      "stay.farms": "Les Farm Houses",
      "stay.farmsDesc": "<span class=\"phrase\">7 maisons</span> <span class=\"phrase\">2 à 6 chambres/maison</span> <span class=\"phrase\">Environ 84 personnes</span>",
      "stay.farmsPrice": "<strong>180 €</strong> par chambre et par nuit<small>2 personnes par chambre</small>",
      "stay.lofts": "Les Lofts",
      "stay.loftsDesc": "<span class=\"phrase\">3 lofts</span> <span class=\"phrase\">Environ 38 personnes</span>",
      "stay.loftsPrice": "<strong>75 €</strong> par lit et par nuit",
      "stay.yurts": "Les Yourtes",
      "stay.yurtsDesc": "<span class=\"phrase\">10 yourtes</span> <span class=\"phrase\">2 chambres/yourte</span> <span class=\"phrase\">40 personnes</span>",
      "stay.yurtsPrice": "<strong>320 €</strong> par yourte et par nuit<small>jusqu’à 4 personnes</small>",
      "stay.extra": "<strong>En supplément :</strong> il est possible d’ajouter un lit supplémentaire dans les Farm Houses uniquement, draps fournis (50 € par nuit), ou un lit bébé, sans draps (15 € par nuit).",
      "stay.note": "<strong>Important :</strong> merci de ne pas contacter directement le Château du Mezo pour la réservation. Toutes les demandes passent par le formulaire ci-dessous, et nous nous chargeons nous-mêmes de la répartition des hébergements.",
      "stay.cta": "Choisir mon hébergement dans le formulaire",
      "stay.other": "<strong>Vous préférez ne pas dormir sur place ?</strong> Vous pouvez réserver un hôtel ou un Airbnb à proximité : Vannes et Auray sont les villes les plus proches.",
      "stay.more": "Voir le détail →",
      "stay.close": "Fermer",
      "stay.prev": "Photo précédente",
      "stay.next": "Photo suivante",
      "stay.noPhoto": "Les photos arrivent bientôt.",

      "venue.title": "Comment venir ?",
      "venue.train": "En train",
      "venue.trainBody": "Depuis Paris, environ 2h45 en TGV jusqu’à la gare de Vannes puis 15 minutes de voiture jusqu’au château.",
      "venue.car": "En voiture",
      "venue.carBody": "De Paris, comptez environ 4h30 à 5h par l'autoroute. Un parking est disponible sur place.",
      "venue.air": "En avion",
      "venue.airBody": "2 options :<br>- Aéroport de Nantes-Atlantique, puis 1h15 de voiture.<br>- Aéroport de Rennes, puis 1h30 de voiture.",
      "venue.mapLink": "Ouvrir dans Google Maps →",
      "venue.mapSub": "À 10 minutes de Vannes",

      "visit.title": "Que faire dans les environs ?",
      "visit.intro": "<span class=\"phrase\">Vous venez de loin ?</span> <span class=\"phrase\">Voici quelques idées pour profiter du Morbihan autour du mariage.</span> <span class=\"phrase\">Et si vraiment vous le voulez, vous pouvez même aller dans le Finistère !</span>",
      "visit.noPhoto": "[Photo à ajouter]",
      "visit.vannes": "Cité médiévale pleine de charme : remparts, port, ruelles pavées et marché. À 10 minutes du Château du Mezo.",
      "visit.golfe": "Îles et îlots par dizaines, balades en bateau au départ de Vannes. Un paysage unique.",
      "visit.sene": "Marais et réserve naturelle à Séné, petit port et vues sur le Golfe à Arradon. À quelques minutes du Château du Mezo.",
      "visit.trinite": "Grand port de plaisance, à proximité des alignements de menhirs de Carnac.",
      "visit.quiberon": "Côte sauvage et plages, à environ 45 minutes. Idéal pour une journée.",
      "visit.rochefort": "Classé « Plus Beau Village de France », à 40 minutes. Ruelles fleuries et ateliers d'artisans.",


      "gifts.title": "Liste de mariage",
      "gifts.intro": "<span class=\"phrase\">On a hâte de fêter ce moment avec vous !</span> <span class=\"phrase\">Si vous souhaitez participer à notre cagnotte pour nos projets futurs, vous pouvez cliquer sur le lien ci-dessous.</span>",
      "gifts.cagnotteOnline": "Cagnotte en ligne",
      "gifts.cta": "Participer à la cagnotte",
      "gifts.fees": "<strong>À ne pas oublier :</strong> au moment du paiement, cliquez sur « Moduler le montant » pour ne pas payer de frais de commission.",
      "gifts.cagnotteTitle": "Sur place",
      "gifts.cagnotteBody": "Une corbeille sera à votre disposition au Château du Mezo le jour du mariage.",
      "gifts.thanks": "Merci de tout cœur pour votre générosité, et surtout pour votre présence !",

      "faq.title": "Une question ?",
      "faq.q2": "Les enfants sont-ils invités ?",
      "faq.a2": "Oui, les enfants sont les bienvenus. Une baby-sitter sera présente sur place. Merci de nous le préciser dans votre réponse pour que nous puissions tout prévoir.",
      "faq.q3": "Allergies et régimes alimentaires ?",
      "faq.a3": "Indiquez-les dans le formulaire de réponse, le Château du Mezo s'adapte.",
      "faq.q4": "Y a-t-il une navette ?",
      "faq.a4": "Non, il n'y a pas de navettes prévues.",
      "faq.q9": "Y a-t-il un parking disponible sur place ?",
      "faq.a9": "Oui, le Château du Mezo dispose d'un parking spacieux pouvant accueillir jusqu'à 450 véhicules. Des places pour personnes à mobilité réduite sont également disponibles, ainsi que 6 bornes de recharge pour véhicules électriques.",

      "common.photo": "[Photo du château]",
      "footer.date": "10 juillet 2027 · Château du Mezo",
      "footer.tagline": "Au plaisir de vous retrouver en Bretagne",
      "footer.note": "Une question ? Écrivez-nous à <a href=\"mailto:contact@marcetberenice.fr\">contact@marcetberenice.fr</a>",
      "contact.title": "Une question ?",
      "contact.body": "<span class=\"phrase\">Vous ne trouvez pas la réponse ?</span> <span class=\"phrase\">Écrivez-nous, nous vous répondrons avec plaisir.</span>",
      "lang.next": "EN"
    },

    en: {
      "nav.place": "Place &amp; date",
      "nav.programme": "Schedule",
      "nav.stay": "Stay",
      "nav.venue": "Travel",
      "nav.contact": "Contact",
      "nav.visit": "Explore",
      "nav.gifts": "Gifts",
      "nav.faq": "Contact",
      "nav.rsvp": "RSVP",

      "hero.date": "10 July 2027",
      "hero.venue": "Château du Mezo",
      "hero.region": "Gulf of Morbihan",

      "countdown.days": "days",
      "countdown.hours": "hours",
      "countdown.mins": "minutes",
      "countdown.secs": "seconds",

      "rsvp.title": "Will you be there?",
      "rsvp.lead": "Please confirm your attendance by filling in the form below before <strong>14 February 2027</strong>.",
      "rsvp.stay": "<span class=\"phrase\">You can also choose your accommodation there</span> <span class=\"phrase\">(more information in the <a href=\"#dormir\">accommodation</a> section).</span>",
      "rsvp.cta": "Fill in the form",
      "form.title": "Will you be joining us?",
      "form.deadline": "Please reply before <strong>14 February 2027</strong>.",

      "place.title": "Place &amp; date",
      "place.intro": "On 10 July 2027, join us at Château du Mezo, in the heart of the Gulf of Morbihan Regional Nature Park.",
      "place.dateLabel": "Date",
      "place.date": "Saturday 10 July 2027",
      "place.venueLabel": "Venue",
      "place.venue": "Château du Mezo, Gulf of Morbihan, Brittany",
      "place.timeLabel": "Check-in",
      "place.time": "From 3:00 pm. If you would like to arrive earlier, feel free to contact us.",
      "place.agenda": "Add to calendar",
      "place.departLabel": "Departure",
      "place.depart": "Departure the next day before noon",
      "place.hint": "Final times will be confirmed later.",
      "place.caption": "The Château du Mezo.",
      "visit.caption": "The Gulf of Morbihan from the air.",

      "programme.title": "What's the schedule?",
      "programme.s1": "Ceremony",
      "programme.s2": "Cocktail",
      "programme.s3": "Dinner &amp; party",
      "programme.s4": "Brunch",
      "programme.d1": "Saturday 10 July",
      "programme.d2": "Sunday 11 July",
      "dress.tenues": "<h2>What to wear?</h2><div class='outfits'><div class='outfit'><span class='timeline__icon'><svg viewBox='0 0 24 24' aria-hidden='true'><path d='M10.4 10.6 4 7.2v9.6l6.4-3.4M13.6 10.6 20 7.2v9.6l-6.4-3.4'/><rect x='10.4' y='9.8' width='3.2' height='4.4' rx='.8'/></svg></span><div><strong>Elegant attire</strong><em>Saturday, ceremony and party</em></div></div><div class='outfit'><span class='timeline__icon'><svg viewBox='0 0 24 24' aria-hidden='true'><path d='M9 3v3.2L7.8 10h8.4L15 6.2V3M9 6.2c1.8 1.6 4.2 1.6 6 0M7.8 10 4.8 20.5h14.4L16.2 10'/></svg></span><div><strong>All white</strong><em>Sunday, brunch</em></div></div></div>",
      "dress.activites": "<h2>Feeling active?</h2><p>If you want to enjoy the sports activities at the Château du Mezo on Sunday (tennis, volleyball, swimming pool), remember to bring your swimsuit and a pair of sneakers.</p>",

      "stay.title": "Where to stay?",
      "stay.intro": "Accommodation is available on site, at the Château du Mezo.",
      "stay.checkin": "<span class=\"phrase\"><strong>Check-in from 3:00 pm, check-out before noon.</strong></span> <span class=\"phrase\">If you would like to arrive earlier or leave later, please contact us.</span>",
      "stay.lodges": "The Lodges",
      "stay.lodgesDesc": "<span class=\"phrase\">7 lodges</span> <span class=\"phrase\">1 to 7 rooms/lodge</span> <span class=\"phrase\">About 70 people</span>",
      "stay.lodgesPrice": "<strong>€220</strong> per room, per night<small>2 people per room</small>",
      "stay.farms": "The Farm Houses",
      "stay.farmsDesc": "<span class=\"phrase\">7 houses</span> <span class=\"phrase\">2 to 6 rooms/house</span> <span class=\"phrase\">About 84 people</span>",
      "stay.farmsPrice": "<strong>€180</strong> per room, per night<small>2 people per room</small>",
      "stay.lofts": "The Lofts",
      "stay.loftsDesc": "<span class=\"phrase\">3 lofts</span> <span class=\"phrase\">About 38 people</span>",
      "stay.loftsPrice": "<strong>€75</strong> per bed, per night",
      "stay.yurts": "The Yurts",
      "stay.yurtsDesc": "<span class=\"phrase\">10 yurts</span> <span class=\"phrase\">2 rooms/yurt</span> <span class=\"phrase\">40 people</span>",
      "stay.yurtsPrice": "<strong>€320</strong> per yurt, per night<small>up to 4 people</small>",
      "stay.extra": "<strong>Extras:</strong> you can add an extra bed in the Farm Houses only, sheets included (€50 per night), or a baby cot, without sheets (€15 per night).",
      "stay.note": "<strong>Important:</strong> please do not contact the Château du Mezo directly for bookings. All requests go through the form below, and we handle the room assignments ourselves.",
      "stay.cta": "Choose my accommodation in the form",
      "stay.other": "<strong>Prefer not to stay on site?</strong> You can book a hotel or an Airbnb nearby: Vannes and Auray are the closest towns.",
      "stay.more": "See details →",
      "stay.close": "Close",
      "stay.prev": "Previous photo",
      "stay.next": "Next photo",
      "stay.noPhoto": "Photos coming soon.",

      "venue.title": "How to get there?",
      "venue.train": "By train",
      "venue.trainBody": "From Paris, about 2h45 by TGV to Vannes station, then a 15-minute drive to the château.",
      "venue.car": "By car",
      "venue.carBody": "From Paris, allow about 4h30 to 5h via the motorway. Parking is available on site.",
      "venue.air": "By plane",
      "venue.airBody": "2 options:<br>- Nantes-Atlantique airport, then a 1h15 drive.<br>- Rennes airport, then a 1h30 drive.",
      "venue.mapLink": "Open in Google Maps →",
      "venue.mapSub": "10 minutes from Vannes",

      "visit.title": "What to do nearby?",
      "visit.intro": "<span class=\"phrase\">Coming from far away?</span> <span class=\"phrase\">Here are a few ideas to enjoy Morbihan around the wedding.</span> <span class=\"phrase\">And if you really want to, you can even go to Finistère!</span>",
      "visit.noPhoto": "[Photo to add]",
      "visit.vannes": "A charming medieval town: ramparts, harbour, cobbled lanes and a market. 10 minutes from the Château du Mezo.",
      "visit.golfe": "Dozens of islands and islets, boat trips from Vannes. A unique landscape.",
      "visit.sene": "Marshes and nature reserve at Séné, a small harbour and views over the Gulf at Arradon. A few minutes from the Château du Mezo.",
      "visit.trinite": "A large marina, close to the Carnac standing stones.",
      "visit.quiberon": "Wild coast and beaches, about 45 minutes away. Ideal for a day out.",
      "visit.rochefort": "Listed among the « Most Beautiful Villages of France », 40 minutes away. Flowered lanes and artisan workshops.",


      "gifts.title": "Wedding list",
      "gifts.intro": "<span class=\"phrase\">We can't wait to celebrate this moment with you!</span> <span class=\"phrase\">If you would like to contribute to our fund for our future projects, please use the link below.</span>",
      "gifts.cagnotteOnline": "Online fund",
      "gifts.cta": "Contribute to the fund",
      "gifts.fees": "<strong>Please remember:</strong> at checkout, click on “Moduler le montant” (adjust the amount) so you don't pay any commission fee.",
      "gifts.cagnotteTitle": "On site",
      "gifts.cagnotteBody": "A card box will be available at the Château du Mezo on the wedding day.",
      "gifts.thanks": "Thank you from the bottom of our hearts for your generosity, and above all for being there!",

      "faq.title": "Any questions?",
      "faq.q2": "Are children invited?",
      "faq.a2": "Yes, children are welcome. A babysitter will be on site. Please let us know in your reply so we can plan accordingly.",
      "faq.q3": "Allergies and dietary requirements?",
      "faq.a3": "Mention them in the reply form — the Château du Mezo adapts.",
      "faq.q4": "Is there a shuttle?",
      "faq.a4": "No, there are no shuttles planned.",
      "faq.q9": "Is there parking on site?",
      "faq.a9": "Yes, the Château du Mezo has a spacious car park for up to 450 vehicles. Spaces for people with reduced mobility are also available, along with 6 charging points for electric vehicles.",

      "common.photo": "[Venue photo]",
      "footer.date": "10 July 2027 · Château du Mezo",
      "footer.tagline": "Looking forward to seeing you in Brittany",
      "footer.note": "Any questions? Write to us at <a href=\"mailto:contact@marcetberenice.fr\">contact@marcetberenice.fr</a>",
      "contact.title": "Any questions?",
      "contact.body": "<span class=\"phrase\">Can't find the answer?</span> <span class=\"phrase\">Write to us, we will be happy to help.</span>",
      "lang.next": "FR"
    }
  };

  /* ---------- flags for the language button (shows the language you switch TO) ---------- */
  var FLAGS = {
    fr: '<svg viewBox="0 0 3 2" width="26" height="17" aria-hidden="true"><rect width="1" height="2" fill="#2b4a9b"/><rect x="1" width="1" height="2" fill="#fff"/><rect x="2" width="1" height="2" fill="#d6342c"/></svg>',
    en: '<svg viewBox="0 0 60 40" width="26" height="17" aria-hidden="true"><rect width="60" height="40" fill="#233a7d"/><path d="M0 0L60 40M60 0L0 40" stroke="#fff" stroke-width="8"/><path d="M0 0L60 40M60 0L0 40" stroke="#d6342c" stroke-width="3"/><path d="M30 0V40M0 20H60" stroke="#fff" stroke-width="13"/><path d="M30 0V40M0 20H60" stroke="#d6342c" stroke-width="8"/></svg>'
  };

  /* ---------- i18n ---------- */
  function applyLang(lang) {
    var dict = I18N[lang] || I18N.fr;
    document.documentElement.lang = lang;

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var key = el.getAttribute("data-i18n");
      if (Object.prototype.hasOwnProperty.call(dict, key)) {
        el.innerHTML = dict[key];
      }
    });

    var toggle = document.getElementById("langToggle");
    if (toggle) {
      toggle.innerHTML = FLAGS[lang === "fr" ? "en" : "fr"];
      toggle.setAttribute("aria-label", lang === "fr" ? "Switch to English" : "Passer en français");
      toggle.setAttribute("title", lang === "fr" ? "English" : "Français");
    }

    try { localStorage.setItem("wedding-lang", lang); } catch (e) {}
    document.dispatchEvent(new CustomEvent("langchange", { detail: lang }));
  }

  function initLang() {
    var saved = null;
    try { saved = localStorage.getItem("wedding-lang"); } catch (e) {}
    // Default French; honour an explicit ?lang=en override.
    var params = new URLSearchParams(window.location.search);
    var lang = params.get("lang") || saved || "fr";
    if (lang !== "fr" && lang !== "en") lang = "fr";
    applyLang(lang);

    document.getElementById("langToggle").addEventListener("click", function () {
      var current = document.documentElement.lang === "en" ? "en" : "fr";
      applyLang(current === "fr" ? "en" : "fr");
    });
  }

  /* ---------- countdown ---------- */
  function initCountdown() {
    var elDays = document.getElementById("cd-days");
    var elHours = document.getElementById("cd-hours");
    var elMins = document.getElementById("cd-mins");
    var elSecs = document.getElementById("cd-secs");
    if (!elDays) return;

    function pad(n) { return (n < 10 ? "0" : "") + n; }

    function tick() {
      var now = Date.now();
      var diff = WEDDING_DATE.getTime() - now;

      if (diff <= 0) {
        elDays.textContent = "0";
        elHours.textContent = "00";
        elMins.textContent = "00";
        elSecs.textContent = "00";
        clearInterval(timer);
        return;
      }

      var s = Math.floor(diff / 1000);
      var days = Math.floor(s / 86400);
      var hours = Math.floor((s % 86400) / 3600);
      var mins = Math.floor((s % 3600) / 60);
      var secs = s % 60;

      elDays.textContent = days;
      elHours.textContent = pad(hours);
      elMins.textContent = pad(mins);
      elSecs.textContent = pad(secs);
    }

    tick();
    var timer = setInterval(tick, 1000);
  }

  /* ---------- accommodation: detail window with photos ---------- */
  // Up to 4 photos per type are shown in a grid (files go in img/stay/).
  var STAY = {
    lodges: { title: "stay.lodges", price: "stay.lodgesPrice", photos: [
        { src: "img/stay/lodges-exterieur.webp", alt: "Un lodge en bois sombre sur sa butte, entouré de pins et de chênes." },
        { src: "img/stay/lodges-facade.webp", alt: "Un lodge en bois sombre à toit végétalisé, avec sa grande baie vitrée." },
        { src: "img/stay/lodges-salon.webp", alt: "Le salon d'un lodge : fauteuil, poêle à bois et plantes." },
        { src: "img/stay/lodges-bain.webp", alt: "Le bain nordique en bois au milieu de la forêt." }
      ] },
    farms:  { title: "stay.farms", price: "stay.farmsPrice", photos: [
        { src: "img/stay/card-farms.webp", alt: "Les farm houses : façades en pierre et jardin fleuri." },
        { src: "img/stay/farms-interieur.webp", alt: "L'intérieur d'une farm house : table dressée, poêle à bois et porte-fenêtre." },
        { src: "img/stay/farms-chambre.webp", alt: "Une chambre d'une farm house : papier peint nénuphars et armoire en cannage." },
        { src: "img/stay/farms-salle-de-bain.webp", alt: "La salle de bain d'une farm house : double vasque et carrelage en zellige." }
      ] },
    lofts:  { title: "stay.lofts", price: "stay.loftsPrice", photos: [
        { src: "img/lofts.webp", alt: "Un des lofts du Château du Mezo." },
        { src: "img/stay/lofts-lits.webp", alt: "Le grand espace d'un loft : lits sous rideaux, table et suspensions en rotin." },
        { src: "img/stay/lofts-cuisine.webp", alt: "La cuisine d'un loft, en bois clair." }
      ] },
    yurts:  { title: "stay.yurts", price: "stay.yurtsPrice", photos: [
        { src: "img/stay/yourtes-1-exterieur.webp", alt: "Une yourte du Château du Mezo vue de l’extérieur, sur son cercle de gravier." },
        { src: "img/stay/yourtes-2-chambre.webp", alt: "La chambre d'une yourte, avec deux lits." },
        { src: "img/stay/yourtes-3-salon.webp", alt: "L'intérieur d'une yourte, en bois et toile." },
        { src: "img/stay/yourtes-4-salle-d-eau.webp", alt: "Le coin salle d'eau d'une yourte." }
      ] }
  };

  function initStayModal() {
    var modal = document.getElementById("stayModal");
    if (!modal || typeof modal.showModal !== "function") return;
    var gallery = document.getElementById("stayGallery");
    var closeBtn = document.getElementById("stayClose");

    function dict() { return I18N[document.documentElement.lang] || I18N.fr; }

    function open(id) {
      var s = STAY[id];
      if (!s) return;
      var d = dict();
      document.getElementById("stayModalTitle").innerHTML = d[s.title];
      var priceEl = document.getElementById("stayModalPrice");
      if (priceEl) priceEl.innerHTML = d[s.price] || "";

      gallery.innerHTML = "";
      var photos = s.photos.slice(0, 4);
      gallery.setAttribute("data-count", String(photos.length));
      if (photos.length) {
        photos.forEach(function (ph) {
          var img = document.createElement("img");
          img.src = ph.src;
          img.alt = ph.alt;
          gallery.appendChild(img);
        });
      } else {
        var empty = document.createElement("div");
        empty.className = "stay-modal__empty";
        empty.textContent = d["stay.noPhoto"];
        gallery.appendChild(empty);
      }

      closeBtn.setAttribute("aria-label", d["stay.close"]);
      document.body.classList.add("modal-open");
      modal.showModal();
    }

    document.querySelectorAll("[data-stay]").forEach(function (btn) {
      btn.addEventListener("click", function () { open(btn.getAttribute("data-stay")); });
    });
    closeBtn.addEventListener("click", function () { modal.close(); });
    // a click on the dark area around the window closes it
    modal.addEventListener("click", function (e) { if (e.target === modal) modal.close(); });
    modal.addEventListener("close", function () { document.body.classList.remove("modal-open"); });
  }

  /* ---------- "À visiter" carousel ---------- */
  function initNavMenu() {
    var nav = document.getElementById("nav");
    var btn = document.getElementById("navToggle");
    var links = document.getElementById("navLinks");
    if (!nav || !btn || !links) return;
    function setOpen(o) { nav.classList.toggle("nav--open", o); btn.setAttribute("aria-expanded", o ? "true" : "false"); }
    btn.addEventListener("click", function () { setOpen(!nav.classList.contains("nav--open")); });
    links.addEventListener("click", function (e) { if (e.target.tagName === "A") setOpen(false); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") setOpen(false); });
  }

  function initVisitCarousel() {
    var track = document.getElementById("visitCards");
    var prev = document.getElementById("visitPrev");
    var next = document.getElementById("visitNext");
    if (!track || !prev || !next) return;
    function step(dir) {
      var slide = track.querySelector(".slide");
      var w = slide ? slide.getBoundingClientRect().width + 16 : track.clientWidth;
      var left = Math.round(track.scrollLeft + dir * w);
      try { track.scrollTo({ left: left, behavior: "smooth" }); } catch (e) { track.scrollLeft = left; }
    }
    function update() {
      var max = track.scrollWidth - track.clientWidth - 2;
      prev.hidden = track.scrollLeft <= 2;
      next.hidden = track.scrollLeft >= max;
    }
    prev.addEventListener("click", function () { step(-1); });
    next.addEventListener("click", function () { step(1); });
    track.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    window.addEventListener("load", update);
    update();
    track.addEventListener("keydown", function (e) {
      if (e.key === "ArrowLeft") { e.preventDefault(); step(-1); }
      if (e.key === "ArrowRight") { e.preventDefault(); step(1); }
    });
  }

  /* ---------- laurel sprigs: a different arrangement in the corners of each section card ---------- */
  /* Les branches de « Serez-vous là ? », avec une composition propre à chaque section. */
  function initFerns() {
    // quatre couleurs, mélangées entre les coins de chaque section
    function mixTints() {
      var t = ["#26385c", "#4a6490", "#8aa9c8", "#d6ae3c"];
      for (var i = t.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), x = t[i]; t[i] = t[j]; t[j] = x; }
      return t;
    }
    function tinted(src, dim, tint) {
      var box = document.createElement("span"), pic = document.createElement("img");
      pic.src = src; pic.alt = ""; pic.decoding = "async";
      box.setAttribute("aria-hidden", "true");
      box.style.aspectRatio = dim[0] + " / " + dim[1];
      box.style.setProperty("--tint", tint);
      box.appendChild(pic);
      return box;
    }
    // g : grande branche (dessinée pour le coin haut gauche), d : petite (haut droit), b : brins du bas (bas gauche)
    var ART = {
      g: { src: "img/faire-part/branches-g.webp", dim: [547, 714], left: true, top: true },
      d: { src: "img/faire-part/branches-d.webp", dim: [307, 445], left: false, top: true },
      b: { src: "img/faire-part/branches-bas-d.webp", dim: [527, 290], left: true, top: false }
    };
    // une composition différente par section : [branche, coin] ; t/b = haut/bas, l/r = gauche/droite
    var PATTERNS = {
      venir: [["d", "tl"], ["g", "tr"], ["b", "br"]],
      cadeaux: [["d", "tl"], ["d", "tr"], ["g", "bl"], ["g", "br"]],
      faq: [["g", "tl"], ["d", "bl"], ["g", "br"]],
      formulaire: [["b", "tl"], ["g", "tr"], ["d", "bl"], ["b", "br"]]
    };
    Object.keys(PATTERNS).forEach(function (id) {
      var sec = document.getElementById(id);
      if (!sec) return;
      var tints = mixTints();
      PATTERNS[id].forEach(function (p, i) {
        var art = ART[p[0]], top = p[1].charAt(0) === "t", left = p[1].charAt(1) === "l";
        var box = tinted(art.src, art.dim, tints[i % 4]);
        box.className = "tinted deco deco--" + p[0];
        // retournée si elle n'est pas dans le coin pour lequel elle a été dessinée
        box.style.transform = "scale(" + (art.left === left ? 1 : -1) + ", " + (art.top === top ? 1 : -1) + ")";
        box.style[left ? "left" : "right"] = p[0] === "b" ? "4%" : "-5px";
        box.style[top ? "top" : "bottom"] = p[0] === "d" ? "10px" : "-7px";
        sec.insertBefore(box, sec.firstChild);
      });
    });
    var rsvpTints = mixTints();
    Array.prototype.forEach.call(document.querySelectorAll("#rsvp img.deco"), function (d, i) {
      var box = tinted(d.getAttribute("src"), [d.getAttribute("width"), d.getAttribute("height")], rsvpTints[i % 4]);
      box.className = "tinted " + d.className;
      d.parentNode.replaceChild(box, d);
    });
  }

  /* ---------- lauriers tirés au hasard à chaque visite, en bouquets dans les quatre coins (variante non utilisée) ---------- */
  function initLaurels() {
    var DIR = "img/faire-part/";
    // branches : images entières ; brins : silhouettes colorées. r = largeur / hauteur
    var KINDS = [
      { src: "branches-g.webp", r: 547 / 714 }, { src: "branches-d.webp", r: 307 / 445 }, { src: "branches-bas-d.webp", r: 527 / 290 },
      { src: "sprig-1.webp", r: 287 / 224, tint: true }, { src: "sprig-2.webp", r: 240 / 370, tint: true },
      { src: "sprig-3.webp", r: 182 / 326, tint: true }, { src: "sprig-4.webp", r: 367 / 279, tint: true }
    ];
    var TINTS = ["#26385c", "#4a6490", "#8aa9c8", "#d6ae3c"];
    var sections = document.querySelectorAll("#rsvp, #venir, #cadeaux, #faq, #formulaire");
    var bag = [], mode = "";
    function rnd(lo, hi) { return lo + (hi - lo) * Math.random(); }
    function shuffle(a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
    function nextKind() { if (!bag.length) bag = shuffle(KINDS.slice()); return bag.pop(); }
    function draw(sec, diag, place) {
      var k = nextKind(), h = diag / Math.sqrt(1 + k.r * k.r), w = h * k.r, el;
      if (k.tint) {
        el = document.createElement("span");
        var url = "url(" + DIR + k.src + ") center / contain no-repeat";
        el.style.background = TINTS[Math.floor(Math.random() * TINTS.length)];
        el.style.webkitMask = url; el.style.mask = url;
      } else {
        el = document.createElement("img");
        el.src = DIR + k.src; el.alt = ""; el.decoding = "async";
      }
      el.className = "fern"; el.setAttribute("aria-hidden", "true");
      el.style.width = w + "px"; el.style.height = h + "px";
      el.style.transform = "rotate(" + Math.round(rnd(-40, 40)) + "deg) scaleX(" + (Math.random() < 0.5 ? -1 : 1) + ")";
      // place : bord horizontal, distance au bord, position verticale (centre du dessin)
      el.style[place.side] = place.x + (diag - w) / 2 + "px";
      el.style.top = "calc(" + place.y + " - " + h / 2 + "px)";
      sec.insertBefore(el, sec.firstChild);
    }
    function build() {
      var wide = (sections.length ? sections[0].clientWidth : 0) >= 1020;
      if (mode === String(wide)) return;
      mode = String(wide); bag = [];
      Array.prototype.forEach.call(sections, function (sec) {
        Array.prototype.forEach.call(sec.querySelectorAll(".fern, .deco"), function (n) { n.remove(); });
        // un petit bouquet dans chacun des quatre coins, composé au hasard
        [["left", 0], ["right", 0], ["left", 1], ["right", 1]].forEach(function (c) {
          function put(diag, x, y) { draw(sec, diag, { side: c[0], x: x, y: c[1] ? "calc(100% - " + y.toFixed(0) + "px)" : y.toFixed(0) + "px" }); }
          if (wide) {
            put(rnd(100, 132), rnd(-12, 8), rnd(48, 62));                          // le grand, dans l'angle
            put(rnd(58, 80), rnd(100, 128), rnd(26, 38));                          // un petit le long du bord haut ou bas
            if (Math.random() < 0.75) put(rnd(54, 78), rnd(-8, 16), rnd(128, 150)); // parfois un autre sur le côté
          } else {
            put(rnd(44, 52), rnd(-8, 0), rnd(24, 28));
            if (Math.random() < 0.8) put(rnd(32, 42), rnd(42, 60), rnd(18, 26));
          }
        });
      });
    }
    build();
    var t;
    window.addEventListener("resize", function () { clearTimeout(t); t = setTimeout(build, 250); });
  }

  /* ---------- hauteur de la barre du haut, pour que les liens d'ancre s'arrêtent juste dessous ---------- */
  function initNavHeight() {
    var nav = document.getElementById("nav");
    if (!nav) return;
    function set() { document.documentElement.style.setProperty("--nav-h", nav.getBoundingClientRect().height + "px"); }
    set();
    window.addEventListener("resize", set);
    window.addEventListener("load", set);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(set);
  }

  /* ---------- le dessin en arrière-plan de la première section change tout seul toutes les 4 s (et au clic) ---------- */
  /* ---------- lauriers en arrière-plan de toute la page : discrets, alternance de bleus et de jaunes ---------- */
  function initPageLaurels() {
    var wrap = document.createElement("div");
    wrap.className = "page-laurels";
    wrap.setAttribute("aria-hidden", "true");
    var inner = document.createElement("div");
    inner.className = "page-laurels__in";
    wrap.appendChild(inner);
    document.body.insertBefore(wrap, document.body.firstChild);
    var colors = ["#26385c", "#2f4a7a", "#35508a", "#4a6490", "#5f7fb0", "#7b9cc9", "#8aa9c8", "#d6ae3c", "#eed47d", "#c9a032", "#e8c45a", "#f3e3a0", "#b98f2a", "#a9bfe0"];
    var ratios = [287 / 224, 240 / 370, 182 / 326, 367 / 279];
    var lastSize = "";
    function build() {
      var old = document.querySelector(".hero__laurels"); if (old) old.remove();
      var hero = document.querySelector(".hero");
      if (!hero) return;
      // Sur mobile, « resize » se déclenche dès que la barre du navigateur se replie pendant le défilement.
      // Reconstruire relancerait toutes les animations (clignotement) : seulement si la section titre a changé de taille.
      var size = hero.offsetWidth + "x" + hero.offsetHeight;
      if (size === lastSize) return;
      lastSize = size;
      inner.innerHTML = "";
      var sy = window.pageYOffset || 0, sx = window.pageXOffset || 0, ox = inner.getBoundingClientRect().left + sx;
      var hb = hero.getBoundingClientRect(), HL = hb.left + sx - ox, HT = hb.top + sy, HR = hb.right + sx - ox, HB = hb.bottom + sy;
      var L = 1e9, T = 1e9, R = -1e9, B = -1e9;
      Array.prototype.forEach.call(document.querySelectorAll(".hero img, .hero__names .amp, .hero__region, .countdown__unit, .hero__agenda a"), function (n) {
        var b = n.getBoundingClientRect();
        if (b.width > 0) { L = Math.min(L, b.left + sx - ox); R = Math.max(R, b.right + sx - ox); T = Math.min(T, b.top + sy); B = Math.max(B, b.bottom + sy); }
      });
      if (L > R) return;
      var mob = hb.width < 600, px = 3000, py = 3000, m = mob ? 14 : 26;
      L = Math.max(HL + m, L - px); R = Math.min(HR - m, R + px); T = Math.max(HT + m, T - py); B = Math.min(HB - m, B + py);
      var texts = [];
      Array.prototype.forEach.call(document.querySelectorAll(".hero img, .hero__names .amp, .hero__region, .countdown__unit, .hero__agenda a"), function (n) {
        var b = n.getBoundingClientRect();
        if (b.width > 0) texts.push({ l: b.left + sx - ox - 8, r: b.right + sx - ox + 8, t: b.top + sy - 8, b: b.bottom + sy + 8 });
      });
      function onText(x1, y1, x2, y2) {
        for (var i = 0; i < texts.length; i++) { var o = texts[i]; if (x2 > o.l && x1 < o.r && y2 > o.t && y1 < o.b) return true; }
        return false;
      }
      var cell = mob ? 46 : 54, cols = Math.max(2, Math.round((R - L) / cell)), rows = Math.max(2, Math.round((B - T) / cell)), cw = (R - L) / cols, ch = (B - T) / rows, seed = 5;
      function rnd() { seed = (seed * 16807) % 2147483647; return seed / 2147483647; }
      var diags = mob ? [20, 28, 36] : [26, 36, 48, 58];
      for (var r = 0; r < rows; r++) {
        for (var q = 0; q < cols; q++) {
          var k = Math.floor(rnd() * 4), d = diags[Math.floor(rnd() * diags.length)] * (0.9 + rnd() * 0.1), ra = ratios[k], h = d / Math.sqrt(1 + ra * ra), w = h * ra;
          var cx = L + q * cw + cw / 2 + (rnd() - .5) * Math.max(0, cw - d - 2), cy = T + r * ch + ch / 2 + (rnd() - .5) * Math.max(0, ch - d - 2);
          if (onText(cx - d / 2, cy - d / 2, cx + d / 2, cy + d / 2)) continue;
          var el = document.createElement("span");
          el.className = "page-laurels__s";
          el.style.cssText = "top:" + (cy - h / 2) + "px;left:" + (cx - w / 2) + "px;width:" + w + "px;height:" + h +
            "px;--o:" + (0.35 + rnd() * 0.25).toFixed(2) + ";--d:" + (rnd() * 3.5).toFixed(2) + "s;--c:" + (7 + rnd() * 5).toFixed(2) + "s;--t:" + (3 + rnd() * 3).toFixed(2) + "s;background:" + colors[Math.floor(rnd() * colors.length)] +
            ";-webkit-mask-image:url(img/faire-part/sprig-" + (k + 1) + ".webp);mask-image:url(img/faire-part/sprig-" + (k + 1) + ".webp);--r:" + Math.round(rnd() * 360) + "deg;--sx:" + (rnd() < .5 ? 1 : -1) + ";";
          inner.appendChild(el);
        }
      }
    }
    build();
    var t;
    window.addEventListener("resize", function () { clearTimeout(t); t = setTimeout(build, 250); });
    window.addEventListener("load", build);
    window.addEventListener("langchange", function () { setTimeout(build, 100); });
  }

  /* ---------- liens d'ancre : arrivée toujours bien calée sous le menu (tous les liens, même sur le même ancre) ---------- */
  function initAnchorScroll() {
    function targetY(t) {
      var nav = document.querySelector(".nav"), h = nav ? nav.getBoundingClientRect().height : 72;
      return Math.max(0, t.getBoundingClientRect().top + (window.pageYOffset || 0) - h - 14);
    }
    function settle(t) {
      var last = -1, still = 0, fixes = 0, started = Date.now();
      var iv = setInterval(function () {
        var y = window.pageYOffset || 0;
        still = Math.abs(y - last) < 1 ? still + 1 : 0;
        last = y;
        if (still >= 2) {
          if (Math.abs(y - targetY(t)) > 3 && fixes < 4) { fixes++; still = 0; window.scrollTo(0, targetY(t)); }
          else { clearInterval(iv); }
        }
        if (Date.now() - started > 6000) clearInterval(iv);
      }, 120);
    }
    document.addEventListener("click", function (e) {
      if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.button) return;
      var a = e.target.closest ? e.target.closest('a[href^="#"]') : null;
      if (!a) return;
      var id = a.getAttribute("href").slice(1), t = id && document.getElementById(id);
      if (!t) return;
      e.preventDefault();
      var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      setTimeout(function () {
        try { window.scrollTo({ top: targetY(t), behavior: reduce ? "auto" : "smooth" }); } catch (err) { window.scrollTo(0, targetY(t)); }
        settle(t);
      }, 0);
      try { history.replaceState(null, "", "#" + id); } catch (err) {}
    });
  }

  /* ---------- agenda, sur téléphone et tablette seulement ----------
     Sur ordinateur, le fichier .ics déroute : le bouton est masqué. Android ne fait que
     télécharger ce fichier : on y ouvre plutôt Google Agenda, pré-rempli. iPhone et iPad
     gardent le fichier. Garder en phase avec media/*.ics. */
  function initAgenda() {
    var link = document.querySelector(".hero__cal");
    if (!link) return;
    var ua = navigator.userAgent, android = /Android/i.test(ua);
    // Un iPad récent se présente comme un Mac : on le reconnaît à son écran tactile.
    var apple = /iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1);
    if (!android && !apple) { link.parentNode.hidden = true; return; }
    if (!android) return;
    link.href = "https://calendar.google.com/calendar/render?action=TEMPLATE" +
      "&text=" + encodeURIComponent("Mariage de Bérénice & Marc") +
      "&dates=20270710T143000Z/20270711T120000Z" +
      "&location=" + encodeURIComponent("Château du Mezo, Route d'Arradon, 56880 Ploeren") +
      "&details=" + encodeURIComponent("Cérémonie à 16h30, cocktail à 18h, dîner et soirée à 20h, brunch le lendemain de 10h30 à 14h. Plus d'infos : https://marcetberenice.fr");
    link.removeAttribute("download");
    link.target = "_blank";
    link.rel = "noopener";
  }

  /* ---------- boot ---------- */
  document.addEventListener("DOMContentLoaded", function () {
    initLang();
    initCountdown();
    initAgenda();
    initStayModal();
    initVisitCarousel();
    initFerns();
    initNavMenu();
    initNavHeight();
    initAnchorScroll();
    // Lauriers animés de l'accueil désactivés (accueil épuré). Pour les remettre : initPageLaurels();
  });
})();
