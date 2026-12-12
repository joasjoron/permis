/* ============================================================
   Panneaux et scènes dessinés en SVG (aucune image externe)
   ============================================================ */
(function () {
  const RED = "#d62828", BLUE = "#1d4ed8", YEL = "#fbbf24", BLK = "#111";

  const svg = (inner, vb = "0 0 100 100") =>
    `<svg viewBox="${vb}" xmlns="http://www.w3.org/2000/svg" role="img">${inner}</svg>`;

  // ---------- Formes de base ----------
  const tri = (c) => `<path d="M50 7 L94 86 H6 Z" fill="#fff" stroke="${RED}" stroke-width="8" stroke-linejoin="round"/>${c}`;
  const triDown = (c = "") => `<path d="M6 12 H94 L50 90 Z" fill="#fff" stroke="${RED}" stroke-width="8" stroke-linejoin="round"/>${c}`;
  const ring = (c) => `<circle cx="50" cy="50" r="43" fill="#fff" stroke="${RED}" stroke-width="10"/>${c}`;
  const ringBlue = (c) => `<circle cx="50" cy="50" r="43" fill="${BLUE}" stroke="${RED}" stroke-width="10"/>${c}`;
  const blue = (c) => `<circle cx="50" cy="50" r="45" fill="${BLUE}" stroke="#fff" stroke-width="3"/>${c}`;
  const square = (c, fill = BLUE) => `<rect x="6" y="6" width="88" height="88" rx="8" fill="${fill}" stroke="#fff" stroke-width="3"/>${c}`;
  const diamond = (c = "") => `<rect x="20" y="20" width="60" height="60" fill="#fff" transform="rotate(45 50 50)"/><rect x="28" y="28" width="44" height="44" fill="${YEL}" transform="rotate(45 50 50)"/>${c}`;

  // ---------- Pictos ----------
  const car = (x, y, s = 1, col = BLK) =>
    `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-16 2 Q-16 -2 -12 -3 L-7 -10 Q-5 -12 -2 -12 H5 Q8 -12 10 -9 L13 -3 Q16 -2 16 2 V7 H-16Z" fill="${col}"/><path d="M-6 -9 H-1 V-4 H-9Z M2 -9 H6 Q7 -9 8 -7 L10 -4 H2Z" fill="#fff"/><circle cx="-9" cy="8" r="4" fill="${col}" stroke="#fff" stroke-width="1.5"/><circle cx="9" cy="8" r="4" fill="${col}" stroke="#fff" stroke-width="1.5"/></g>`;
  const walker = (x, y, s = 1, col = BLK) =>
    `<g transform="translate(${x} ${y}) scale(${s})" fill="${col}" stroke="${col}" stroke-linecap="round"><circle cx="0" cy="-16" r="4.5" stroke="none"/><path d="M0 -10 L-2 4 M-2 4 L-8 16 M-2 4 L5 15 M-1 -7 L-9 0 M-1 -7 L7 -1" stroke-width="4.5" fill="none"/></g>`;
  const bike = (x, y, s = 1, col = "#fff") =>
    `<g transform="translate(${x} ${y}) scale(${s})" fill="none" stroke="${col}" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="-12" cy="6" r="8"/><circle cx="12" cy="6" r="8"/><path d="M-12 6 L-4 -8 H8 L12 6 M-4 -8 L1 6 L8 -8 M-6 -12 H-1"/></g>`;
  const arrow = (d, col = "#fff") => `<path d="${d}" fill="none" stroke="${col}" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>`;

  const SIGNS = {
    // --- Danger ---
    danger: { cat: "Danger", name: "Autre danger", desc: "Danger non signalé par un panneau spécifique. Un panonceau précise souvent sa nature.", svg: () => tri(`<rect x="45" y="32" width="10" height="30" rx="4" fill="${BLK}"/><circle cx="50" cy="72" r="5.5" fill="${BLK}"/>`) },
    prioriteDroite: { cat: "Danger", name: "Priorité à droite", desc: "Intersection où vous devez céder le passage aux véhicules venant de votre droite.", svg: () => tri(`<path d="M37 42 L63 74 M63 42 L37 74" stroke="${BLK}" stroke-width="8" stroke-linecap="round"/>`) },
    prioriteePonctuelle: { cat: "Danger", name: "Intersection où vous êtes prioritaire", desc: "Au prochain carrefour seulement, les usagers des routes à droite et à gauche doivent vous céder le passage.", svg: () => tri(`<path d="M50 36 V78" stroke="${BLK}" stroke-width="10"/><path d="M34 58 H66" stroke="${BLK}" stroke-width="5"/>`) },
    virageDroite: { cat: "Danger", name: "Virage à droite", desc: "Annonce un virage dangereux à droite : ralentir avant d'y entrer.", svg: () => tri(`<path d="M42 78 V58 Q42 44 58 40" fill="none" stroke="${BLK}" stroke-width="8" stroke-linecap="round"/><path d="M52 32 L62 40 L52 48" fill="none" stroke="${BLK}" stroke-width="6" stroke-linejoin="round"/>`) },
    glissant: { cat: "Danger", name: "Chaussée glissante", desc: "Risque de dérapage (pluie, verglas, gravillons…) : réduire la vitesse et éviter les manœuvres brusques.", svg: () => tri(`${car(50, 48, 1)}<path d="M38 66 q4 -6 0 -12 M50 76 q5 -8 0 -16 M62 66 q-4 -6 0 -12" fill="none" stroke="${BLK}" stroke-width="3.5" stroke-linecap="round"/>`) },
    pietons: { cat: "Danger", name: "Passage pour piétons", desc: "Annonce un passage piétons : redoubler d'attention et être prêt à s'arrêter.", svg: () => tri(`${walker(50, 60, 1.25)}<path d="M28 80 H72" stroke="${BLK}" stroke-width="4"/>`) },
    feux: { cat: "Danger", name: "Feux tricolores", desc: "Annonce une signalisation lumineuse, souvent placée avant un carrefour peu visible.", svg: () => tri(`<rect x="41" y="34" width="18" height="44" rx="5" fill="${BLK}"/><circle cx="50" cy="42" r="5" fill="${RED}"/><circle cx="50" cy="56" r="5" fill="${YEL}"/><circle cx="50" cy="70" r="5" fill="#22c55e"/>`) },
    giratoire: { cat: "Danger", name: "Carrefour à sens giratoire", desc: "Annonce un rond-point. Associé au « Cédez le passage », les véhicules déjà sur l'anneau sont prioritaires.", svg: () => tri(`<g fill="none" stroke="${BLK}" stroke-width="5" stroke-linecap="round"><path d="M38 66 A14 14 0 0 1 44 46"/><path d="M58 44 A14 14 0 0 1 64 62"/><path d="M58 74 A14 14 0 0 1 40 72"/></g><path d="M44 46 l-1 -7 l7 3z M64 62 l6 2 l-5 5z M40 72 l-6 -3 l5 -4z" fill="${BLK}"/>`) },

    // --- Intersection / priorité ---
    stop: { cat: "Priorité", name: "Stop", desc: "Arrêt obligatoire à la limite de la chaussée abordée (ligne blanche), puis céder le passage à tous.", svg: () => { const p = []; for (let i = 0; i < 8; i++) { const a = Math.PI / 8 + i * Math.PI / 4; p.push((50 + 46 * Math.cos(a)).toFixed(1) + "," + (50 + 46 * Math.sin(a)).toFixed(1)); } return `<polygon points="${p.join(" ")}" fill="${RED}" stroke="#fff" stroke-width="4"/><text x="50" y="60" text-anchor="middle" font-family="Arial, sans-serif" font-weight="900" font-size="27" fill="#fff">STOP</text>`; } },
    cedez: { cat: "Priorité", name: "Cédez le passage", desc: "Céder le passage aux usagers de la route abordée. L'arrêt n'est obligatoire que si quelqu'un arrive.", svg: () => triDown() },
    routePrioritaire: { cat: "Priorité", name: "Route prioritaire", desc: "Vous êtes prioritaire à toutes les intersections jusqu'au panneau de fin.", svg: () => diamond() },
    finRoutePrioritaire: { cat: "Priorité", name: "Fin de route prioritaire", desc: "La priorité s'arrête : la priorité à droite peut s'appliquer de nouveau.", svg: () => diamond(`<path d="M30 70 L70 30" stroke="${BLK}" stroke-width="7"/>`) },

    // --- Interdiction ---
    sensInterdit: { cat: "Interdiction", name: "Sens interdit", desc: "Accès interdit à tout véhicule dans ce sens.", svg: () => `<circle cx="50" cy="50" r="46" fill="${RED}" stroke="#fff" stroke-width="3"/><rect x="20" y="42" width="60" height="16" fill="#fff"/>` },
    interditTous: { cat: "Interdiction", name: "Circulation interdite", desc: "Circulation interdite à tout véhicule, dans les deux sens. Les piétons peuvent passer.", svg: () => ring("") },
    vitesse50: { cat: "Interdiction", name: "Limitation à 50 km/h", desc: "Vitesse maximale autorisée : 50 km/h.", svg: () => ring(`<text x="50" y="63" text-anchor="middle" font-family="Arial, sans-serif" font-weight="900" font-size="38" fill="${BLK}">50</text>`) },
    vitesse30: { cat: "Interdiction", name: "Limitation à 30 km/h", desc: "Vitesse maximale autorisée : 30 km/h.", svg: () => ring(`<text x="50" y="63" text-anchor="middle" font-family="Arial, sans-serif" font-weight="900" font-size="38" fill="${BLK}">30</text>`) },
    vitesse80: { cat: "Interdiction", name: "Limitation à 80 km/h", desc: "Vitesse maximale autorisée : 80 km/h.", svg: () => ring(`<text x="50" y="63" text-anchor="middle" font-family="Arial, sans-serif" font-weight="900" font-size="38" fill="${BLK}">80</text>`) },
    depassementInterdit: { cat: "Interdiction", name: "Dépassement interdit", desc: "Interdit de dépasser les véhicules à moteur, sauf les deux-roues sans side-car.", svg: () => ring(`${car(36, 48, 0.95, RED)}${car(64, 48, 0.95, BLK)}`) },
    tournerGaucheInterdit: { cat: "Interdiction", name: "Interdiction de tourner à gauche", desc: "Interdit de tourner à gauche à la prochaine intersection (le demi-tour aussi).", svg: () => ring(`${arrow("M58 76 V48 Q58 38 46 38 H36", BLK)}<path d="M40 28 L30 38 L40 48" fill="none" stroke="${BLK}" stroke-width="7" stroke-linejoin="round"/><path d="M24 24 L76 76" stroke="${RED}" stroke-width="8"/>`) },
    stationnementInterdit: { cat: "Interdiction", name: "Stationnement interdit", desc: "Stationnement interdit, mais l'arrêt (bref, conducteur à proximité) reste autorisé.", svg: () => ringBlue(`<path d="M22 22 L78 78" stroke="${RED}" stroke-width="10"/>`) },
    arretInterdit: { cat: "Interdiction", name: "Arrêt et stationnement interdits", desc: "Interdit de s'arrêter et de stationner du côté où est placé le panneau.", svg: () => ringBlue(`<path d="M22 22 L78 78 M78 22 L22 78" stroke="${RED}" stroke-width="10"/>`) },
    finInterdictions: { cat: "Interdiction", name: "Fin de toutes les interdictions", desc: "Fin des interdictions précédemment signalées aux véhicules en mouvement.", svg: () => `<circle cx="50" cy="50" r="45" fill="#fff" stroke="#555" stroke-width="2"/><path d="M24 70 L70 24 M30 76 L76 30 M36 82 L82 36" stroke="#555" stroke-width="4"/>` },

    // --- Obligation ---
    obligationDroite: { cat: "Obligation", name: "Obligation de tourner à droite", desc: "Direction obligatoire à la prochaine intersection : à droite.", svg: () => blue(`${arrow("M42 78 V52 Q42 40 56 40 H64")}<path d="M60 28 L74 40 L60 52" fill="#fff"/>`) },
    obligationToutDroit: { cat: "Obligation", name: "Obligation d'aller tout droit", desc: "Direction obligatoire : tout droit.", svg: () => blue(`${arrow("M50 80 V38")}<path d="M36 42 L50 22 L64 42Z" fill="#fff"/>`) },
    pisteCyclable: { cat: "Obligation", name: "Piste cyclable obligatoire", desc: "Piste ou bande obligatoire pour les cycles, interdite aux autres véhicules.", svg: () => blue(bike(50, 50, 1.2)) },
    vitesseMini: { cat: "Obligation", name: "Vitesse minimale 30", desc: "Vitesse minimale obligatoire (hors conditions qui l'empêchent).", svg: () => blue(`<text x="50" y="63" text-anchor="middle" font-family="Arial, sans-serif" font-weight="900" font-size="38" fill="#fff">30</text>`) },

    // --- Indication ---
    zone30: { cat: "Indication", name: "Zone 30", desc: "Entrée d'une zone où la vitesse est limitée à 30 km/h dans toutes les rues.", svg: () => `<rect x="10" y="4" width="80" height="92" rx="6" fill="#fff" stroke="#999" stroke-width="2"/><circle cx="50" cy="38" r="25" fill="#fff" stroke="${RED}" stroke-width="7"/><text x="50" y="47" text-anchor="middle" font-family="Arial" font-weight="900" font-size="24" fill="${BLK}">30</text><text x="50" y="86" text-anchor="middle" font-family="Arial" font-weight="900" font-size="18" fill="${BLK}">ZONE</text>` },
    zoneRencontre: { cat: "Indication", name: "Zone de rencontre", desc: "Piétons prioritaires et autorisés sur la chaussée ; vitesse limitée à 20 km/h.", svg: () => `<rect x="8" y="4" width="84" height="92" rx="6" fill="#fff" stroke="#999" stroke-width="2"/><rect x="14" y="10" width="72" height="56" rx="4" fill="${BLUE}"/>${walker(32, 44, .85, "#fff")}<circle cx="64" cy="40" r="15" fill="#fff" stroke="${RED}" stroke-width="4"/><text x="64" y="46" text-anchor="middle" font-family="Arial" font-weight="900" font-size="15" fill="${BLK}">20</text><text x="50" y="86" text-anchor="middle" font-family="Arial" font-weight="900" font-size="12" fill="${BLK}">RENCONTRE</text>` },
    parking: { cat: "Indication", name: "Parking", desc: "Lieu aménagé pour le stationnement.", svg: () => square(`<text x="50" y="74" text-anchor="middle" font-family="Arial" font-weight="900" font-size="64" fill="#fff">P</text>`) },
    impasse: { cat: "Indication", name: "Impasse", desc: "Voie sans issue.", svg: () => square(`<rect x="44" y="34" width="12" height="48" fill="#fff"/><rect x="26" y="20" width="48" height="14" fill="${RED}"/>`) },
    autoroute: { cat: "Indication", name: "Autoroute", desc: "Début d'autoroute : 130 km/h max par temps sec, interdit aux piétons, cycles, cyclomoteurs…", svg: () => square(`<path d="M30 86 L44 30 M70 86 L56 30" stroke="#fff" stroke-width="6"/><path d="M50 84 V74 M50 66 V58 M50 50 V44" stroke="#fff" stroke-width="4"/><path d="M18 30 H82" stroke="#fff" stroke-width="6"/><path d="M24 30 V24 M76 30 V24" stroke="#fff" stroke-width="5"/>`) },
    agglo: { cat: "Indication", name: "Entrée d'agglomération", desc: "Début d'agglomération : vitesse limitée à 50 km/h sauf indication contraire.", svg: () => `<rect x="4" y="26" width="92" height="48" rx="5" fill="#fff" stroke="${RED}" stroke-width="5"/><text x="50" y="58" text-anchor="middle" font-family="Arial" font-weight="900" font-size="20" fill="${BLK}">VILLE</text>` },
    finAgglo: { cat: "Indication", name: "Sortie d'agglomération", desc: "Fin d'agglomération : la vitesse hors agglomération reprend (80 km/h en règle générale).", svg: () => `<rect x="4" y="26" width="92" height="48" rx="5" fill="#fff" stroke="${RED}" stroke-width="5"/><text x="50" y="58" text-anchor="middle" font-family="Arial" font-weight="900" font-size="20" fill="${BLK}">VILLE</text><path d="M10 70 L90 30" stroke="${RED}" stroke-width="6"/>` },
  };

  // ---------- Scènes animées pour les questions ----------
  function baseRoad(opts = {}) {
    const sky = opts.night ? "#0b1530" : (opts.dark ? "#64748b" : "#7dd3fc");
    const grass = opts.night ? "#0f2a1a" : (opts.snow ? "#e2e8f0" : "#22c55e");
    return `<rect width="320" height="190" fill="${sky}"/>
      <rect y="78" width="320" height="112" fill="${grass}"/>
      <path d="M130 78 H190 L300 190 H20 Z" fill="${opts.night ? "#1e293b" : "#475569"}"/>
      <path d="M160 82 V190" stroke="#f8fafc" stroke-width="3" stroke-dasharray="12 8" class="dash-move"/>
      <path d="M134 80 L28 190 M186 80 L292 190" stroke="#f8fafc" stroke-width="2.5"/>`;
  }
  const carBack = (x, y, s = 1, col = "#ef4444", lights = false) =>
    `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-26" y="-14" width="52" height="30" rx="8" fill="${col}"/><rect x="-20" y="-24" width="40" height="14" rx="5" fill="${col}" opacity=".85"/><rect x="-17" y="-21" width="34" height="9" rx="3" fill="#bae6fd"/><rect x="-24" y="-4" width="10" height="6" rx="2" fill="${lights ? "#fecaca" : "#7f1d1d"}"/><rect x="14" y="-4" width="10" height="6" rx="2" fill="${lights ? "#fecaca" : "#7f1d1d"}"/><rect x="-24" y="14" width="10" height="8" rx="2" fill="#111"/><rect x="14" y="14" width="10" height="8" rx="2" fill="#111"/></g>`;

  function trafficLight(state) {
    const on = { rouge: "#ef4444", orange: "#f59e0b", vert: "#22c55e" };
    const blink = state === "orange-clignotant";
    const lamp = (c, cy) => {
      const active = state === c || (blink && c === "orange");
      return `<circle cx="262" cy="${cy}" r="9" fill="${active ? on[c] : "#1f2937"}" ${active && blink ? 'class="blink"' : ""} ${active ? `style="filter:drop-shadow(0 0 6px ${on[c]})"` : ""}/>`;
    };
    return `<rect x="258" y="80" width="8" height="70" fill="#334155"/><rect x="249" y="22" width="26" height="64" rx="7" fill="#0f172a"/>${lamp("rouge", 36)}${lamp("orange", 54)}${lamp("vert", 72)}`;
  }

  function scene(name) {
    const [kind, arg] = name.split(":");
    let s = "";
    switch (kind) {
      case "rain": {
        s = baseRoad({ dark: true }) + `<g class="drive">${carBack(160, 140, 1, "#3b82f6", true)}</g><g class="rain">`;
        for (let i = 0; i < 40; i++) { const x = (i * 37) % 330, d = ((i * 13) % 10) / 10; s += `<line x1="${x}" y1="0" x2="${x - 4}" y2="12" style="animation-delay:-${d}s"/>`; }
        s += `</g><path d="M60 175 q40 -6 80 0 q40 6 80 0" stroke="#cbd5e1" stroke-width="3" fill="none" opacity=".5"/>`;
        break;
      }
      case "fog": {
        s = baseRoad({ dark: true }) + carBack(160, 120, .7, "#ef4444", true) + `<g class="fog">`;
        for (let i = 0; i < 6; i++) s += `<rect x="${-40 + i * 20}" y="${50 + i * 22}" width="420" height="30" rx="15" fill="#e2e8f0" opacity=".55"/>`;
        s += `</g>`;
        break;
      }
      case "night": {
        s = baseRoad({ night: true }) + `<circle cx="270" cy="30" r="14" fill="#fef3c7"/><circle cx="276" cy="26" r="13" fill="#0b1530"/>` +
          `<path d="M150 190 L120 80 H200 L170 190Z" fill="#fef9c3" opacity=".18"/>` +
          `<g class="pulse-soft"><circle cx="150" cy="92" r="4" fill="#fff"/><circle cx="170" cy="92" r="4" fill="#fff"/></g>`;
        for (let i = 0; i < 20; i++) s += `<circle cx="${(i * 53) % 320}" cy="${(i * 17) % 60}" r="1.2" fill="#fff" class="blink" style="animation-delay:-${i % 7 / 7}s"/>`;
        break;
      }
      case "snow": {
        s = baseRoad({ snow: true, dark: true }) + carBack(160, 140, 1, "#16a34a", true) + `<g class="snow">`;
        for (let i = 0; i < 36; i++) s += `<circle cx="${(i * 29) % 320}" cy="0" r="${1.5 + (i % 3)}" style="animation-delay:-${(i % 9) / 2}s"/>`;
        s += `</g>`;
        break;
      }
      case "light":
        s = baseRoad() + `<path d="M120 112 H200" stroke="#fff" stroke-width="5"/>` + trafficLight(arg) + `<g class="drive">${carBack(160, 150, 1, "#3b82f6")}</g>`;
        break;
      case "crosswalk": {
        s = baseRoad();
        for (let i = 0; i < 7; i++) s += `<rect x="${92 + i * 20}" y="122" width="12" height="20" fill="#f8fafc"/>`;
        s += `<g class="cross">${walker(80, 120, 1.3, "#0f172a")}</g>${carBack(160, 172, .8, "#a855f7")}`;
        break;
      }
      case "highway":
        s = `<rect width="320" height="190" fill="#7dd3fc"/><rect y="70" width="320" height="120" fill="#22c55e"/><path d="M110 70 H210 L330 190 H-10 Z" fill="#475569"/><path d="M143 72 L80 190 M177 72 L240 190" stroke="#f8fafc" stroke-width="3" stroke-dasharray="12 8" class="dash-move"/><path d="M112 72 L-6 190 M208 72 L326 190" stroke="#f8fafc" stroke-width="3"/>` +
          carBack(86, 160, .7, "#ef4444") + `<g class="drive">${carBack(160, 160, .7, "#3b82f6")}</g>` + carBack(232, 130, .5, "#f59e0b");
        break;
      case "roundabout":
        s = `<rect width="320" height="190" fill="#22c55e"/><path d="M0 80 H320 V110 H0Z M145 0 H175 V190 H145Z" fill="#475569"/><circle cx="160" cy="95" r="58" fill="#475569"/><circle cx="160" cy="95" r="26" fill="#16a34a" stroke="#f8fafc" stroke-width="3"/>` +
          `<g style="transform-origin:160px 95px;animation:spin 6s linear infinite reverse"><rect x="148" y="46" width="22" height="12" rx="3" fill="#ef4444"/></g>` +
          `<rect x="150" y="160" width="20" height="12" rx="3" fill="#3b82f6" transform="rotate(90 160 166)"/><path d="M140 150 H180" stroke="#fff" stroke-width="3" stroke-dasharray="5 4"/>`;
        break;
      case "accident":
        s = baseRoad() + carBack(160, 120, .8, "#64748b", true) +
          `<g class="blink"><rect x="122" y="112" width="12" height="7" fill="#f59e0b"/><rect x="186" y="112" width="12" height="7" fill="#f59e0b"/></g>` +
          `<g class="pulse-soft"><path d="M160 150 L174 176 H146Z" fill="none" stroke="#ef4444" stroke-width="4"/></g>`;
        break;
      case "cyclist":
        s = baseRoad() + `<g style="animation:driveCar 5s ease-in-out infinite">${bike(205, 130, 1.1, "#0f172a")}</g>` + carBack(140, 162, .9, "#ef4444") +
          `<path d="M170 130 H198" stroke="#fbbf24" stroke-width="2" stroke-dasharray="3 3"/><text x="170" y="122" font-size="10" font-weight="700" fill="#0f172a">≥ 1,5 m</text>`;
        break;
      default:
        s = baseRoad();
    }
    return svg(s, "0 0 320 190").replace("<svg", '<svg class="scene" preserveAspectRatio="xMidYMid slice"');
  }

  window.Signs = {
    all: SIGNS,
    get(id) { const s = SIGNS[id]; return s ? svg(s.svg()) : ""; },
    scene,
  };
})();
