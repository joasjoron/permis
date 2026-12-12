/* ============================================================
   Cours : tout ce qu'il faut savoir pour passer le code
   ============================================================ */
window.COURSE = [
  {
    id: "exam", icon: "🎓", title: "L'examen du code (ETG)", intro: "Comment se passe l'épreuve théorique générale et comment s'y inscrire.",
    parts: [
      { h: "Le format de l'épreuve", html: `<ul>
        <li><span class="key">40 questions</span> à choix multiples, tirées des 10 thèmes officiels.</li>
        <li>Il faut au moins <span class="key">35 bonnes réponses</span> pour réussir (5 fautes maximum).</li>
        <li>Environ <span class="key">20 secondes</span> par question (les questions vidéo durent plus longtemps). Comptez une trentaine de minutes au total.</li>
        <li>Une question peut avoir <b>une ou plusieurs</b> bonnes réponses : il faut cocher toutes les bonnes, et aucune mauvaise.</li>
        <li>Les questions sont illustrées par une photo ou une vidéo et lues à voix haute (casque fourni).</li>
        <li>Résultat envoyé par e-mail sous <b>48 heures</b>.</li></ul>` },
      { h: "Avant de s'inscrire", html: `<ul>
        <li>Âge : dès <b>15 ans</b> en apprentissage anticipé de la conduite (AAC), dès <b>16 ans</b> en filière classique. Le permis B peut être obtenu dès <b>17 ans</b>.</li>
        <li>Obtenir son <b>numéro NEPH</b> (numéro d'inscription au permis) via le site de l'ANTS, seul ou par une auto-école.</li>
        <li>Personnes nées à partir de 1988 : fournir l'<b>ASSR 2</b> (ou l'ASR). Entre 17 et 25 ans : certificat de participation à la Journée défense et citoyenneté (JDC).</li></ul>` },
      { h: "Le jour J", html: `<ul>
        <li>Réservez une place dans un <b>centre agréé</b> (La Poste, SGS, Dekra, Objectif Code…), en ligne ou via votre auto-école.</li>
        <li>Prix réglementé : <span class="key">30 €</span> par passage.</li>
        <li>Venez avec votre <b>convocation</b> et une <b>pièce d'identité</b> valide. Téléphone éteint et rangé.</li>
        <li>Après un échec, vous pouvez repasser sans délai d'attente imposé.</li></ul>
        <div class="tip">💡 Visez <b>36/40 de moyenne</b> sur plusieurs examens blancs consécutifs avant de réserver : le stress fait souvent perdre un ou deux points le jour J.</div>` },
      { h: "Après la réussite", html: `<ul>
        <li>Le code est valable <span class="key">5 ans</span>, pour <b>5 présentations</b> maximum à l'épreuve pratique.</li>
        <li>Le permis obtenu, vous êtes en <b>période probatoire</b> (voir le thème « Le conducteur »).</li></ul>` },
    ],
  },
  {
    id: "chiffres", icon: "🔢", title: "Les chiffres clés", intro: "Les nombres qui tombent le plus souvent à l'examen.",
    parts: [
      { h: "Vitesses maximales", html: `<table class="facts"><tr><th>Route</th><th>Temps sec</th><th>Pluie</th><th>Probatoire</th></tr>
        <tr><td>Autoroute</td><td>130</td><td>110</td><td>110</td></tr>
        <tr><td>Route 2×2 voies séparées</td><td>110</td><td>100</td><td>100</td></tr>
        <tr><td>Route bidirectionnelle</td><td>80*</td><td>80*</td><td>80</td></tr>
        <tr><td>Agglomération</td><td>50</td><td>50</td><td>50</td></tr></table>
        <p style="font-size:.85rem;color:var(--muted)">* 90 km/h sur certains tronçons signalés par panneau (80 km/h par temps de pluie dans ce cas, et 80 km/h pour un jeune conducteur). Visibilité &lt; 50 m : 50 km/h partout. Zone 30 : 30 km/h. Zone de rencontre : 20 km/h.</p>` },
      { h: "Alcool", html: `<table class="facts">
        <tr><td>Taux maximum (permis définitif)</td><td>0,5 g/l sang · 0,25 mg/l air</td></tr>
        <tr><td>Taux maximum (probatoire)</td><td>0,2 g/l sang · 0,10 mg/l air</td></tr>
        <tr><td>Délit à partir de</td><td>0,8 g/l sang · 0,40 mg/l air</td></tr>
        <tr><td>1 verre standard</td><td>≈ 0,20 à 0,25 g/l</td></tr>
        <tr><td>Élimination par heure</td><td>≈ 0,10 à 0,15 g/l</td></tr></table>` },
      { h: "Distances", html: `<table class="facts">
        <tr><td>Distance de sécurité</td><td>2 secondes minimum</td></tr>
        <tr><td>Distance de réaction (1 s)</td><td>dizaines × 3</td></tr>
        <tr><td>Freinage sur sol sec</td><td>dizaines²</td></tr>
        <tr><td>Freinage sur sol mouillé</td><td>dizaines² × 1,5</td></tr>
        <tr><td>Dépasser un vélo (agglo / hors agglo)</td><td>1 m / 1,5 m</td></tr>
        <tr><td>Triangle de présignalisation</td><td>30 m au moins</td></tr>
        <tr><td>Profondeur minimale des pneus</td><td>1,6 mm</td></tr></table>
        <div class="tip">💡 Exemple à 50 km/h sur sol sec : réaction 5 × 3 = 15 m, freinage 5 × 5 = 25 m, arrêt ≈ 40 m.</div>` },
      { h: "Numéros d'urgence", html: `<table class="facts">
        <tr><td>Urgence européen</td><td>112</td></tr><tr><td>SAMU</td><td>15</td></tr>
        <tr><td>Pompiers</td><td>18</td></tr><tr><td>Police / gendarmerie</td><td>17</td></tr>
        <tr><td>Personnes sourdes ou malentendantes (SMS)</td><td>114</td></tr></table>` },
      { h: "Sanctions fréquentes", html: `<table class="facts">
        <tr><td>Téléphone tenu en main / oreillette</td><td>135 € · 3 pts</td></tr>
        <tr><td>Ceinture non attachée</td><td>135 € · 3 pts</td></tr>
        <tr><td>Feu rouge ou stop non respecté</td><td>135 € · 4 pts</td></tr>
        <tr><td>Refus de priorité à un piéton</td><td>135 € · 6 pts</td></tr>
        <tr><td>Alcool (0,5 à 0,8 g/l)</td><td>135 € · 6 pts</td></tr>
        <tr><td>Stupéfiants</td><td>délit · 6 pts</td></tr></table>` },
    ],
  },
  {
    id: "L", icon: "🚦", title: "Circulation routière", intro: "Signalisation, priorités, vitesses, dépassements, croisements.",
    parts: [
      { h: "Les familles de panneaux", html: `<ul>
        <li><b>Triangle à bord rouge</b> : danger (placé à environ 150 m hors agglomération, 50 m en agglomération).</li>
        <li><b>Rond à bord rouge</b> : interdiction. <b>Rond bleu</b> : obligation.</li>
        <li><b>Carré ou rectangle bleu</b> : indication. <b>Panneaux barrés</b> : fin de prescription.</li>
        <li><b>Jaune</b> : signalisation temporaire (travaux), elle prime sur la signalisation permanente.</li></ul>
        <div class="tip">Ordre de priorité : agent de circulation &gt; feux &gt; panneaux temporaires &gt; panneaux permanents &gt; marquage au sol.</div>` },
      { h: "Les règles de priorité", html: `<ul>
        <li>Sans signalisation : <span class="key">priorité à droite</span>.</li>
        <li><b>Stop</b> : arrêt complet à la ligne, puis céder le passage à tous.</li>
        <li><b>Cédez le passage</b> : arrêt seulement si nécessaire.</li>
        <li><b>Losange jaune</b> : route prioritaire jusqu'au losange barré.</li>
        <li><b>Giratoire</b> avec cédez le passage : priorité aux véhicules déjà sur l'anneau.</li>
        <li>Les véhicules prioritaires en intervention (sirène + gyrophare) passent avant tout le monde.</li></ul>` },
      { h: "Les feux", html: `<ul>
        <li><b>Rouge</b> : arrêt absolu avant la ligne d'effet.</li>
        <li><b>Orange fixe</b> : arrêt, sauf si l'arrêt est dangereux.</li>
        <li><b>Orange clignotant</b> : passage autorisé avec prudence, appliquer les autres règles.</li>
        <li><b>Flèche verte</b> : direction autorisée. <b>Flèche orange clignotante</b> : on peut tourner en cédant le passage aux piétons et cyclistes.</li></ul>` },
      { h: "Dépasser en sécurité", html: `<ul>
        <li>On dépasse par la <b>gauche</b> (sauf un véhicule qui tourne à gauche).</li>
        <li>Rétroviseurs, angle mort, clignotant, puis on se déporte. On se rabat sans gêner le véhicule dépassé.</li>
        <li>Interdit : ligne continue, sommet de côte et virage sans visibilité, intersection non prioritaire, passage piétons occupé.</li>
        <li>Celui qui est dépassé ne doit pas accélérer.</li></ul>` },
      { h: "Arrêt et stationnement", html: `<ul>
        <li><b>Arrêt</b> : immobilisation brève, conducteur au volant ou à proximité.</li>
        <li><b>Stationnement</b> : au-delà, ou conducteur éloigné.</li>
        <li>Arrêt et stationnement très gênants : passages piétons, trottoirs, pistes cyclables, places réservées, arrêts de bus.</li>
        <li><b>Zone bleue</b> : disque de stationnement obligatoire.</li></ul>` },
    ],
  },
  {
    id: "C", icon: "🧠", title: "Le conducteur", intro: "Alcool, drogues, fatigue, distractions, permis à points.",
    parts: [
      { h: "Alcool et drogues", html: `<ul>
        <li>Les effets de l'alcool : champ visuel réduit, temps de réaction allongé, sentiment de facilité trompeur.</li>
        <li>Rien n'accélère l'élimination de l'alcool, seul le temps compte.</li>
        <li>Stupéfiants : toute présence détectée au volant est un délit. Mélanger alcool et cannabis multiplie le risque d'accident mortel.</li>
        <li>Médicaments : pictogramme sur la boîte. Niveau 3 (rouge) : ne pas conduire.</li></ul>` },
      { h: "Fatigue et vigilance", html: `<ul>
        <li>Pause d'au moins 15 min toutes les 2 heures.</li>
        <li>Signes d'alerte : bâillements, yeux qui piquent, nuque raide, écarts de trajectoire.</li>
        <li>Le seul remède efficace : s'arrêter et dormir un peu (10 à 20 min).</li></ul>` },
      { h: "Distractions", html: `<ul>
        <li>Téléphone tenu en main et oreillettes interdits. Écrire un message multiplie le risque d'accident par 23.</li>
        <li>Les écrans non utiles à la conduite sont interdits dans le champ de vision du conducteur.</li>
        <li>Plus la vitesse augmente, plus le champ visuel se rétrécit.</li></ul>` },
      { h: "Le permis à points et le probatoire", html: `<ul>
        <li>Permis définitif : <span class="key">12 points</span>.</li>
        <li>Permis probatoire : <span class="key">6 points</span> au départ, pendant <b>3 ans</b> (2 ans après une conduite accompagnée).</li>
        <li>Sans infraction : +2 points par an (+3 après une AAC) jusqu'à 12.</li>
        <li>Disque « A » obligatoire à l'arrière du véhicule pendant la période probatoire.</li>
        <li>Pour récupérer des points : stage de sensibilisation (+4 points, une fois par an maximum) ou absence d'infraction pendant un certain délai.</li></ul>
        <div class="tip">ℹ️ Nouveauté 2026 : la loi RIPOST (août 2026) renforce les sanctions liées aux stupéfiants et au refus de dépistage. L'interdiction des voitures puissantes pour les jeunes conducteurs a été censurée par le Conseil constitutionnel.</div>` },
    ],
  },
  {
    id: "R", icon: "🛣️", title: "La route", intro: "Adapter sa conduite à la météo, la nuit, l'autoroute et la montagne.",
    parts: [
      { h: "Pluie, neige, verglas", html: `<ul>
        <li>Pluie : vitesses réduites, distances de sécurité augmentées, feux de croisement.</li>
        <li><b>Aquaplaning</b> : lever le pied, tenir le volant droit, ne pas freiner fort.</li>
        <li>Verglas : surtout sur les ponts et à l'ombre. Douceur sur toutes les commandes.</li>
        <li>Neige : chaînes ou pneus hiver obligatoires dans certaines zones de montagne en hiver (panneau B26 et obligation saisonnière).</li></ul>` },
      { h: "Brouillard et nuit", html: `<ul>
        <li>Visibilité &lt; 50 m : 50 km/h maximum, feux de brouillard autorisés.</li>
        <li>Feux de brouillard arrière : uniquement par brouillard ou neige.</li>
        <li>Nuit : feux de route sur route non éclairée, feux de croisement dès qu'on croise ou qu'on suit quelqu'un.</li></ul>` },
      { h: "Autoroute", html: `<ul>
        <li>Interdite aux piétons, cyclistes, cyclomoteurs et véhicules lents.</li>
        <li>On circule sur la voie de droite ; les voies de gauche servent à dépasser.</li>
        <li>Marche arrière, demi-tour et arrêt hors urgence interdits.</li>
        <li>En cas de panne : feux de détresse, gilet, se mettre derrière la glissière, appeler depuis une borne orange ou le 112.</li></ul>` },
      { h: "Virages et montagne", html: `<ul>
        <li>Ralentir avant le virage, regarder loin vers la sortie.</li>
        <li>En descente, utiliser le frein moteur (même rapport qu'à la montée) pour éviter la surchauffe des freins.</li>
        <li>Croisement difficile en pente : c'est en général le véhicule descendant qui recule.</li></ul>` },
    ],
  },
  {
    id: "U", icon: "🚸", title: "Les autres usagers", intro: "Piétons, cyclistes, deux-roues, poids lourds, transports en commun.",
    parts: [
      { h: "Les piétons", html: `<ul>
        <li>Céder le passage au piéton engagé ou qui montre son intention de traverser (6 points en jeu).</li>
        <li>Enfants, personnes âgées et personnes handicapées : redoubler de prudence.</li>
        <li>Zone de rencontre : piétons prioritaires, 20 km/h. Aire piétonne : allure du pas.</li></ul>` },
      { h: "Cyclistes et deux-roues", html: `<ul>
        <li>Écart latéral pour dépasser : 1 m en agglomération, 1,5 m hors agglomération.</li>
        <li>Sas vélo au feu : réservé aux cyclistes, les voitures s'arrêtent avant.</li>
        <li>Les cyclistes peuvent rouler à deux de front de jour, mais doivent se mettre en file quand on les dépasse.</li>
        <li>Motos : petite silhouette, vitesse souvent sous-estimée, contrôlez l'angle mort.</li></ul>` },
      { h: "Poids lourds, bus et tramways", html: `<ul>
        <li>Grands angles morts : ne restez pas sur leurs côtés.</li>
        <li>En agglomération, laissez partir les bus qui quittent leur arrêt.</li>
        <li>Tramway : prioritaire en règle générale, il ne peut ni s'écarter ni freiner court.</li></ul>` },
    ],
  },
  {
    id: "D", icon: "📄", title: "Notions diverses", intro: "Papiers, assurance, constat, contrôle technique.",
    parts: [
      { h: "Les papiers", html: `<ul>
        <li>À présenter lors d'un contrôle : permis de conduire, certificat d'immatriculation (carte grise). L'assurance est vérifiée via un fichier national.</li>
        <li>Changement d'adresse sur la carte grise : dans le mois (site de l'ANTS).</li>
        <li>Permis B : véhicule de 3,5 t maximum, 9 places maximum (conducteur compris), remorque de 750 kg maximum (ou plus sous conditions).</li></ul>` },
      { h: "Assurance et constat", html: `<ul>
        <li>Assurance « au tiers » (responsabilité civile) obligatoire.</li>
        <li>Constat amiable : à remplir sur place, signé par les deux conducteurs, envoyé à l'assureur sous 5 jours ouvrés. Il existe aussi un e-constat sur smartphone.</li></ul>` },
      { h: "Contrôle technique", html: `<ul>
        <li>Premier contrôle avant les 4 ans du véhicule, puis tous les 2 ans.</li>
        <li>En cas de défaillance majeure : contre-visite sous 2 mois. Défaillance critique : réparation sous 24 h.</li></ul>` },
    ],
  },
  {
    id: "P", icon: "⛑️", title: "Premiers secours", intro: "Les bons gestes face à un accident.",
    parts: [
      { h: "Protéger", html: `<ul>
        <li>Feux de détresse, gilet enfilé avant de sortir, triangle à 30 m au moins.</li>
        <li>Faire sortir les passagers du côté opposé à la circulation, les mettre en sécurité derrière la glissière.</li>
        <li>Couper le contact des véhicules accidentés, ne pas fumer.</li></ul>` },
      { h: "Alerter", html: `<ul>
        <li>Composer le 15, 18 ou 112 (114 par SMS).</li>
        <li>Indiquer : lieu précis, nature de l'accident, nombre de victimes, leur état, risques particuliers. Ne raccrocher que quand on vous le dit.</li></ul>` },
      { h: "Secourir", html: `<ul>
        <li>Ne pas déplacer un blessé, sauf danger vital immédiat. Ne jamais retirer le casque d'un motard.</li>
        <li>Inconscient qui respire : position latérale de sécurité (PLS).</li>
        <li>Inconscient qui ne respire pas : massage cardiaque + défibrillateur.</li>
        <li>Saignement abondant : compression directe sur la plaie.</li>
        <li>Ne rien donner à boire ni à manger. Couvrir la victime, lui parler.</li></ul>` },
    ],
  },
  {
    id: "A", icon: "🚪", title: "Prendre et quitter son véhicule", intro: "Les réglages et gestes avant de partir et en arrivant.",
    parts: [
      { h: "Avant de démarrer", html: `<ul>
        <li>Régler le siège (bras légèrement fléchis, jambes non tendues), le volant, l'appuie-tête (haut de la tête) et les rétroviseurs.</li>
        <li>Attacher sa ceinture et vérifier celle des passagers.</li>
        <li>Faire le tour du véhicule : pneus, feux, enfants ou obstacles à proximité.</li></ul>` },
      { h: "En quittant le véhicule", html: `<ul>
        <li>Frein de stationnement, vitesse engagée, moteur coupé, véhicule verrouillé.</li>
        <li>Ouvrir sa portière avec la main opposée pour regarder derrière soi.</li>
        <li>Faire descendre les enfants côté trottoir.</li>
        <li>Ne jamais laisser un enfant ou un animal seul dans une voiture au soleil.</li></ul>` },
    ],
  },
  {
    id: "M", icon: "🔧", title: "Mécanique et équipements", intro: "Entretien, voyants, aides à la conduite.",
    parts: [
      { h: "Entretien courant", html: `<ul>
        <li>Pneus : pression à froid chaque mois, profondeur minimale 1,6 mm.</li>
        <li>Niveaux : huile, liquide de refroidissement, liquide de frein, lave-glace.</li>
        <li>Éclairage : vérifier régulièrement tous les feux. Balais d'essuie-glace en bon état.</li></ul>` },
      { h: "Voyants", html: `<ul>
        <li><b style="color:#ef4444">Rouge</b> : danger, s'arrêter au plus vite.</li>
        <li><b style="color:#f59e0b">Orange</b> : anomalie, à faire vérifier rapidement.</li>
        <li><b style="color:#22c55e">Vert</b> / <b style="color:#3b82f6">bleu</b> : information (feux allumés, régulateur…).</li></ul>` },
      { h: "Aides à la conduite (ADAS)", html: `<ul>
        <li><b>ABS</b> : roues non bloquées au freinage, direction conservée.</li>
        <li><b>ESP</b> : corrige les pertes de trajectoire.</li>
        <li><b>AFU</b> : aide au freinage d'urgence.</li>
        <li>Limiteur (vitesse maximale), régulateur (vitesse constante), régulateur adaptatif (garde la distance).</li>
        <li>Alerte de franchissement de ligne, détecteur d'angle mort : ce sont des aides, le conducteur reste responsable.</li></ul>` },
      { h: "Équipements obligatoires", html: `<ul><li>Gilet de haute visibilité et triangle de présignalisation.</li><li>Kit éthylotest : n'est plus sanctionné en cas d'absence.</li></ul>` },
    ],
  },
  {
    id: "S", icon: "🛡️", title: "Sécurité passagers et véhicule", intro: "Ceinture, enfants, chargement.",
    parts: [
      { h: "La ceinture", html: `<ul>
        <li>Obligatoire à toutes les places. Le conducteur est responsable des passagers mineurs.</li>
        <li>Bien placée : sur l'épaule (pas sur le cou) et basse sur le bassin, sans jeu.</li>
        <li>À 50 km/h, un choc sans ceinture équivaut à une chute de 3 étages.</li></ul>` },
      { h: "Les enfants", html: `<ul>
        <li>Système de retenue adapté jusqu'à 10 ans.</li>
        <li>Bébé dos à la route à l'avant : airbag passager désactivé obligatoirement.</li>
        <li>Activer les sécurités enfants des portières arrière.</li></ul>` },
      { h: "Le chargement", html: `<ul>
        <li>Ne pas dépasser le PTAC (case F.2 de la carte grise).</li>
        <li>Arrimer les objets lourds, dégager la vue arrière.</li>
        <li>Un chargement sur le toit ou une remorque modifie le freinage et la tenue de route.</li></ul>` },
    ],
  },
  {
    id: "E", icon: "🌱", title: "Environnement", intro: "Éco-conduite et réduction de la pollution.",
    parts: [
      { h: "Les gestes d'éco-conduite", html: `<ul>
        <li>Démarrer en douceur, passer les rapports tôt (2 000 tr/min diesel, 2 500 tr/min essence).</li>
        <li>Anticiper, utiliser le frein moteur, éviter les accélérations inutiles.</li>
        <li>Pneus bien gonflés, coffre de toit retiré quand il ne sert pas.</li>
        <li>Climatisation avec modération, couper le moteur lors d'un arrêt prolongé.</li></ul>
        <div class="tip">🌿 L'éco-conduite peut réduire la consommation de 10 à 20 % et rend la conduite plus sûre.</div>` },
      { h: "Pollution et réglementation", html: `<ul>
        <li>Vignette <b>Crit'Air</b> : classe les véhicules selon leurs émissions, exigée dans les ZFE et lors des pics de pollution.</li>
        <li>Klaxon interdit en agglomération sauf danger immédiat.</li>
        <li>Ne rien jeter par la fenêtre : amende jusqu'à 135 €.</li></ul>` },
    ],
  },
];
