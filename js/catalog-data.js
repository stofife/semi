/* SemiTech Product & Flo-Blast 2026 Catalogue Data (SK / CZ / EN)
 * Sourced from http://semi.sk/ and Flo-Blast Nozzle Engineering 2026 Brochure
 */
window.SEMITECH_DATA = (function () {
  var categories = [
    {
      id: "all",
      label: { sk: "Všetko", cs: "Vše", en: "All" }
    },
    {
      id: "equipment",
      label: { sk: "Otryskávacie zariadenia", cs: "Otryskávací zařízení", en: "Blasting Equipment" }
    },
    {
      id: "nozzles",
      label: { sk: "Trysky Flo-Blast™", cs: "Trysky Flo-Blast™", en: "Flo-Blast™ Nozzles" }
    },
    {
      id: "masks",
      label: { sk: "Ochranné masky a klíma", cs: "Ochranné masky a klima", en: "Masks & Climate Control" }
    },
    {
      id: "filters-ppe",
      label: { sk: "Filtre a ochranné odevy", cs: "Filtry a ochranné oděvy", en: "Filters & Protective Wear" }
    },
    {
      id: "hoses",
      label: { sk: "Hadice a spojky", cs: "Hadice a spojky", en: "Hoses & Couplings" }
    },
    {
      id: "halls-abrasives",
      label: { sk: "Haly, kabínky a abrazíva", cs: "Haly, kabiny a abraziva", en: "Halls, Cabins & Abrasives" }
    }
  ];

  var products = [
    /* ===================== EQUIPMENT (from semi.sk) ===================== */
    {
      id: "pilot-pots",
      category: "equipment",
      source: "semi",
      badge: { sk: "12 bar • Mobilné", cs: "12 bar • Mobilní", en: "12 bar • Mobile" },
      name: {
        sk: "Otryskávacie kotly Pilot 60 / 100 / 200 / 300 l",
        cs: "Otryskávací kotle Pilot 60 / 100 / 200 / 300 l",
        en: "Pilot Blasting Pressure Vessels 60 / 100 / 200 / 300 L"
      },
      summary: {
        sk: "Mobilné otryskávacie tlakové nádoby navrhnuté pre všetky druhy abrazíva. Max. pracovný tlak 12 bar. Súčasťou zostavy je stop ventil RMS a dávkovací ventil abrazíva FSV.",
        cs: "Mobilní otryskávací tlakové nádoby navržené pro všechny druhy abraziva. Max. pracovní tlak 12 bar. Součástí sestavy je stop ventil RMS a dávkovací ventil abraziva FSV.",
        en: "Mobile abrasive blasting pressure vessels engineered for all abrasive media. Rated up to 12 bar working pressure. Includes RMS deadman stop valve and FSV abrasive metering valve."
      },
      image: "img/kotle.jpg",
      gallery: ["img/kotle.jpg", "img/products/1_1_1.jpg", "img/products/1_1_2.jpg", "img/products/1_1_3.jpg"],
      tableTitle: {
        sk: "Kotol Pilot obsahuje: Stop ventil RMS, Dávkovací ventil FSV",
        cs: "Kotel Pilot obsahuje: Stop ventil RMS, Dávkovací ventil FSV",
        en: "Pilot vessel includes: RMS Stop Valve, FSV Metering Valve"
      },
      variants: [
        { pos: "111", code: "PTK 60", desc: { sk: "PILOT 60 lit. — Ø 355 × 1135 mm, 65 kg", cs: "PILOT 60 l — Ø 355 × 1135 mm, 65 kg", en: "PILOT 60 L — Ø 355 × 1135 mm, 65 kg" } },
        { pos: "112", code: "PTK 100", desc: { sk: "PILOT 100 lit. — Ø 480 × 1170 mm, 90 kg", cs: "PILOT 100 l — Ø 480 × 1170 mm, 90 kg", en: "PILOT 100 L — Ø 480 × 1170 mm, 90 kg" } },
        { pos: "113", code: "PTK 200", desc: { sk: "PILOT 200 lit. — Ø 610 × 1350 mm, 175 kg", cs: "PILOT 200 l — Ø 610 × 1350 mm, 175 kg", en: "PILOT 200 L — Ø 610 × 1350 mm, 175 kg" } },
        { pos: "114", code: "PTK 300", desc: { sk: "PILOT 300 lit. — veľkokapacitný tlakový kotol, 12 bar", cs: "PILOT 300 l — velkokapacitní tlakový kotel, 12 bar", en: "PILOT 300 L — high-capacity pressure vessel, 12 bar" } },
        { pos: "115", code: "RMS", desc: { sk: "Stop ventil RMS (diaľkové ovládanie)", cs: "Stop ventil RMS (dálkové ovládání)", en: "RMS Remote Stop Valve" } },
        { pos: "116", code: "FSV", desc: { sk: "Dávkovací ventil abrazíva FSV", cs: "Dávkovací ventil abraziva FSV", en: "FSV Abrasive Metering Valve" } }
      ]
    },
    {
      id: "stop-valves-accessories",
      category: "equipment",
      source: "semi",
      badge: { sk: "Príslušenstvo", cs: "Příslušenství", en: "Accessories" },
      name: {
        sk: "Stop ventil Spartan, Combi, páky a príslušenstvo",
        cs: "Stop ventil Spartan, Combi, páky a příslušenství",
        en: "Spartan & Combi Stop Valves, Deadman Handles & Accessories"
      },
      summary: {
        sk: "Stop ventil Spartan priamo stláča hadicu s abrazívom a udržuje natlakovaný kotol — prináša výraznú úsporu stlačeného vzduchu a abrazíva. V ponuke aj Combi ventil, páky CRV/RMC, odlučovač vody, tlmič hluku a lampa 12V DC.",
        cs: "Stop ventil Spartan přímo stlačuje hadici s abrazivem a udržuje natlakovaný kotel — přináší výraznou úsporu stlačeného vzduchu a abraziva. V nabídce také Combi ventil, páky CRV/RMC, odlučovač vody, tlumič hluku a lampa 12V DC.",
        en: "The Spartan pinch valve clamps the blast hose directly while keeping the blast pot pressurized—saving compressed air and abrasive media. Also includes Combi valve, CRV/RMC deadman levers, water separator, silencer, and 12V DC blast lamp."
      },
      image: "img/products/1_2_1.jpg",
      gallery: [
        "img/products/1_2_1.jpg",
        "img/products/1_2_2.jpg",
        "img/products/1_2_3.jpg",
        "img/products/1_2_4.jpg",
        "img/products/1_2_5.jpg",
        "img/products/1_2_6.jpg",
        "img/products/1_2_7.jpg"
      ],
      tableTitle: {
        sk: "Mobilné zariadenia a príslušenstvo",
        cs: "Mobilní zařízení a příslušenství",
        en: "Mobile Blasting Valves & Accessories"
      },
      variants: [
        { pos: "121", code: "SVS", desc: { sk: "Stop ventil Spartan", cs: "Stop ventil Spartan", en: "Spartan Pinch Stop Valve" } },
        { pos: "122", code: "SVC", desc: { sk: "Stop ventil Combi", cs: "Stop ventil Combi", en: "Combi Stop Valve" } },
        { pos: "123", code: "CRV", desc: { sk: "Stop páka CRV", cs: "Stop páka CRV", en: "CRV Deadman Handle" } },
        { pos: "124", code: "SPP", desc: { sk: "Stop páka RMC", cs: "Stop páka RMC", en: "RMC Deadman Handle" } },
        { pos: "125", code: "WAP", desc: { sk: "Odlučovač vody", cs: "Odlučovač vody", en: "Moisture / Water Separator" } },
        { pos: "126", code: "THP", desc: { sk: "Tlmič hluku", cs: "Tlumič hluku", en: "Exhaust Silencer / Muffler" } },
        { pos: "127", code: "LLP", desc: { sk: "Otryskávacia lampa 12V DC", cs: "Otryskávací lampa 12V DC", en: "12V DC Nozzle Blast Lamp" } }
      ]
    },

    /* ===================== HOSES & COUPLINGS (from semi.sk) ===================== */
    {
      id: "blast-hoses-couplings",
      category: "hoses",
      source: "semi",
      badge: { sk: "2 oplety • 12 bar", cs: "2 oplety • 12 bar", en: "2-Ply • 12 bar" },
      name: {
        sk: "Otryskávacie hadice a spojky (Nylon / Bronz)",
        cs: "Otryskávací hadice a spojky (Nylon / Bronz)",
        en: "Abrasive Blast Hoses & Couplings (Nylon / Bronze)"
      },
      summary: {
        sk: "Vysoko oteruvzdorné antistatické otryskávacie hadice s dvoma opletmi (vrátane Semperit SM1) v rozmeroch Ø 25/40 a Ø 32/50, nylonové a bronzové rýchlospojky a náhradné tesnenia.",
        cs: "Vysoce otěruvzdorné antistatické otryskávací hadice se dvěma oplety (včetně Semperit SM1) v rozměrech Ø 25/40 a Ø 32/50, nylonové a bronzové rychlospojky a náhradní těsnění.",
        en: "High-abrasion-resistant antistatic 2-ply blast hoses (including Semperit SM1) in Ø 25/40 and Ø 32/50 sizes, paired with Nylon or Bronze quick couplings and replacement gaskets."
      },
      image: "img/products/1_3_1.jpg",
      gallery: [
        "img/products/1_3_1.jpg",
        "img/products/1_3_2.jpg",
        "img/products/1_3_3.jpg",
        "img/products/1_3_4.jpg",
        "img/products/1_3_5.jpg"
      ],
      tableTitle: {
        sk: "Hadice, spojky a tesnenia",
        cs: "Hadice, spojky a těsnění",
        en: "Blast Hoses, Couplings & Seals"
      },
      variants: [
        { pos: "131", code: "OHP 25/40", desc: { sk: "Otryskávacia hadica Ø 25/40 mm, 2 oplety", cs: "Otryskávací hadice Ø 25/40 mm, 2 oplety", en: "Abrasive blast hose Ø 25/40 mm, 2-ply" } },
        { pos: "132", code: "OHP 32/50", desc: { sk: "Otryskávacia hadica Ø 32/50 mm, 2 oplety", cs: "Otryskávací hadice Ø 32/50 mm, 2 oplety", en: "Abrasive blast hose Ø 32/50 mm, 2-ply" } },
        { pos: "133", code: "SHN 25/40", desc: { sk: "Spojka hadicová Ø 25/40 — Nylon / Bronz", cs: "Spojka hadicová Ø 25/40 — Nylon / Bronz", en: "Hose coupling Ø 25/40 — Nylon / Bronze" } },
        { pos: "134", code: "SHN 32/50", desc: { sk: "Spojka hadicová Ø 32/50 — Nylon / Bronz", cs: "Spojka hadicová Ø 32/50 — Nylon / Bronz", en: "Hose coupling Ø 32/50 — Nylon / Bronze" } },
        { pos: "135", code: "Tesnenie Nylon", desc: { sk: "Tesnenie pre nylonové spojky", cs: "Těsnění pro nylonové spojky", en: "Gasket for Nylon couplings" } },
        { pos: "136", code: "Tesnenie Bronz", desc: { sk: "Tesnenie pre bronzové spojky", cs: "Těsnění pro bronzové spojky", en: "Gasket for Bronze couplings" } }
      ]
    },
    {
      id: "breathing-air-hose",
      category: "hoses",
      source: "semi",
      badge: { sk: "20 m / 40 m", cs: "20 m / 40 m", en: "20 m / 40 m" },
      name: {
        sk: "Hadica pre prívod dýchacieho vzduchu (HPD)",
        cs: "Hadice pro přívod dýchacího vzduchu (HPD)",
        en: "Breathing Air Supply Hose (HPD)"
      },
      summary: {
        sk: "Pružná hadica s koncovkami a rýchlospojkami zabezpečujúca bezpečný prívod čistého vzduchu z uhlíkového filtra do ochrannej masky pracovníka.",
        cs: "Pružná hadice s koncovkami a rychlospojkami zajišťující bezpečný přívod čistého vzduchu z uhlíkového filtru do ochranné masky pracovníka.",
        en: "Flexible breathing-air hose with quick-connect couplings delivering clean filtered air from the carbon filter unit to the operator's helmet."
      },
      image: "img/products/3_3_1.jpg",
      gallery: ["img/products/3_3_1.jpg", "img/products/2_9_4.jpg"],
      tableTitle: {
        sk: "HPD Hadica pre dýchanie — obsahuje hadicu a rýchlospojky",
        cs: "HPD Hadice pro dýchání — obsahuje hadici a rychlospojky",
        en: "HPD Breathing Hose — includes hose & quick couplings"
      },
      variants: [
        { pos: "303", code: "HPD-20", desc: { sk: "Hadica pre dýchanie, dĺžka 20 m", cs: "Hadice pro dýchání, délka 20 m", en: "Breathing air hose, 20 m length" } },
        { pos: "303", code: "HPD-40", desc: { sk: "Hadica pre dýchanie, dĺžka 40 m", cs: "Hadice pro dýchání, délka 40 m", en: "Breathing air hose, 40 m length" } }
      ]
    },

    /* ===================== MASKS & CLIMATE (from semi.sk) ===================== */
    {
      id: "mask-panorama",
      category: "masks",
      source: "semi",
      badge: { sk: "Široký priezor", cs: "Široký průzor", en: "Wide Visor" },
      name: {
        sk: "Otryskávacia maska Panorama",
        cs: "Otryskávací maska Panorama",
        en: "Panorama Blasting Helmet"
      },
      summary: {
        sk: "Vyrobená z polyesteru vystuženého sklenými vláknami s gumovým poťahom skeletu proti nárazom abrazíva. Najväčšou výhodou je mimoriadne široký zorný uhol. Súčasťou je vesta Bizonyl a regulátor vzduchu.",
        cs: "Vyrobena z polyesteru vyztuženého skelnými vlákny s pryžovým potahem skeletu proti nárazům abraziva. Největší výhodou je mimořádně široký zorný úhel. Součástí je vesta Bizonyl a regulátor vzduchu.",
        en: "Fiberglass-reinforced polyester shell with rubber coating to dampen abrasive impact. Features an extra-wide panoramic field of view. Supplied with Bizonyl cape and air flow regulator."
      },
      image: "img/products/2_1_1.jpg",
      gallery: ["img/products/2_1_1.jpg"],
      tableTitle: {
        sk: "Maska Panorama obsahuje: vesta Bizonyl, regulátor vzduchu",
        cs: "Maska Panorama obsahuje: vesta Bizonyl, regulátor vzduchu",
        en: "Panorama Helmet includes: Bizonyl cape, air regulator"
      },
      variants: [
        { pos: "211", code: "OMP", desc: { sk: "Maska Panorama kompletná", cs: "Maska Panorama kompletní", en: "Panorama Helmet complete" } },
        { pos: "212", code: "FTP", desc: { sk: "Fólia tenká 343 × 130 mm", cs: "Fólie tenká 343 × 130 mm", en: "Thin outer tear-off lens 343 × 130 mm" } },
        { pos: "213", code: "FHP", desc: { sk: "Fólia ovál (vnútorná)", cs: "Fólie ovál (vnitřní)", en: "Oval inner lens" } }
      ]
    },
    {
      id: "mask-commander",
      category: "masks",
      source: "semi",
      badge: { sk: "Gumový skelet", cs: "Pryžový skelet", en: "Rubberized Shell" },
      name: {
        sk: "Otryskávacia maska Commander",
        cs: "Otryskávací maska Commander",
        en: "Commander Blasting Helmet"
      },
      summary: {
        sk: "Odolná maska z polyesteru vystuženého sklenými vláknami s gumovým poťahom skeletu tlmiacim nárazy abrazíva. Určená pre bežné otryskávacie práce. Vesta Bizonyl a regulátor vzduchu v cene.",
        cs: "Odolná maska z polyesteru vyztuženého skelnými vlákny s pryžovým potahem skeletu tlumícím nárazy abraziva. Určena pro běžné otryskávací práce. Vesta Bizonyl a regulátor vzduchu v ceně.",
        en: "Durable fiberglass-reinforced polyester helmet with impact-absorbing rubberized shell for general blasting tasks. Supplied with Bizonyl cape and air regulator."
      },
      image: "img/products/2_2_1.jpg",
      gallery: ["img/products/2_2_1.jpg"],
      tableTitle: {
        sk: "Maska Commander obsahuje: vesta Bizonyl, regulátor vzduchu",
        cs: "Maska Commander obsahuje: vesta Bizonyl, regulátor vzduchu",
        en: "Commander Helmet includes: Bizonyl cape, air regulator"
      },
      variants: [
        { pos: "221", code: "OMC", desc: { sk: "Maska Commander kompletná", cs: "Maska Commander kompletní", en: "Commander Helmet complete" } }
      ]
    },
    {
      id: "mask-titan-ii",
      category: "masks",
      source: "semi",
      badge: { sk: "Cena / Výkon", cs: "Cena / Výkon", en: "Best Value" },
      name: {
        sk: "Otryskávacia maska Titan II",
        cs: "Otryskávací maska Titan II",
        en: "Titan II Blasting Helmet"
      },
      summary: {
        sk: "Termoplastová maska vybavená vnútornou penovou výstelkou tlmiacou hluk otryskávania pre vysoký komfort pracovníka. Výborný pomer medzi kvalitou a cenou.",
        cs: "Termoplastová maska vybavená vnitřní pěnovou výstelkou tlumící hluk otryskávání pro vysoký komfort pracovníka. Výborný poměr mezi kvalitou a cenou.",
        en: "Thermoplastic blasting helmet with acoustic foam lining for noise reduction and operator comfort. Excellent quality-to-price ratio."
      },
      image: "img/products/2_3_1.jpg",
      gallery: ["img/products/2_3_1.jpg"],
      tableTitle: {
        sk: "Maska Titan II obsahuje: vesta nylon, regulátor vzduchu",
        cs: "Maska Titan II obsahuje: vesta nylon, regulátor vzduchu",
        en: "Titan II Helmet includes: nylon cape, air regulator"
      },
      variants: [
        { pos: "231", code: "OMT", desc: { sk: "Maska Titan II", cs: "Maska Titan II", en: "Titan II Helmet" } },
        { pos: "232", code: "FTT", desc: { sk: "Fólia tenká 343 × 130 mm", cs: "Fólie tenká 343 × 130 mm", en: "Thin outer lens 343 × 130 mm" } },
        { pos: "233", code: "FHT", desc: { sk: "Fólia vnútorná", cs: "Fólie vnitřní", en: "Inner protective lens" } }
      ]
    },
    {
      id: "mask-spartan",
      category: "masks",
      source: "semi",
      badge: { sk: "Panoramatická", cs: "Panoramatická", en: "Panoramic" },
      name: {
        sk: "Otryskávacia maska Spartan",
        cs: "Otryskávací maska Spartan",
        en: "Spartan Blasting Helmet"
      },
      summary: {
        sk: "Ľahká termoplastová maska s panoramatickým priezorom a vnútornou penovou výstelkou tlmiacou hluk otryskávania. Dodávaná s nylonovou vestou a regulátorom vzduchu.",
        cs: "Lehká termoplastová maska s panoramatickým průzorem a vnitřní pěnovou výstelkou tlumící hluk otryskávání. Dodávána s nylonovou vestou a regulátorem vzduchu.",
        en: "Lightweight thermoplastic helmet with panoramic visor and internal noise-damping foam liner. Includes nylon cape and air regulator."
      },
      image: "img/products/2_4_1.jpg",
      gallery: ["img/products/2_4_1.jpg"],
      tableTitle: {
        sk: "Maska Spartan obsahuje: vesta nylon, regulátor vzduchu",
        cs: "Maska Spartan obsahuje: vesta nylon, regulátor vzduchu",
        en: "Spartan Helmet includes: nylon cape, air regulator"
      },
      variants: [
        { pos: "241", code: "OMS", desc: { sk: "Maska Spartan", cs: "Maska Spartan", en: "Spartan Helmet" } },
        { pos: "242", code: "FTS", desc: { sk: "Fólia vonkajšia tenká", cs: "Fólie vnější tenká", en: "Thin outer lens" } },
        { pos: "243", code: "FHS", desc: { sk: "Fólia vnútorná hrubá", cs: "Fólie vnitřní silná", en: "Thick inner lens" } }
      ]
    },
    {
      id: "mask-nova-2000",
      category: "masks",
      source: "semi",
      badge: { sk: "Prémiové odhlučnenie", cs: "Prémiové odhlučnění", en: "Premium Acoustic" },
      name: {
        sk: "Otryskávacia maska NOVA 2000",
        cs: "Otryskávací maska NOVA 2000",
        en: "NOVA 2000 Blasting Helmet"
      },
      summary: {
        sk: "Revolučná koncepcia ochrany pracovníka pred hlukom. Ergonomický termoplastový skelet s viacvrstvovou penovou výstelkou pre celodenný komfort aj pri najnáročnejšom otryskávaní.",
        cs: "Revoluční koncepce ochrany pracovníka před hlukem. Ergonomický termoplastový skelet s vícevrstvou pěnovou výstelkou pro celodenní komfort i při nejnáročnějším otryskávání.",
        en: "Industry-leading acoustic protection and ergonomic comfort. Multi-layer foam padding reduces blasting noise fatigue during long shifts. Supplied with nylon cape and air regulator."
      },
      image: "img/products/2_5_1.jpg",
      gallery: ["img/products/2_5_1.jpg", "img/kolaz-safety.png"],
      tableTitle: {
        sk: "Maska NOVA 2000 obsahuje: vesta nylon, regulátor vzduchu",
        cs: "Maska NOVA 2000 obsahuje: vesta nylon, regulátor vzduchu",
        en: "NOVA 2000 Helmet includes: nylon cape, air regulator"
      },
      variants: [
        { pos: "251", code: "OMN", desc: { sk: "Maska NOVA 2000", cs: "Maska NOVA 2000", en: "NOVA 2000 Helmet" } },
        { pos: "252", code: "FTT", desc: { sk: "Fólia vonkajšia tenká", cs: "Fólie vnější tenká", en: "Thin outer tear-off lens" } },
        { pos: "253", code: "FHT", desc: { sk: "Fólia vnútorná hrubá", cs: "Fólie vnitřní silná", en: "Thick inner lens" } }
      ]
    },
    {
      id: "mask-astro",
      category: "masks",
      source: "semi",
      badge: { sk: "Rovný priezor", cs: "Rovný průzor", en: "Flat Visor" },
      name: {
        sk: "Otryskávacia maska ASTRO",
        cs: "Otryskávací maska ASTRO",
        en: "ASTRO Blasting Helmet"
      },
      summary: {
        sk: "Ekonomická termoplastová maska s veľkým rovným priezorom a jednoduchou penovou výstelkou tlmiacou hluk. Obsahuje nylonovú vestu a regulátor vzduchu.",
        cs: "Ekonomická termoplastová maska s velkým rovným průzorem a jednoduchou pěnovou výstelkou tlumící hluk. Obsahuje nylonovou vestu a regulátor vzduchu.",
        en: "Cost-effective thermoplastic helmet featuring a large flat visor and internal foam lining. Includes nylon cape and air regulator."
      },
      image: "img/products/2_6_1.jpg",
      gallery: ["img/products/2_6_1.jpg"],
      tableTitle: {
        sk: "Maska ASTRO obsahuje: vesta nylon, regulátor vzduchu",
        cs: "Maska ASTRO obsahuje: vesta nylon, regulátor vzduchu",
        en: "ASTRO Helmet includes: nylon cape, air regulator"
      },
      variants: [
        { pos: "261", code: "OMA", desc: { sk: "Maska ASTRO", cs: "Maska ASTRO", en: "ASTRO Helmet" } },
        { pos: "262", code: "FTA", desc: { sk: "Fólia tenká", cs: "Fólie tenká", en: "Thin outer lens" } },
        { pos: "263", code: "FHA", desc: { sk: "Fólia hrubá", cs: "Fólie silná", en: "Thick inner lens" } }
      ]
    },
    {
      id: "climate-regulators",
      category: "masks",
      source: "semi",
      badge: { sk: "Chladenie / Ohrev ±15 °C", cs: "Chlazení / Ohřev ±15 °C", en: "Cool / Heat ±15 °C" },
      name: {
        sk: "Regulátory klímy (Vortex, Pan Blast, Red, Blue)",
        cs: "Regulátory klimatu (Vortex, Pan Blast, Red, Blue)",
        en: "Climate Control Tubes (Vortex, Pan Blast, Red, Blue)"
      },
      summary: {
        sk: "Regulátory prívodu teplého alebo studeného vzduchu do masky dokážu vzduch ochladiť alebo ohriať až o cca 15 °C. Výrazne zvyšujú komfort pracovníka v horúcom aj chladnom prostredí.",
        cs: "Regulátory přívodu teplého nebo studeného vzduchu do masky dokážou vzduch ochladit nebo ohřát až o cca 15 °C. Výrazně zvyšují komfort pracovníka v horkém i chladném prostředí.",
        en: "Helmet climate control units that cool or heat supplied breathing air by up to ~15 °C, dramatically improving operator comfort in extreme summer or winter conditions."
      },
      image: "img/products/2_7_1.jpg",
      gallery: [
        "img/products/2_7_1.jpg",
        "img/products/2_8_1.jpg",
        "img/products/2_9_1.jpg",
        "img/products/2_9_2.jpg",
        "img/products/2_9_3.jpg"
      ],
      tableTitle: {
        sk: "Klimatizačné jednotky pre otryskávacie masky",
        cs: "Klimatizační jednotky pro otryskávací masky",
        en: "Climate Controllers for Blasting Helmets"
      },
      variants: [
        { pos: "271", code: "RKV", desc: { sk: "Regulátor klímy Vortex (pre Panorama a Commander)", cs: "Regulátor klimatu Vortex (pro Panorama a Commander)", en: "Vortex Climate Controller (for Panorama & Commander)" } },
        { pos: "281", code: "RKPA", desc: { sk: "Regulátor klímy Pan Blast (pre Titan II a Spartan)", cs: "Regulátor klimatu Pan Blast (pro Titan II a Spartan)", en: "Pan Blast Climate Controller (for Titan II & Spartan)" } },
        { pos: "291", code: "RK-RED", desc: { sk: "Regulátor klímy Red — ohrev vzduchu (pre Nova a Astro)", cs: "Regulátor klimatu Red — ohřev vzduchu (pro Nova a Astro)", en: "Red Climate Tube — Air Heater (for Nova & Astro)" } },
        { pos: "292", code: "RK-BLUE", desc: { sk: "Regulátor klímy Blue — chladenie vzduchu (pre Nova a Astro)", cs: "Regulátor klimatu Blue — chlazení vzduchu (pro Nova a Astro)", en: "Blue Climate Tube — Air Cooler (for Nova & Astro)" } }
      ]
    },

    /* ===================== FILTERS & PPE (from semi.sk) ===================== */
    {
      id: "carbon-filter-pbf",
      category: "filters-ppe",
      source: "semi",
      badge: { sk: "1–4 pracovníci", cs: "1–4 pracovníci", en: "1–4 Operators" },
      name: {
        sk: "Uhlíkový filter PBF 1-4",
        cs: "Uhlíkový filtr PBF 1-4",
        en: "Carbon Breathing Air Filter PBF 1-4"
      },
      summary: {
        sk: "Navrhnutý na odstraňovanie zvyškov vody, oleja a nečistôt zo vzduchu privedeného do masky až pre 4 pracovníkov. Obsahuje regulátor tlaku, bezpečnostný ventil, uhlíkovú patrónu a odvodňovací ventil. (Upozornenie: nefiltruje CO.)",
        cs: "Navržen k odstraňování zbytků vody, oleje a nečistot ze vzduchu přiváděného do masky až pro 4 pracovníky. Obsahuje regulátor tlaku, pojistný ventil, uhlíkovou patronu a odvodňovací ventil. (Upozornění: nefiltruje CO.)",
        en: "Removes moisture, oil mist, and particulates from compressed breathing air for up to 4 operators. Includes pressure regulator, relief valve, carbon cartridge, and drain valve. (Note: does not filter CO.)"
      },
      image: "img/galeria/semitech-filter-maska.jpg",
      gallery: ["img/galeria/semitech-filter-maska.jpg", "img/products/3_1_1.jpg", "img/products/3_1_2.jpg"],
      tableTitle: {
        sk: "PBF 1-4 obsahuje: regulátor tlaku, bezpeč. ventil, uhlíkovú patrónu, odvodňovací ventil",
        cs: "PBF 1-4 obsahuje: regulátor tlaku, pojistný ventil, uhlíkovou patronu, odvodňovací ventil",
        en: "PBF 1-4 includes: pressure regulator, safety valve, carbon cartridge, drain valve"
      },
      variants: [
        { pos: "301", code: "UFPB", desc: { sk: "Uhlíkový filter PBF 1-4 (pre 1–4 osoby)", cs: "Uhlíkový filtr PBF 1-4 (pro 1–4 osoby)", en: "PBF 1-4 Carbon Air Filter (1–4 operators)" } },
        { pos: "301.1", code: "UPPB", desc: { sk: "Náhradná uhlíková patróna do PBF 1-4", cs: "Náhradní uhlíková patrona do PBF 1-4", en: "Replacement carbon cartridge for PBF 1-4" } }
      ]
    },
    {
      id: "carbon-filter-baf",
      category: "filters-ppe",
      source: "semi",
      badge: { sk: "1–2 pracovníci", cs: "1–2 pracovníci", en: "1–2 Operators" },
      name: {
        sk: "Uhlíkový filter BAF (nástenný / mobilný)",
        cs: "Uhlíkový filtr BAF (nástěnný / mobilní)",
        en: "Carbon Breathing Air Filter BAF"
      },
      summary: {
        sk: "Kompaktný uhlíkový filter pre 1 až 2 pracovníkov s možnosťou montáže na stenu. Obsahuje regulátor tlaku, bezpečnostný ventil, uhlíkovú patrónu a odvodňovací ventil. (Upozornenie: nefiltruje CO.)",
        cs: "Kompaktní uhlíkový filtr pro 1 až 2 pracovníky s možností montáže na stěnu. Obsahuje regulátor tlaku, pojistný ventil, uhlíkovou patronu a odvodňovací ventil. (Upozornění: nefiltruje CO.)",
        en: "Compact wall-mountable carbon filter for 1–2 operators. Includes pressure regulator, safety valve, replaceable carbon cartridge, and drain valve. (Note: does not filter CO.)"
      },
      image: "img/products/3_2_1.jpg",
      gallery: ["img/products/3_2_1.jpg", "img/products/3_2_2.jpg"],
      tableTitle: {
        sk: "UFR / BAF Uhlíkový filter a náhradná patróna",
        cs: "UFR / BAF Uhlíkový filtr a náhradní patrona",
        en: "BAF Carbon Filter & Replacement Cartridge"
      },
      variants: [
        { pos: "302", code: "BAF", desc: { sk: "Uhlíkový filter BAF (pre 1–2 osoby)", cs: "Uhlíkový filtr BAF (pro 1–2 osoby)", en: "BAF Carbon Air Filter (1–2 operators)" } },
        { pos: "302.1", code: "UFBAF", desc: { sk: "Uhlíková patróna UFBAF", cs: "Uhlíková patrona UFBAF", en: "Replacement carbon cartridge UFBAF" } }
      ]
    },
    {
      id: "leather-suits-vests",
      category: "filters-ppe",
      source: "semi",
      badge: { sk: "Koža • Veľ. 52–56", cs: "Kůže • Vel. 52–56", en: "Leather • Sizes 52–56" },
      name: {
        sk: "Kožené ochranné kombinézy a vesty pre pieskovačov",
        cs: "Kožené ochranné kombinézy a vesty pro pískovače",
        en: "Leather Blasting Suits & Protective Vests"
      },
      summary: {
        sk: "Exponované predné časti sú vyhotovené z odolnej kože, ktorá spoľahlivo chráni pracovníka pred odrazom abrazíva. Kožené vesty s rukávmi aj bez rukávov nahrádzajú nylonové vesty pri otryskávacích maskách.",
        cs: "Exponované přední části jsou zhotoveny z odolné kůže, která spolehlivě chrání pracovníka před odrazem abraziva. Kožené vesty s rukávy i bez rukávů nahrazují nylonové vesty u otryskávacích masek.",
        en: "Heavy-duty leather front panels shield blasting operators from abrasive rebound. Leather vests (long-sleeve and sleeveless) upgrade standard nylon helmet capes for heavy duty."
      },
      image: "img/odevy.jpg",
      gallery: ["img/odevy.jpg", "img/products/3_4_1.jpg", "img/products/3_5_1.jpg", "img/products/3_6_1.jpg"],
      tableTitle: {
        sk: "Ochranné odevy z kože",
        cs: "Ochranné oděvy z kůže",
        en: "Leather Operator PPE"
      },
      variants: [
        { pos: "304", code: "KKP", desc: { sk: "Kombinéza z kože — veľkosť 52, 54, 56", cs: "Kombinéza z kůže — velikost 52, 54, 56", en: "Leather blasting coverall — sizes 52, 54, 56" } },
        { pos: "305", code: "VKR", desc: { sk: "Vesta z kože s dlhým rukávom — veľkosť 52, 54, 56", cs: "Vesta z kůže s dlouhým rukávem — velikost 52, 54, 56", en: "Leather vest with long sleeves — sizes 52, 54, 56" } },
        { pos: "306", code: "VKHB", desc: { sk: "Vesta z kože bez rukávov — veľkosť 52, 54, 56", cs: "Vesta z kůže bez rukávů — velikost 52, 54, 56", en: "Sleeveless leather vest — sizes 52, 54, 56" } }
      ]
    },

    /* ===================== FLO-BLAST™ 2026 NOZZLES ===================== */
    {
      id: "fb-venturi",
      category: "nozzles",
      source: "floblast",
      cataloguePages: "8–18",
      badge: { sk: "Flo-Blast™ • str. 8–18", cs: "Flo-Blast™ • str. 8–18", en: "Flo-Blast™ • pp. 8–18" },
      name: {
        sk: "Flo-Blast™ Venturi trysky (TC, SiC, SiAlON, B₄C)",
        cs: "Flo-Blast™ Venturi trysky (TC, SiC, SiAlON, B₄C)",
        en: "Flo-Blast™ Long Venturi Nozzles (TC, SiC, SiAlON, B₄C)"
      },
      summary: {
        sk: "Vlajková rada dlhých Venturi trysiek so závitom 2\" UNC. Široký tryskací kužeľ a maximálna rýchlosť abrazíva. Dostupné s vložkou z karbidu volfrámu (TC), karbidu kremíka (SiC), keramiky SiAlON alebo karbidu bóru (B₄C) a plášťom z hliníka, acetalu, DuraGrip, Hi-Tuf alebo gumy.",
        cs: "Vlajková řada dlouhých Venturi trysek se závitem 2\" UNC. Široký tryskací kužel a maximální rychlost abraziva. Dostupné s vložkou z karbidu wolframu (TC), karbidu křemíku (SiC), keramiky SiAlON nebo karbidu bóru (B₄C) a pláštěm z hliníku, acetalu, DuraGrip, Hi-Tuf nebo pryže.",
        en: "Flagship 2\" UNC Long Venturi blast nozzles producing a wide pattern and high abrasive exit velocity. Available in Tungsten Carbide, Silicon Carbide, SiAlON Ceramic, and Boron Carbide liners with Aluminium, Acetal, DuraGrip, Hi-Tuf, or Rubber jackets."
      },
      image: "img/floblast/long-venturi.jpg",
      gallery: ["img/floblast/long-venturi.jpg", "img/floblast/duragrip-venturi.jpg", "img/floblast/sialon-venturi.jpg"],
      tableTitle: {
        sk: "Prehľad sérií Venturi trysiek (otvor Ø 4.8 – 19.0 mm, dĺžka 115 – 245 mm)",
        cs: "Přehled sérií Venturi trysek (otvor Ø 4.8 – 19.0 mm, délka 115 – 245 mm)",
        en: "Venturi Nozzle Series (Bore Ø 4.8 – 19.0 mm, Length 115 – 245 mm)"
      },
      variants: [
        { pos: "str. 8", code: "FBC 32-3/50 .. 12/50", desc: { sk: "Tungsten Carbide (TC), hliníkový plášť, vstup 32/25 mm (724000–724015)", cs: "Tungsten Carbide (TC), hliníkový plášť, vstup 32/25 mm (724000–724015)", en: "Tungsten Carbide, Aluminium jacket, 32/25 mm entry (724000–724015)" } },
        { pos: "str. 9", code: "FBSCA 32-3/50 .. 8/50", desc: { sk: "Silicon Carbide (SiC), hliníkový plášť, vstup 32/25 mm (524000–524013)", cs: "Silicon Carbide (SiC), hliníkový plášť, vstup 32/25 mm (524000–524013)", en: "Silicon Carbide, Aluminium jacket, 32/25 mm entry (524000–524013)" } },
        { pos: "str. 10", code: "FBCB 32-3/50 .. 8/50", desc: { sk: "Boron Carbide (B₄C), hliníkový plášť, vstup 32/25 mm (724000-X–724013-X)", cs: "Boron Carbide (B₄C), hliníkový plášť, vstup 32/25 mm (724000-X–724013-X)", en: "Boron Carbide, Aluminium jacket, 32/25 mm entry (724000-X–724013-X)" } },
        { pos: "str. 11–13", code: "FBN / FBSC / FBBN", desc: { sk: "Acetalový plášť — TC čierna, SiC modrá, B₄C červená (754xxx / 755xxx / 235xxx)", cs: "Acetalový plášť — TC černá, SiC modrá, B₄C červená (754xxx / 755xxx / 235xxx)", en: "Acetal Jacket — TC black, SiC blue, B₄C red (754xxx / 755xxx / 235xxx)" } },
        { pos: "str. 14–15", code: "FBDS / FBDSS / FBDSB", desc: { sk: "Hliníkový plášť + DuraGrip návlek — TC / SiC / B₄C (724184 / 524184 / 724184-X)", cs: "Hliníkový plášť + DuraGrip návlek — TC / SiC / B₄C (724184 / 524184 / 724184-X)", en: "Aluminium Jacket & DuraGrip Sleeve — TC / SiC / B₄C" } },
        { pos: "str. 16", code: "FBBC 32-3/50 .. 8/50", desc: { sk: "Boron Carbide s odolným Aluminium Hi-Tuf plášťom (234000–234005)", cs: "Boron Carbide s odolným Aluminium Hi-Tuf pláštěm (234000–234005)", en: "Boron Carbide with Aluminium Hi-Tuf jacket (234000–234005)" } },
        { pos: "str. 17", code: "TCR 32-4/50 .. 8/50", desc: { sk: "Tungsten Carbide s gumovým plášťom (424001–424005)", cs: "Tungsten Carbide s pryžovým pláštěm (424001–424005)", en: "Tungsten Carbide with Rubber jacket (424001–424005)" } },
        { pos: "str. 18", code: "FBZ 32-4/50 .. 8/50", desc: { sk: "SiAlON pokročilá keramika s acetalovým plášťom (784001–784005)", cs: "SiAlON pokročilá keramika s acetalovým pláštěm (784001–784005)", en: "SiAlON Advanced Ceramic with Acetal jacket (784001–784005)" } }
      ]
    },
    {
      id: "fb-angled",
      category: "nozzles",
      source: "floblast",
      cataloguePages: "19–22",
      badge: { sk: "Flo-Blast™ • str. 19–22", cs: "Flo-Blast™ • str. 19–22", en: "Flo-Blast™ • pp. 19–22" },
      name: {
        sk: "Flo-Blast™ Uhlové trysky (45°, 90° a Mini 45°)",
        cs: "Flo-Blast™ Úhlové trysky (45°, 90° a Mini 45°)",
        en: "Flo-Blast™ Angled Nozzles (45°, 90° & Mini 45°)"
      },
      summary: {
        sk: "Navrhnuté pre ťažko prístupné miesta, priestory za prírubami a vnútorné konštrukčné profily. Dostupné s 1, 2 alebo 3 bočnými výstupmi v materiáloch TC, SiC a B₄C, vrátane kompaktnej Mini 45° verzie.",
        cs: "Navrženy pro těžko přístupná místa, prostory za přírubami a vnitřní konstrukční profily. Dostupné s 1, 2 nebo 3 bočními výstupy v materiálech TC, SiC a B₄C, včetně kompaktní Mini 45° verze.",
        en: "Engineered for confined areas, behind flanges, and inside structural frames. Offered in single, double, and triple side outlets (TC, SiC, B₄C) plus compact Mini 45° for ½\" hoses."
      },
      image: "img/floblast/angled-nozzle.jpg",
      gallery: ["img/floblast/angled-nozzle.jpg"],
      tableTitle: {
        sk: "Uhlové trysky s hliníkovým plášťom",
        cs: "Úhlové trysky s hliníkovým pláštěm",
        en: "Angled Nozzles with Aluminium Jacket"
      },
      variants: [
        { pos: "str. 19", code: "FBA 2..6 × 1..3/50", desc: { sk: "Tungsten Carbide 45°, Ø 3.2–9.5 mm, dĺžka 88 mm, 2\" UNC (724090–724104)", cs: "Tungsten Carbide 45°, Ø 3.2–9.5 mm, délka 88 mm, 2\" UNC (724090–724104)", en: "Tungsten Carbide 45°, Ø 3.2–9.5 mm, 88 mm, 2\" UNC (724090–724104)" } },
        { pos: "str. 20", code: "FBAS 4..6 × 1..3/50", desc: { sk: "Silicon Carbide 45°, Ø 6.35–9.5 mm, dĺžka 88 mm (524096–524104)", cs: "Silicon Carbide 45°, Ø 6.35–9.5 mm, délka 88 mm (524096–524104)", en: "Silicon Carbide 45°, Ø 6.35–9.5 mm, 88 mm (524096–524104)" } },
        { pos: "str. 21", code: "FBAB 4..6 × 1..3/50", desc: { sk: "Boron Carbide 45°, Ø 6.35–9.5 mm, dĺžka 88 mm (724096-X–724104-X)", cs: "Boron Carbide 45°, Ø 6.35–9.5 mm, délka 88 mm (724096-X–724104-X)", en: "Boron Carbide 45°, Ø 6.35–9.5 mm, 88 mm (724096-X–724104-X)" } },
        { pos: "str. 22", code: "724302 (90°)", desc: { sk: "Tungsten Carbide 90° uhlová tryska, 1 × 9.5 mm, 88 mm", cs: "Tungsten Carbide 90° úhlová tryska, 1 × 9.5 mm, 88 mm", en: "Tungsten Carbide 90° Angled Nozzle, 1 × 9.5 mm, 88 mm" } },
        { pos: "str. 22", code: "FBMA 1×4 / 1×5 / 1×6", desc: { sk: "Mini 45° TC trysky, NPSM závit, dĺžka 54 mm (534146–534148)", cs: "Mini 45° TC trysky, NPSM závit, délka 54 mm (534146–534148)", en: "Mini 45° TC Nozzles, NPSM thread, 54 mm (534146–534148)" } }
      ]
    },
    {
      id: "fb-straight-fan",
      category: "nozzles",
      source: "floblast",
      cataloguePages: "23–28",
      badge: { sk: "Flo-Blast™ • str. 23–28", cs: "Flo-Blast™ • str. 23–28", en: "Flo-Blast™ • pp. 23–28" },
      name: {
        sk: "Flo-Blast™ Valcové (Straight Bore), prírubové a Fan-Blast trysky",
        cs: "Flo-Blast™ Válcové (Straight Bore), přírubové a Fan-Blast trysky",
        en: "Flo-Blast™ Straight Bore, Flanged & Fan-Blast Nozzles"
      },
      summary: {
        sk: "Koncentrovaný silný prúd abrazíva pre detailné práce a menšie plochy (UNC/NPSM závity, hliníkový alebo oceľový plášť), prírubové trysky a plochá vejárová tryska Fan-Blast z karbidu bóru pre nosníky a profily.",
        cs: "Koncentrovaný silný proud abraziva pro detailní práce a menší plochy (UNC/NPSM závity, hliníkový nebo ocelový plášť), přírubové trysky a plochá vějířová tryska Fan-Blast z karbidu bóru pro nosníky a profily.",
        en: "Concentrated high-impact stream for precision work (UNC/NPSM threads, Aluminium/Steel jackets), Flanged nozzles, plus the Boron Carbide Fan-Blast flat-pattern nozzle for beams and steel profiles."
      },
      image: "img/floblast/straight-bore.jpg",
      gallery: ["img/floblast/straight-bore.jpg", "img/floblast/fan-blast.jpg"],
      tableTitle: {
        sk: "Valcové, prírubové a Fan-Blast trysky",
        cs: "Válcové, přírubové a Fan-Blast trysky",
        en: "Straight Bore, Flanged & Fan-Blast Nozzles"
      },
      variants: [
        { pos: "str. 23–26", code: "FBSB / FBSBS / FBSBB", desc: { sk: "Straight Bore Ø 3.2–12.5 mm, dĺžka 45 mm — UNC & NPSM (TC / SiC / B₄C)", cs: "Straight Bore Ø 3.2–12.5 mm, délka 45 mm — UNC & NPSM (TC / SiC / B₄C)", en: "Straight Bore Ø 3.2–12.5 mm, 45 mm — UNC & NPSM (TC / SiC / B₄C)" } },
        { pos: "str. 27", code: "FBSBFS 2..6", desc: { sk: "Tungsten Carbide Straight Bore s oceľovým plášťom (726140–726144)", cs: "Tungsten Carbide Straight Bore s ocelovým pláštěm (726140–726144)", en: "Tungsten Carbide Straight Bore with Steel jacket (726140–726144)" } },
        { pos: "str. 27", code: "G1052-16 / -X", desc: { sk: "Prírubová tryska FBGN-6 (TC) / FBBGN-6 (B₄C), Ø 9.5 mm, 86 mm", cs: "Přírubová tryska FBGN-6 (TC) / FBBGN-6 (B₄C), Ø 9.5 mm, 86 mm", en: "Flanged Nozzle FBGN-6 (TC) / FBBGN-6 (B₄C), Ø 9.5 mm, 86 mm" } },
        { pos: "str. 28", code: "524050 (FBSSB-8)", desc: { sk: "Short Straight Bore TC, Ø 12.5 mm, dĺžka 50 mm, NPSM", cs: "Short Straight Bore TC, Ø 12.5 mm, délka 50 mm, NPSM", en: "Short Straight Bore TC, Ø 12.5 mm, 50 mm, NPSM" } },
        { pos: "str. 28", code: "724325 (FB-325)", desc: { sk: "Boron Carbide Fan-Blast 3 × 25 mm, plochý lúč, 95 mm, 2\" UNC", cs: "Boron Carbide Fan-Blast 3 × 25 mm, plochý paprsek, 95 mm, 2\" UNC", en: "Boron Carbide Fan-Blast 3 × 25 mm flat spray, 95 mm, 2\" UNC" } }
      ]
    },
    {
      id: "fb-short-xl",
      category: "nozzles",
      source: "floblast",
      cataloguePages: "29–32",
      badge: { sk: "Flo-Blast™ • str. 29–32", cs: "Flo-Blast™ • str. 29–32", en: "Flo-Blast™ • pp. 29–32" },
      name: {
        sk: "Flo-Blast™ Short Venturi (85 mm) a XL Performance 350",
        cs: "Flo-Blast™ Short Venturi (85 mm) a XL Performance 350",
        en: "Flo-Blast™ Short Venturi (85 mm) & XL Performance 350"
      },
      summary: {
        sk: "Krátke Venturi trysky (85 mm) pre lepšiu manipuláciu v obmedzených priestoroch a extrémne výkonné 350 mm trysky XL Performance z karbidu bóru s predĺženou akceleračnou zónou pre najvyšší výkon.",
        cs: "Krátké Venturi trysky (85 mm) pro lepší manipulaci v omezených prostorech a extrémně výkonné 350 mm trysky XL Performance z karbidu bóru s prodlouženou akcelerační zónou pro nejvyšší výkon.",
        en: "Compact 85 mm Short Venturi nozzles for agile handling, plus ultra-high-output 350 mm XL Performance Boron Carbide nozzles with extended acceleration zones."
      },
      image: "img/floblast/xl-performance.jpg",
      gallery: ["img/floblast/xl-performance.jpg", "img/floblast/short-venturi.jpg"],
      tableTitle: {
        sk: "Short Venturi (85 mm) & XL Performance 350 (350 mm)",
        cs: "Short Venturi (85 mm) & XL Performance 350 (350 mm)",
        en: "Short Venturi (85 mm) & XL Performance 350 (350 mm)"
      },
      variants: [
        { pos: "str. 29", code: "FBSV (TC) 85 mm", desc: { sk: "Tungsten Carbide Short Venturi, Ø 4.8–16.0 mm, vstup 32/25 mm (724041–724055)", cs: "Tungsten Carbide Short Venturi, Ø 4.8–16.0 mm, vstup 32/25 mm (724041–724055)", en: "Tungsten Carbide Short Venturi, Ø 4.8–16.0 mm (724041–724055)" } },
        { pos: "str. 30", code: "FBSVS (SiC) 85 mm", desc: { sk: "Silicon Carbide Short Venturi, Ø 4.8–16.0 mm (524041–524055)", cs: "Silicon Carbide Short Venturi, Ø 4.8–16.0 mm (524041–524055)", en: "Silicon Carbide Short Venturi, Ø 4.8–16.0 mm (524041–524055)" } },
        { pos: "str. 31", code: "FBSVB (B₄C) 85 mm", desc: { sk: "Boron Carbide Short Venturi, Ø 4.8–12.5 mm (724041-X–724055-X)", cs: "Boron Carbide Short Venturi, Ø 4.8–12.5 mm (724041-X–724055-X)", en: "Boron Carbide Short Venturi, Ø 4.8–12.5 mm (724041-X–724055-X)" } },
        { pos: "str. 32", code: "XL-FBBC 32-4/50 .. 10/50", desc: { sk: "XL Performance 350 mm Boron Carbide, Ø 6.35–16.0 mm (290001–290006)", cs: "XL Performance 350 mm Boron Carbide, Ø 6.35–16.0 mm (290001–290006)", en: "XL Performance 350 mm Boron Carbide, Ø 6.35–16.0 mm (290001–290006)" } }
      ]
    },
    {
      id: "fb-double-stickup",
      category: "nozzles",
      source: "floblast",
      cataloguePages: "33–37",
      badge: { sk: "Flo-Blast™ • str. 33–37", cs: "Flo-Blast™ • str. 33–37", en: "Flo-Blast™ • pp. 33–37" },
      name: {
        sk: "Flo-Blast™ Double Venturi a Stick-Up trysky do hadice",
        cs: "Flo-Blast™ Double Venturi a Stick-Up trysky do hadice",
        en: "Flo-Blast™ Double Venturi & Stick-Up Hose Nozzles"
      },
      summary: {
        sk: "Double Venturi trysky s presnými prisávacími otvormi rozširujú tryskací záber pri zachovaní vysokej rýchlosti abrazíva. Stick-Up trysky sa nasadzujú priamo do 1\" (25 mm) alebo 1¼\" (32 mm) hadice.",
        cs: "Double Venturi trysky s přesnými přisávacími otvory rozšiřují tryskací záběr při zachování vysoké rychlosti abraziva. Stick-Up trysky se nasazují přímo do 1\" (25 mm) nebo 1¼\" (32 mm) hadice.",
        en: "Double Venturi nozzles draw atmospheric air through precision induction ports to expand blast coverage without losing velocity. Stick-Up nozzles insert directly into 1\" (25 mm) or 1¼\" (32 mm) ID blast hoses."
      },
      image: "img/floblast/double-venturi.jpg",
      gallery: ["img/floblast/double-venturi.jpg", "img/floblast/stick-up-nozzle.jpg"],
      tableTitle: {
        sk: "Double Venturi (2\" UNC) & Stick-Up trysky",
        cs: "Double Venturi (2\" UNC) & Stick-Up trysky",
        en: "Double Venturi (2\" UNC) & Stick-Up Nozzles"
      },
      variants: [
        { pos: "str. 33", code: "FBDV 25-4/50 .. 8/50", desc: { sk: "Double Venturi Tungsten Carbide, Ø 6.35–12.5 mm, 146–235 mm (724200–724204)", cs: "Double Venturi Tungsten Carbide, Ø 6.35–12.5 mm, 146–235 mm (724200–724204)", en: "Double Venturi Tungsten Carbide, Ø 6.35–12.5 mm (724200–724204)" } },
        { pos: "str. 34", code: "FBDVB 25-4/50 .. 8/50", desc: { sk: "Double Venturi Boron Carbide, Ø 6.35–12.5 mm (724200-X–724204-X)", cs: "Double Venturi Boron Carbide, Ø 6.35–12.5 mm (724200-X–724204-X)", en: "Double Venturi Boron Carbide, Ø 6.35–12.5 mm (724200-X–724204-X)" } },
        { pos: "str. 35–37", code: "FBSU / FBSUS / FBSUB", desc: { sk: "Stick-Up trysky pre hadice 25 mm a 32 mm — TC / SiC / B₄C (Ø 6.35–12.5 mm)", cs: "Stick-Up trysky pro hadice 25 mm a 32 mm — TC / SiC / B₄C (Ø 6.35–12.5 mm)", en: "Stick-Up nozzles for 25 mm & 32 mm ID hoses — TC / SiC / B₄C" } }
      ]
    },
    {
      id: "fb-water-induction",
      category: "nozzles",
      source: "floblast",
      cataloguePages: "38–40",
      badge: { sk: "Bezprašné tryskanie", cs: "Bezprašné tryskání", en: "Dust Suppression" },
      name: {
        sk: "Flo-Blast™ Vodné trysky (Water Induction & Mini WIN)",
        cs: "Flo-Blast™ Vodní trysky (Water Induction & Mini WIN)",
        en: "Flo-Blast™ Water Induction & Mini WIN Nozzles"
      },
      summary: {
        sk: "Kombinujú abrazívo a vodu priamo v zmiešavacej komore pre účinné potlačenie prašnosti. Dodávané s hadicovou prípojkou a integrovaným regulačným ventilom vody. Dostupná aj kompaktná Mini WIN verzia.",
        cs: "Kombinují abrazivo a vodu přímo ve směšovací komoře pro účinné potlačení prašnosti. Dodávané s hadicovou přípojkou a integrovaným regulačním ventilem vody. Dostupná i kompaktní Mini WIN verze.",
        en: "Mix abrasive and water inside the chamber to suppress airborne dust at the source. Supplied with hose connector and integrated water-control valve; compact Mini WIN available for ½\" hoses."
      },
      image: "img/floblast/water-induction.jpg",
      gallery: ["img/floblast/water-induction.jpg"],
      tableTitle: {
        sk: "Water Induction & Mini Water Induction trysky",
        cs: "Water Induction & Mini Water Induction trysky",
        en: "Water Induction & Mini WIN Nozzles"
      },
      variants: [
        { pos: "str. 38", code: "FBWJ 3/50 .. 8/50", desc: { sk: "Tungsten Carbide Water Induction, Ø 4.8–12.5 mm, 2\" UNC (728005–728010)", cs: "Tungsten Carbide Water Induction, Ø 4.8–12.5 mm, 2\" UNC (728005–728010)", en: "Tungsten Carbide Water Induction, Ø 4.8–12.5 mm (728005–728010)" } },
        { pos: "str. 39", code: "FBWJS 3/50 .. 8/50", desc: { sk: "Silicon Carbide Water Induction, Ø 4.8–12.5 mm, 2\" UNC (528005–528010)", cs: "Silicon Carbide Water Induction, Ø 4.8–12.5 mm, 2\" UNC (528005–528010)", en: "Silicon Carbide Water Induction, Ø 4.8–12.5 mm (528005–528010)" } },
        { pos: "str. 40", code: "FBMWJ 2..5", desc: { sk: "Mini Water Induction TC, Ø 3.2–8.0 mm, 90 mm, NPSM (324000–324003)", cs: "Mini Water Induction TC, Ø 3.2–8.0 mm, 90 mm, NPSM (324000–324003)", en: "Mini Water Induction TC, Ø 3.2–8.0 mm, 90 mm, NPSM (324000–324003)" } },
        { pos: "str. 38", code: "528000", desc: { sk: "Vodná hadicová prípojka s regulačným ventilom", cs: "Vodní hadicová přípojka s regulačním ventilem", en: "Water hose attachment with control valve" } }
      ]
    },
    {
      id: "fb-pipe-360-banana",
      category: "nozzles",
      source: "floblast",
      cataloguePages: "41–44",
      badge: { sk: "Vnútorné potrubia", cs: "Vnitřní potrubí", en: "Internal Pipe" },
      name: {
        sk: "Flo-Blast™ Trysky na vnútorné potrubia, 360° a Banana",
        cs: "Flo-Blast™ Trysky na vnitřní potrubí, 360° a Banana",
        en: "Flo-Blast™ Internal Pipe, 360° & Banana Nozzles"
      },
      summary: {
        sk: "Špeciálne trysky pre vnútorné čistenie potrubí a komplikované profily: Spin-Blast, Hollo-Blast s vymeniteľnou odrazovou špičkou, 360° obvodová tryska a zahnuté 40° Banana trysky z karbidu bóru.",
        cs: "Speciální trysky pro vnitřní čištění potrubí a komplikované profily: Spin-Blast, Hollo-Blast s vyměnitelnou odrazovou špičkou, 360° obvodová tryska a zahnuté 40° Banana trysky z karbidu bóru.",
        en: "Specialty nozzles for internal pipe cleaning and obstructed geometries: Spin-Blast, Hollo-Blast with replaceable deflector tip, 360° circumferential blast nozzle, and 40° Boron Carbide Banana nozzles."
      },
      image: "img/floblast/internal-pipe-blast.jpg",
      gallery: ["img/floblast/internal-pipe-blast.jpg", "img/floblast/nozzle-360.jpg", "img/floblast/banana-nozzles.jpg"],
      tableTitle: {
        sk: "Spin-Blast, Hollo-Blast, 360° & Banana trysky",
        cs: "Spin-Blast, Hollo-Blast, 360° & Banana trysky",
        en: "Spin-Blast, Hollo-Blast, 360° & Banana Nozzles"
      },
      variants: [
        { pos: "str. 41–42", code: "FBSB / FBSBB 13..17", desc: { sk: "Spin-Blast trysky NPSM — TC (724170–724174) & B₄C (724170-X–724174-X)", cs: "Spin-Blast trysky NPSM — TC (724170–724174) & B₄C (724170-X–724174-X)", en: "Spin-Blast nozzles NPSM — TC & Boron Carbide" } },
        { pos: "str. 42", code: "FBHB 8 / 10 / TIP", desc: { sk: "Hollo-Blast TC (724195, 724196) a odrazový hrot FBHB-TIP (G1052-07)", cs: "Hollo-Blast TC (724195, 724196) a odrazový hrot FBHB-TIP (G1052-07)", en: "Hollo-Blast TC (724195, 724196) & Deflector Tip (G1052-07)" } },
        { pos: "str. 43", code: "360000 (FB-360)", desc: { sk: "360° tryska TC, 2\" UNC, dĺžka 75 mm + náhradný hrot FB-Tip-360 (360007)", cs: "360° tryska TC, 2\" UNC, délka 75 mm + náhradní hrot FB-Tip-360 (360007)", en: "360° TC Blast Nozzle, 2\" UNC, 75 mm + replacement tip (360007)" } },
        { pos: "str. 44", code: "BN-4 .. BN-8", desc: { sk: "Boron Carbide 40° Banana trysky, Ø 6.35–12.5 mm, 115 mm (234104–234108)", cs: "Boron Carbide 40° Banana trysky, Ø 6.35–12.5 mm, 115 mm (234104–234108)", en: "Boron Carbide 40° Banana Nozzles, Ø 6.35–12.5 mm (234104–234108)" } }
      ]
    },
    {
      id: "fb-spares-gaskets",
      category: "nozzles",
      source: "floblast",
      cataloguePages: "45–47",
      badge: { sk: "Náhradné diely", cs: "Náhradní díly", en: "Spares & Gaskets" },
      name: {
        sk: "Flo-Blast™ Karbidové diely, vložky a tesnenia trysiek",
        cs: "Flo-Blast™ Karbidové díly, vložky a těsnění trysek",
        en: "Flo-Blast™ Carbide Spares, Inserts & Rubber Gaskets"
      },
      summary: {
        sk: "Kompletný sortiment náhradných dielov z karbidu volfrámu (hrdlové puzdrá, deflektory, hemisféry, podložky), valcové vložky z karbidu bóru a gumové tesnenia pre všetky vstupy trysiek (13, 25, 32 mm).",
        cs: "Kompletní sortiment náhradních dílů z karbidu wolframu (hrdlová pouzdra, deflektory, hemisféry, podložky), válcové vložky z karbidu bóru a pryžová těsnění pro všechny vstupy trysek (13, 25, 32 mm).",
        en: "Full range of Tungsten Carbide wear parts (throat sleeves, deflection tips, hemispheres, washers), Boron Carbide straight bore inserts, and rubber nozzle gaskets (13, 25, 32 mm & Mini WIN)."
      },
      image: "img/floblast/carbide-spares.jpg",
      gallery: ["img/floblast/carbide-spares.jpg", "img/floblast/rubber-gaskets.jpg"],
      tableTitle: {
        sk: "Náhradné komponenty a tesnenia",
        cs: "Náhradní komponenty a těsnění",
        en: "Spare Components & Gaskets"
      },
      variants: [
        { pos: "str. 45", code: "G1052-04 .. -18", desc: { sk: "TC hrdlové puzdrá, hemisféra, deflektor, uhlové vložky, karbidová podložka", cs: "TC hrdlová pouzdra, hemisféra, deflektor, úhlové vložky, karbidová podložka", en: "TC Throat Sleeves, Hemisphere, Deflection Tip, Angled Liners, Washer" } },
        { pos: "str. 46", code: "MBIZ 060 .. 125", desc: { sk: "Boron Carbide valcové vložky BCI-4 až BCI-8 (Ø 6.0–12.5 mm, 36 mm)", cs: "Boron Carbide válcové vložky BCI-4 až BCI-8 (Ø 6.0–12.5 mm, 36 mm)", en: "Boron Carbide Straight Bore Inserts BCI-4 to BCI-8 (Ø 6.0–12.5 mm)" } },
        { pos: "str. 47", code: "NG0 / NG25 / NG32 / MWIN", desc: { sk: "Gumové tesnenia pre trysky so vstupom 13 mm, 25 mm, 32 mm a Mini WIN", cs: "Pryžová těsnění pro trysky se vstupem 13 mm, 25 mm, 32 mm a Mini WIN", en: "Rubber nozzle gaskets for 13 mm, 25 mm, 32 mm entry & Mini WIN" } }
      ]
    },

    /* ===================== HALLS, CABINS & ABRASIVES ===================== */
    {
      id: "blasting-halls-cabins",
      category: "halls-abrasives",
      source: "semi",
      badge: { sk: "Na kľúč", cs: "Na klíč", en: "Turnkey" },
      name: {
        sk: "Otryskávacie haly, boxy a kabínky",
        cs: "Otryskávací haly, boxy a kabiny",
        en: "Sandblasting Halls, Booths & Cabinets"
      },
      summary: {
        sk: "Návrh a dodávka kompletných otryskávacích hál, kabín a boxov na kľúč vrátane odsávania, filtračných jednotiek, zberu a čistenia abrazíva. Zabezpečujeme aj zákazkové otryskávacie a lakovacie práce v boxe 8 × 4 × 3 m.",
        cs: "Návrh a dodávka kompletných otryskávacích hal, kabin a boxů na klíč včetně odsávání, filtračních jednotek, sběru a čištění abraziva. Zajišťujeme také zakázkové otryskávací a lakovací práce v boxu 8 × 4 × 3 m.",
        en: "Turnkey design and supply of abrasive blasting rooms, booths, and cabinets complete with dust extraction, filtration, and abrasive recovery systems. Custom blasting & coating services also available in an 8 × 4 × 3 m booth."
      },
      image: "img/kolaz-otrysk-kabiny.png",
      gallery: ["img/kolaz-otrysk-kabiny.png", "img/haly.jpg"],
      tableTitle: {
        sk: "Technológie a služby pre otryskávacie pracoviská",
        cs: "Technologie a služby pro otryskávací pracoviště",
        en: "Blast Room Technologies & Services"
      },
      variants: [
        { pos: "HALA", code: "SEMI-BOX", desc: { sk: "Otryskávacia hala / box s rekuperáciou a odsávaním (návrh na mieru)", cs: "Otryskávací hala / box s rekuperací a odsáváním (návrh na míru)", en: "Custom blast room / booth with recovery & dust collector" } },
        { pos: "KABÍNA", code: "SEMI-CAB", desc: { sk: "Injektorové a tlakové otryskávacie kabínky", cs: "Injektorové a tlakové otryskávací kabiny", en: "Suction and pressure blast cabinets" } },
        { pos: "SLUŽBA", code: "PPRACE-843", desc: { sk: "Zákazkové otryskávanie a lakovanie v boxe 8 × 4 × 3 m (Michalovce)", cs: "Zakázkové otryskávání a lakování v boxu 8 × 4 × 3 m (Michalovce)", en: "Contract blasting & painting in 8 × 4 × 3 m booth (Michalovce)" } }
      ]
    },
    {
      id: "abrasives-media",
      category: "halls-abrasives",
      source: "semi",
      badge: { sk: "Všetky frakcie", cs: "Všechny frakce", en: "All Grades" },
      name: {
        sk: "Abrazívo — abrazívne materiály",
        cs: "Abrazivo — abrazivní materiály",
        en: "Abrasives — Blasting Media"
      },
      summary: {
        sk: "Dodávame široký sortiment jednorazových aj recyklovateľných abrazívnych materiálov pre oceľové konštrukcie, nerez, hliník, betón a drevo. Pomôžeme vybrať správnu frakciu pre požadovanú drsnosť povrchu a minimálnu spotrebu.",
        cs: "Dodáváme široký sortiment jednorázových i recyklovatelných abrazivních materiálů pro ocelové konstrukce, nerez, hliník, beton a dřevo. Pomůžeme vybrat správnou frakci pro požadovanou drsnost povrchu a minimální spotřebu.",
        en: "Wide range of expendable and recyclable abrasive media for structural steel, stainless steel, aluminium, concrete, and timber. Technical guidance on grit selection for target surface profile and cost efficiency."
      },
      image: "img/galeria/semitech-zariadenie-1.png",
      gallery: ["img/galeria/semitech-zariadenie-1.png", "img/trysky.jpg"],
      tableTitle: {
        sk: "Dostupné typy abrazív",
        cs: "Dostupné typy abraziv",
        en: "Available Abrasive Types"
      },
      variants: [
        { pos: "ABR-1", code: "ABR-OCEL", desc: { sk: "Oceľová drť a oceľový granulát (recyklovateľné pre haly)", cs: "Ocelová drť a ocelový granulát (recyklovatelné pro haly)", en: "Steel grit & steel shot (recyclable for blast rooms)" } },
        { pos: "ABR-2", code: "ABR-KORUND", desc: { sk: "Hnedý a biely korund (oxid hlinitý) pre vysokú agresivitu", cs: "Hnědý a bílý korund (oxid hlinitý) pro vysokou agresivitu", en: "Brown & white aluminium oxide (corundum)" } },
        { pos: "ABR-3", code: "ABR-GRANAT", desc: { sk: "Prírodný granát — čisté a bezprašné tryskanie", cs: "Přírodní granát — čisté a bezprašné tryskání", en: "Natural garnet — clean low-dust blasting" } },
        { pos: "ABR-4", code: "ABR-BALOTINA", desc: { sk: "Sklené balotíny a minerálna struska", cs: "Skleněné balotiny a minerální struska", en: "Glass beads & mineral slag abrasives" } }
      ]
    }
  ];

  /* Flo-Blast™ 2026 Brochure Table of Contents for quick jump / preview */
  var floblastToc = [
    { pages: "2", pdfPage: 3, title: { sk: "Úvod — Flo-Blast™ Nozzle Engineering", cs: "Úvod — Flo-Blast™ Nozzle Engineering", en: "Introduction — Flo-Blast™ Nozzle Engineering" }, productId: null },
    { pages: "3–5", pdfPage: 4, title: { sk: "Materiály a technické dáta (TC, SiC, SiAlON, B₄C)", cs: "Materiály a technická data (TC, SiC, SiAlON, B₄C)", en: "Materials & Technical Data (TC, SiC, SiAlON, B₄C)" }, productId: null },
    { pages: "6–7", pdfPage: 5, title: { sk: "Sprievodca výberom trysky a produktivita", cs: "Průvodce výběrem trysky a produktivita", en: "Nozzle Selection & Productivity Guide" }, productId: null },
    { pages: "8–18", pdfPage: 6, title: { sk: "Venturi trysky (Al, Acetal, DuraGrip, Hi-Tuf, Guma, SiAlON)", cs: "Venturi trysky (Al, Acetal, DuraGrip, Hi-Tuf, Pryž, SiAlON)", en: "Venturi Nozzles (Al, Acetal, DuraGrip, Hi-Tuf, Rubber, SiAlON)" }, productId: "fb-venturi" },
    { pages: "19–22", pdfPage: 11, title: { sk: "Uhlové trysky 45°, 90° a Mini 45°", cs: "Úhlové trysky 45°, 90° a Mini 45°", en: "Angled Nozzles 45°, 90° & Mini 45°" }, productId: "fb-angled" },
    { pages: "23–28", pdfPage: 13, title: { sk: "Valcové (Straight Bore), prírubové a Fan-Blast trysky", cs: "Válcové (Straight Bore), přírubové a Fan-Blast trysky", en: "Straight Bore, Flanged & Fan-Blast Nozzles" }, productId: "fb-straight-fan" },
    { pages: "29–32", pdfPage: 16, title: { sk: "Short Venturi (85 mm) & XL Performance 350", cs: "Short Venturi (85 mm) & XL Performance 350", en: "Short Venturi (85 mm) & XL Performance 350" }, productId: "fb-short-xl" },
    { pages: "33–37", pdfPage: 18, title: { sk: "Double Venturi & Stick-Up trysky do hadice", cs: "Double Venturi & Stick-Up trysky do hadice", en: "Double Venturi & Stick-Up Nozzles" }, productId: "fb-double-stickup" },
    { pages: "38–40", pdfPage: 21, title: { sk: "Vodné trysky Water Induction & Mini WIN", cs: "Vodní trysky Water Induction & Mini WIN", en: "Water Induction & Mini WIN Nozzles" }, productId: "fb-water-induction" },
    { pages: "41–44", pdfPage: 22, title: { sk: "Vnútorné potrubné trysky, 360° & Banana trysky", cs: "Vnitřní potrubní trysky, 360° & Banana trysky", en: "Internal Pipe, 360° & Banana Nozzles" }, productId: "fb-pipe-360-banana" },
    { pages: "45–47", pdfPage: 24, title: { sk: "Karbidové náhradné diely, vložky a tesnenia", cs: "Karbidové náhradní díly, vložky a těsnění", en: "Nozzle Components, Inserts & Gaskets" }, productId: "fb-spares-gaskets" },
    { pages: "48", pdfPage: 26, title: { sk: "Tabuľka spotreby vzduchu, výkonu a abrazíva", cs: "Tabulka spotřeby vzduchu, výkonu a abraziva", en: "Nozzle & Air Pressure Requirements Chart" }, productId: null }
  ];

  /* Air & Pressure chart highlights from Flo-Blast 2026 Brochure p. 48 (at 7 bar / 100 PSI) */
  var airChart = [
    { bore: "3.2 mm (1/8\")", air: "0.59 m³/min", power: "2.98 kW", abrasive: "54 kg/h" },
    { bore: "4.8 mm (3/16\")", air: "1.27 m³/min", power: "7.83 kW", abrasive: "118 kg/h" },
    { bore: "6.35 mm (1/4\")", air: "2.27 m³/min", power: "13.42 kW", abrasive: "227 kg/h" },
    { bore: "8.0 mm (5/16\")", air: "3.96 m³/min", power: "22.37 kW", abrasive: "374 kg/h" },
    { bore: "9.5 mm (3/8\")", air: "5.66 m³/min", power: "33.56 kW", abrasive: "499 kg/h" },
    { bore: "11.0 mm (7/16\")", air: "7.22 m³/min", power: "44.74 kW", abrasive: "703 kg/h" },
    { bore: "12.5 mm (1/2\")", air: "9.63 m³/min", power: "55.93 kW", abrasive: "919 kg/h" }
  ];

  var interestOptions = [
    { id: "equipment", label: { sk: "Otryskávacie zariadenia a kotly", cs: "Otryskávací zařízení a kotle", en: "Blasting equipment & pots" } },
    { id: "nozzles", label: { sk: "Trysky Flo-Blast™", cs: "Trysky Flo-Blast™", en: "Flo-Blast™ nozzles" } },
    { id: "masks", label: { sk: "Ochranné masky a klíma", cs: "Ochranné masky a klima", en: "Protective masks & climate" } },
    { id: "filters", label: { sk: "Uhlíkové filtre a odevy", cs: "Uhlíkové filtry a oděvy", en: "Carbon filters & leather PPE" } },
    { id: "hoses", label: { sk: "Hadice, spojky a ventily", cs: "Hadice, spojky a ventily", en: "Hoses, couplings & valves" } },
    { id: "halls", label: { sk: "Otryskávacie haly a kabínky", cs: "Otryskávací haly a kabiny", en: "Blasting halls & cabins" } },
    { id: "abrasives", label: { sk: "Abrazívne materiály", cs: "Abrazivní materiály", en: "Abrasive media" } },
    { id: "services", label: { sk: "Zákazkové pieskovacie práce", cs: "Zakázkové pískovací práce", en: "Contract blasting services" } }
  ];

  return {
    categories: categories,
    products: products,
    floblastToc: floblastToc,
    airChart: airChart,
    interestOptions: interestOptions
  };
})();
