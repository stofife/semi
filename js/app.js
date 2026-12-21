/* SEMI Interactive Application: i18n, Product Showcase, Flo-Blast Catalogue Viewer & Inquiry Form */
(function () {
  "use strict";

  var DATA = window.SEMITECH_DATA;
  var RECIPIENT_EMAIL = "semi@semi.sk";
  var CC_EMAIL = "info@semi.sk";
  var PDF_PATH = "catalogues/FloBlast-Catalogue-2026.pdf";

  var translations = {
    "nav.home": { sk: "Domov", cs: "Domů", en: "Home" },
    "nav.produkty": { sk: "Produkty", cs: "Produkty", en: "Products" },
    "nav.katalogy": { sk: "Katalógy", cs: "Katalogy", en: "Catalogues" },
    "nav.galeria": { sk: "Galéria", cs: "Galerie", en: "Gallery" },
    "nav.dopyt": { sk: "Dopyt", cs: "Poptávka", en: "Inquiry" },
    "nav.kontakt": { sk: "Kontakt", cs: "Kontakt", en: "Contact" },

    "hero.eyebrow": {
      sk: "Profesionálna technika pre povrchovú úpravu",
      cs: "Profesionální technika pro povrchovou úpravu",
      en: "Professional Surface Preparation Technology"
    },
    "hero.title": {
      sk: "Otryskávanie, odsávanie, lakovanie — všetko, čo potrebujete",
      cs: "Otryskávání, odsávání, lakování — vše, co potřebujete",
      en: "Abrasive Blasting, Extraction & Coating — Complete Solutions"
    },
    "hero.subtitle": {
      sk: "Mobilné pieskovačky, trysky, ochranné masky a overaly, uhlíkové filtre, ochranné masky Nova, Apollo, Aspect, otryskávacie hadice Semperit, Sanblast a kompletné otryskávacie haly európskych a svetových výrobcov.",
      cs: "Mobilní pískovačky, trysky, ochranné masky a overaly, uhlíkové filtry, ochranné masky Nova a Apollo, otryskávací hadice Semperit, Sanblast a kompletní otryskávací haly evropských a světových výrobců.",
      en: "Mobile sandblasting machines, nozzles, protective masks and coveralls, carbon air filters, Nova and Apollo protective helmets, Semperit and Sanblast blasting hoses, and turnkey blast rooms from European and global manufacturers."
    },
    "hero.cta_products": { sk: "Prezrieť produkty", cs: "Prohlédnout produkty", en: "Explore Products" },
    "hero.cta_catalogue": { sk: "Katalóg Flo-Blast™ 2026", cs: "Katalog Flo-Blast™ 2026", en: "Flo-Blast™ 2026 Catalogue" },
    "hero.cta_quote": { sk: "Nezáväzný dopyt", cs: "Nezávazná poptávka", en: "Request a Quote" },
    "hero.showcase_title": { sk: "Výber z ponuky", cs: "Výběr z nabídky", en: "Featured Products" },
    "hero.showcase_shuffle": { sk: "Zobraziť iné produkty", cs: "Zobrazit jiné produkty", en: "Show other products" },
    "hero.promo_title": { sk: "Akcie", cs: "Akce", en: "Special Offers" },
    "hero.promo_masks_title": { sk: "15% zľava na masky", cs: "15% sleva na masky", en: "15% off protective masks" },
    "hero.promo_masks_desc": { sk: "Panorama, NOVA, Aspect, Apollo — časovo obmedzená ponuka", cs: "Panorama, NOVA, Aspect, Apollo — časově omezená nabídka", en: "Panorama, NOVA, Aspect, Apollo — limited-time offer" },
    "hero.promo_cta": { sk: "Využiť zľavu →", cs: "Využít slevu →", en: "Claim offer →" },

    "banner.zariadenia": { sk: "Pieskovačky a náhradné diely", cs: "Pískovačky a náhradní díly", en: "Sandblasters & Spare Parts" },
    "banner.zariadenia_sub": { sk: "Kotly Pilot, ventily, trysky Flo-Blast™", cs: "Kotle Pilot, ventily, trysky Flo-Blast™", en: "Pilot pots, valves, Flo-Blast™ nozzles" },
    "banner.haly": { sk: "Otryskávacie haly a kabínky", cs: "Otryskávací haly a kabiny", en: "Blasting Halls & Cabins" },
    "banner.haly_sub": { sk: "Projekty na kľúč", cs: "Projekty na klíč", en: "Turnkey projects" },
    "banner.abrazivo": { sk: "Trysky", cs: "Trysky", en: "Nozzles" },
    "banner.abrazivo_sub": { sk: "Flo-Blast™ Venturi, uhlové, valcové, B₄C", cs: "Flo-Blast™ Venturi, úhlové, válcové, B₄C", en: "Flo-Blast™ Venturi, angled, straight bore, B₄C" },
    "banner.masky": { sk: "Ochranné masky a overaly", cs: "Ochranné masky a overaly", en: "Protective Masks & Coveralls" },
    "banner.masky_sub": { sk: "Masky Panorama/Nova, filtre, koža", cs: "Masky Panorama/Nova, filtry, kůže", en: "Panorama/Nova helmets, filters, leather" },
    "banner.wip": { sk: "Abrazívo", cs: "Abrazivo", en: "Abrasives" },

    "onas.badge": { sk: "O spoločnosti SEMI s.r.o.", cs: "O společnosti SEMI s.r.o.", en: "About SEMI s.r.o." },
    "onas.heading": { sk: "Kvalitná technika a náhradné diely pre zníženie vašich výrobných nákladov", cs: "Kvalitní technika a náhradní díly pro snížení vašich výrobních nákladů", en: "Reliable Blasting Equipment & Spares Built to Lower Operating Costs" },
    "onas.text": {
      sk: "Firma SEMI s.r.o. ponúka široký sortiment pieskovačiek, lakovacích zariadení a zariadení pre úpravu stlačeného vzduchu. Zabezpečujeme kompletné vybavenie pre pieskovačov, ochranu dýchacích ciest a hlavy - uhlíkové filtre RPB, Clemco, BAF a masky Panorama, NOVA, Aspect, Apollo, ktoré zabezpečujú najvyšší komfort a ochranu pracovníka.",
      cs: "Firma SEMI s.r.o. nabízí široký sortiment pískovaček, lakovacích zařízení a zařízení pro úpravu stlačeného vzduchu. Zajišťujeme kompletní vybavení pro pískovače, ochranu dýchacích cest a hlavy - uhlíkové filtry RPB, Clemco, BAF a masky Panorama, NOVA, Aspect, Apollo, které zajišťují nejvyšší komfort a ochranu pracovníka.",
      en: "SEMI s.r.o. offers a wide range of sandblasting machines, painting equipment, and compressed-air treatment systems. We supply complete operator gear for respiratory and head protection - RPB, Clemco, and BAF carbon filters along with Panorama, NOVA, Aspect, and Apollo helmets for maximum comfort and safety."
    },
    "onas.stat1_val": { sk: "12 bar", cs: "12 bar", en: "12 bar" },
    "onas.stat1_lbl": { sk: "Pracovný tlak kotlov Pilot", cs: "Pracovní tlak kotlů Pilot", en: "Pilot vessel working pressure" },
    "onas.stat2_val": { sk: "48 str.", cs: "48 str.", en: "48 pp." },
    "onas.stat2_lbl": { sk: "Katalóg trysiek SEMI s.r.o.", cs: "Katalog trysek SEMI s.r.o.", en: "SEMI s.r.o. Nozzle Catalogue" },
    "onas.stat3_val": { sk: "SK / CZ / EU", cs: "SK / CZ / EU", en: "SK / CZ / EU" },
    "onas.stat3_lbl": { sk: "Technická podpora a dodávky", cs: "Technická podpora a dodávky", en: "Technical support & delivery" },

    "produkty.badge": { sk: "Kompletný sortiment", cs: "Kompletní sortiment", en: "Full Product Range" },
    "produkty.heading": { sk: "Prehľad produktov", cs: "Přehled produktů", en: "Product Showcase" },
    "produkty.sub": {
      sk: "Vyberte si kategóriu alebo vyhľadajte produkt podľa názvu či objednávacieho kódu (napr. PTK 200, OMP, FBC, Vortex). Každú položku môžete jedným kliknutím pridať do nezáväzného dopytu.",
      cs: "Vyberte si kategorii nebo vyhledejte produkt podle názvu či objednacího kódu (např. PTK 200, OMP, FBC, Vortex). Každou položku můžete jedním kliknutím přidat do nezávazné poptávky.",
      en: "Filter by category or search by product name or order code (e.g. PTK 200, OMP, FBC, Vortex). Add any item or specific part number directly to your quote inquiry."
    },
    "produkty.search_placeholder": {
      sk: "Hľadať produkt alebo kód (napr. PTK 200, Panorama, FBC, 724002)...",
      cs: "Hledat produkt nebo kód (např. PTK 200, Panorama, FBC, 724002)...",
      en: "Search product or part code (e.g. PTK 200, Panorama, FBC, 724002)..."
    },
    "produkty.empty": {
      sk: "Pre zadaný filter sa nenašli žiadne produkty. Skúste zmeniť vyhľadávanie alebo nám napíšte dopyt nižšie.",
      cs: "Pro zadaný filtr nebyly nalezeny žádné produkty. Zkuste změnit vyhledávání nebo nám napište poptávku níže.",
      en: "No products matched your filter. Try adjusting your search or send us a custom inquiry below."
    },
    "produkty.detail_btn": { sk: "Detail a kódy", cs: "Detail a kódy", en: "Specs & Codes" },
    "produkty.add_btn": { sk: "+ Do dopytu", cs: "+ Do poptávky", en: "+ Add to Inquiry" },
    "produkty.added_btn": { sk: "✓ V dopyte", cs: "✓ V poptávce", en: "✓ In Inquiry" },
    "produkty.variants_count": { sk: "položiek", cs: "položek", en: "items" },
    "produkty.col_pos": { sk: "Poz.", cs: "Poz.", en: "Ref." },
    "produkty.col_code": { sk: "Obj. kód", cs: "Obj. kód", en: "Part Code" },
    "produkty.col_desc": { sk: "Popis / Špecifikácia", cs: "Popis / Specifikace", en: "Description / Spec" },
    "produkty.col_action": { sk: "Dopyt", cs: "Poptávka", en: "Quote" },

    "katalogy.badge": { sk: "Katalóg SEMITech s.r.o.", cs: "Katalog SEMITech s.r.o.", en: "SEMITech s.r.o. Catalogue" },
    "katalogy.heading": { sk: "Katalóg trysiek SEMITech s.r.o.", cs: "Katalog trysek SEMITech s.r.o.", en: "SEMITech s.r.o. Nozzle Catalogue" },
    "katalogy.sub": {
      sk: "Kompletný technický katalóg trysiek SEMITech s.r.o. priamo na prezretie alebo stiahnutie. Preskúmajte všetky rady trysiek, porovnanie materiálov a tabuľku spotreby vzduchu.",
      cs: "Kompletní technický katalog trysek SEMITech s.r.o. přímo k prohlédnutí nebo stažení. Prozkoumejte všechny řady trysek, srovnání materiálů a tabulku spotřeby vzduchu.",
      en: "Browse or download the SEMITech s.r.o. technical nozzle catalogue. Compare liner materials, inspect every nozzle series, and check compressed-air requirements."
    },
    "katalogy.card_title": { sk: "SEMITech s.r.o. — Katalóg trysiek", cs: "SEMITech s.r.o. — Katalog trysek", en: "SEMITech s.r.o. — Nozzle Catalogue" },
    "katalogy.card_meta": { sk: "PDF • Všetky rozmery a objednávacie kódy", cs: "PDF • Všechny rozměry a objednací kódy", en: "PDF • Complete dimensions & part numbers" },
    "katalogy.card_desc": {
      sk: "Obsahuje kompletné špecifikácie Venturi, uhlových, valcových, Short Venturi, XL Performance 350, Double Venturi, Stick-Up, Water Induction, vnútorných potrubných, 360° a Banana trysiek vrátane karbidových dielov a tesnení.",
      cs: "Obsahuje kompletní specifikace Venturi, úhlových, válcových, Short Venturi, XL Performance 350, Double Venturi, Stick-Up, Water Induction, vnitřních potrubních, 360° a Banana trysek včetně karbidových dílů a těsnění.",
      en: "Full technical tables for Venturi, Angled, Straight Bore, Short Venturi, XL Performance 350, Double Venturi, Stick-Up, Water Induction, Internal Pipe, 360°, and Banana nozzles plus carbide spares and rubber gaskets."
    },
    "katalogy.open_pdf": { sk: "Otvoriť katalóg online", cs: "Otevřít katalog online", en: "View Catalogue Online" },
    "katalogy.download_pdf": { sk: "Stiahnuť PDF", cs: "Stáhnout PDF", en: "Download PDF" },
    "katalogy.toc_heading": { sk: "Obsah katalógu — kliknite pre otvorenie kapitoly", cs: "Obsah katalogu — klikněte pro otevření kapitoly", en: "Catalogue Contents — Click to Open Section" },
    "katalogy.materials_heading": { sk: "Výber materiálu vložky trysky (str. 3–5)", cs: "Výběr materiálu vložky trysky (str. 3–5)", en: "Nozzle Liner Material Selection Guide (pp. 3–5)" },
    "katalogy.mat_tc_title": { sk: "Tungsten Carbide (TC)", cs: "Tungsten Carbide (TC)", en: "Tungsten Carbide (TC)" },
    "katalogy.mat_tc_desc": {
      sk: "Vysoká húževnatosť a odolnosť proti nárazom. Ideálne pre náročné staveniskové podmienky, oceľovú drť a minerálne abrazíva.",
      cs: "Vysoká houževnatost a odolnost proti nárazům. Ideální pro náročné staveništní podmínky, ocelovou drť a minerální abraziva.",
      en: "High toughness and impact resistance. Proven all-round durability for steel grit, mineral abrasives, and rough site conditions."
    },
    "katalogy.mat_sic_title": { sk: "Silicon Carbide (SSiC)", cs: "Silicon Carbide (SSiC)", en: "Silicon Carbide (SSiC)" },
    "katalogy.mat_sic_desc": {
      sk: "Ľahší ako karbid volfrámu s vyššou odolnosťou proti opotrebeniu. Znižuje únavu operátora pri dlhých zmenách.",
      cs: "Lehčí než karbid wolframu s vyšší odolností proti opotřebení. Snižuje únavu operátora při dlouhých směnách.",
      en: "Lighter than Tungsten Carbide with higher wear resistance—reduces operator fatigue during continuous shifts."
    },
    "katalogy.mat_sialon_title": { sk: "SiAlON Ceramic", cs: "SiAlON Ceramic", en: "SiAlON Ceramic" },
    "katalogy.mat_sialon_desc": {
      sk: "Pokročilá nitridová keramika spájajúca vysokú lomovú húževnatosť s dlhou životnosťou pre viaczmennú priemyselnú prevádzku.",
      cs: "Pokročilá nitridová keramika spojující vysokou lomovou houževnatost s dlouhou životností pro vícesměnný průmyslový provoz.",
      en: "Advanced silicon-nitride ceramic combining high mechanical toughness with extended wear life for multi-shift industrial blasting."
    },
    "katalogy.mat_bc_title": { sk: "Boron Carbide (B₄C)", cs: "Boron Carbide (B₄C)", en: "Boron Carbide (B₄C)" },
    "katalogy.mat_bc_desc": {
      sk: "Najvyššia odolnosť voči oteru a najdlhšia životnosť. Ideálne pre agresívne abrazíva (korund, granát) a maximálnu produkciu.",
      cs: "Nejvyšší odolnost vůči otěru a nejdelší životnost. Ideální pro agresivní abraziva (korund, granát) a maximální produkci.",
      en: "Maximum wear resistance and longest service life—ideal for aluminium oxide, garnet, and high-production cycles."
    },
    "katalogy.air_heading": { sk: "Orientačná spotreba vzduchu pri tlaku 7 bar (100 PSI) — str. 48", cs: "Orientační spotřeba vzduchu při tlaku 7 bar (100 PSI) — str. 48", en: "Reference Air & Abrasive Consumption at 7 bar (100 PSI) — p. 48" },
    "katalogy.air_col_bore": { sk: "Priemer trysky", cs: "Průměr trysky", en: "Nozzle Bore" },
    "katalogy.air_col_air": { sk: "Spotreba vzduchu", cs: "Spotřeba vzduchu", en: "Air Flow" },
    "katalogy.air_col_power": { sk: "Príkon kompresora", cs: "Příkon kompresoru", en: "Compressor Power" },
    "katalogy.air_col_abr": { sk: "Spotreba abrazíva", cs: "Spotřeba abraziva", en: "Abrasive Rate" },
    "katalogy.price_note": {
      sk: "Aktuálne ceny v EUR / CZK a množstevné zľavy na trysky vám radi pripravíme na základe vášho dopytu.",
      cs: "Aktuální ceny v EUR / CZK a množstevní slevy na trysky vám rádi připravíme na základě vaší poptávky.",
      en: "Current EUR / CZK pricing and volume discounts for nozzles are provided promptly upon request."
    },

    "galeria.badge": { sk: "Z našej ponuky", cs: "Z naší nabídky", en: "Equipment Showcase" },
    "galeria.heading": { sk: "Galéria techniky SEMI", cs: "Galerie techniky SEMI", en: "SEMI Gallery" },
    "gallery.alt_zariadenie": { sk: "SEMI otryskávacie zariadenie s príslušenstvom", cs: "SEMI otryskávací zařízení s příslušenstvím", en: "SEMI blasting equipment with accessories" },
    "gallery.alt_trysky": { sk: "SEMI sada otryskávacích trysiek", cs: "SEMI sada otryskávacích trysek", en: "SEMI blasting nozzle set" },
    "gallery.alt_nadoba": { sk: "SEMI tlaková nádoba na otryskávanie", cs: "SEMI tlaková nádoba na otryskávání", en: "SEMI blasting pressure vessel" },
    "gallery.alt_filter": { sk: "SEMI uhlíkový filter a ochranná maska", cs: "SEMI uhlíkový filtr a ochranná maska", en: "SEMI carbon filter and protective helmet" },
    "slide.prev": { sk: "Predchádzajúci obrázok", cs: "Předchozí obrázek", en: "Previous image" },
    "slide.next": { sk: "Ďalší obrázok", cs: "Další obrázek", en: "Next image" },
    "slide.dot": { sk: "Obrázok", cs: "Obrázek", en: "Image" },

    "formular.badge": { sk: "Rýchla cenová ponuka", cs: "Rychlá cenová nabídka", en: "Fast Quote & Consultation" },
    "formular.heading": { sk: "Nezáväzný dopyt / Kontaktný formulár", cs: "Nezávazná poptávka / Kontaktní formulář", en: "Product Inquiry & Email Form" },
    "formular.sub": {
      sk: "Označte, o čo máte záujem, alebo pridajte konkrétne položky priamo z prehľadu produktov. Odpovieme vám s technickým odporúčaním a cenovou ponukou.",
      cs: "Označte, o co máte zájem, nebo přidejte konkrétní položky přímo z přehledu produktů. Odpovíme vám s technickým doporučením a cenovou nabídkou.",
      en: "Select the product areas you are interested in or add specific items from the showcase above. We will reply with technical advice and a tailored quotation."
    },
    "formular.info_title": { sk: "Kontakt & technické poradenstvo", cs: "Kontakt & technické poradenství", en: "Contact & Technical Support" },
    "formular.info_cz": { sk: "SemiTech — Česká republika", cs: "SemiTech — Česká republika", en: "SemiTech — Czech Republic" },
    "formular.info_sk": { sk: "SEMI — Semi s.r.o. (Slovenská republika)", cs: "SEMI — Semi s.r.o. (Slovenská republika)", en: "SEMI — Semi s.r.o. (Slovak Republic)" },
    "formular.info_services": { sk: "Zákazkové pieskovacie práce (box 8 × 4 × 3 m)", cs: "Zakázkové pískovací práce (box 8 × 4 × 3 m)", en: "Contract Blasting Services (8 × 4 × 3 m booth)" },
    "formular.label_interests": { sk: "O čo máte záujem? (môžete vybrať viac možností)", cs: "O co máte zájem? (můžete vybrat více možností)", en: "What are you interested in? (select all that apply)" },
    "formular.label_selected": { sk: "Vybrané produkty z katalógu", cs: "Vybrané produkty z katalogu", en: "Selected products from catalogue" },
    "formular.selected_empty": {
      sk: "Zatiaľ ste nepridali konkrétne položky — môžete ich pridať tlačidlom „+ Do dopytu“ pri produktoch alebo napísať nižšie.",
      cs: "Zatím jste nepřidali konkrétní položky — můžete je přidat tlačítkem „+ Do poptávky“ u produktů nebo napsat níže.",
      en: "No specific items added yet — click \"+ Add to Inquiry\" on any product above or enter them below."
    },
    "formular.label_firma": { sk: "Názov firmy *", cs: "Název firmy *", en: "Company name *" },
    "formular.placeholder_firma": { sk: "Napr. KOVO Strojárne s.r.o.", cs: "Např. KOVO Strojírny s.r.o.", en: "e.g. Acme Metalworks Ltd." },
    "formular.label_meno": { sk: "Meno a priezvisko", cs: "Jméno a příjmení", en: "Contact person" },
    "formular.placeholder_meno": { sk: "Vaše meno", cs: "Vaše jméno", en: "Your name" },
    "formular.label_email": { sk: "E-mail *", cs: "E-mail *", en: "Email *" },
    "formular.placeholder_email": { sk: "vas@email.sk", cs: "vas@email.cz", en: "you@company.com" },
    "formular.label_telefon": { sk: "Telefón", cs: "Telefon", en: "Phone" },
    "formular.placeholder_telefon": { sk: "+421 / +420 ...", cs: "+420 / +421 ...", en: "+420 / +421 ..." },
    "formular.label_produkt": { sk: "Ďalšie produkty / objednávacie kódy", cs: "Další produkty / objednací kódy", en: "Additional products / part codes" },
    "formular.placeholder_produkt": { sk: "Napr. Pilot 200, FBC 32-5/50 (3 ks), Maska Panorama...", cs: "Např. Pilot 200, FBC 32-5/50 (3 ks), Maska Panorama...", en: "e.g. Pilot 200, FBC 32-5/50 (3 pcs), Panorama Helmet..." },
    "formular.label_dotaz": { sk: "Váš dotaz / technické požiadavky *", cs: "Váš dotaz / technické požadavky *", en: "Your inquiry / technical requirements *" },
    "formular.placeholder_dotaz": { sk: "Popíšte požadovaný materiál, množstvo, pracovný tlak alebo termín dodania...", cs: "Popište požadovaný materiál, množství, pracovní tlak nebo termín dodání...", en: "Describe quantities, abrasive type, operating pressure, or delivery timeline..." },
    "formular.submit": { sk: "Odoslať dopyt e-mailom", cs: "Odeslat poptávku e-mailem", en: "Send Inquiry by Email" },
    "formular.sending": { sk: "Odosielam dopyt...", cs: "Odesílám poptávku...", en: "Sending inquiry..." },
    "formular.success_server": {
      sk: "Ďakujeme! Váš dopyt bol úspešne odoslaný na semi@semi.sk. Čoskoro sa vám ozveme.",
      cs: "Děkujeme! Vaše poptávka byla úspěšně odeslána na semi@semi.sk. Brzy se vám ozveme.",
      en: "Thank you! Your inquiry has been sent to semi@semi.sk. We will get back to you shortly."
    },
    "formular.mailto_ready": {
      sk: "Váš dopyt je pripravený na odoslanie. Kliknite nižšie pre otvorenie vo vašom e-mailovom kliente (semi@semi.sk) alebo si text skopírujte:",
      cs: "Vaše poptávka je připravena k odeslání. Klikněte níže pro otevření ve vašem e-mailovém klientu (semi@semi.sk) nebo si text zkopírujte:",
      en: "Your inquiry is ready to send. Click below to open it in your email client (semi@semi.sk) or copy the formatted text:"
    },
    "formular.open_mail": { sk: "Otvoriť v e-mailovom kliente", cs: "Otevřít v e-mailovém klientu", en: "Open in Email Client" },
    "formular.copy_text": { sk: "Skopírovať text dopytu", cs: "Zkopírovat text poptávky", en: "Copy Inquiry Text" },
    "formular.copied": { sk: "Text dopytu skopírovaný do schránky!", cs: "Text poptávky zkopírován do schránky!", en: "Inquiry text copied to clipboard!" },
    "formular.validation_err": { sk: "Prosím vyplňte názov firmy, platný e-mail a text dotazu.", cs: "Prosím vyplňte název firmy, platný e-mail a text dotazu.", en: "Please fill in your company name, a valid email address, and your message." },

    "fab.label": { sk: "Dopyt", cs: "Poptávka", en: "Inquiry" },
    "toast.added": { sk: "Pridané do dopytu:", cs: "Přidáno do poptávky:", en: "Added to inquiry:" },
    "modal.close": { sk: "Zavrieť", cs: "Zavřít", en: "Close" },
    "footer.rights": { sk: "Všetky práva vyhradené.", cs: "Všechna práva vyhrazena.", en: "All rights reserved." }
  };

  var savedLang = localStorage.getItem("semiLang") || "sk";
  var state = {
    lang: savedLang === "cs" ? "sk" : savedLang,
    category: "all",
    activeBannerCategory: null,
    heroShowcaseIds: [],
    search: "",
    inquiryItems: [], // { key, code, label, qty }
    selectedInterests: new Set(),
    activeModalProduct: null
  };

  function t(key) {
    var entry = translations[key];
    if (!entry) return key;
    return entry[state.lang] || entry.sk;
  }

  function loc(obj) {
    if (!obj) return "";
    if (typeof obj === "string") return obj;
    return obj[state.lang] || obj.sk || obj.en || "";
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  /* ==================== TOAST ==================== */
  var toastTimer;
  function showToast(msg) {
    var el = document.getElementById("toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      el.classList.remove("show");
    }, 2800);
  }

  /* ==================== INQUIRY CART ==================== */
  function addInquiryItem(key, code, label, image) {
    var existing = state.inquiryItems.find(function (it) { return it.key === key; });
    if (existing) {
      existing.qty += 1;
      if (!existing.image && image) existing.image = image;
    } else {
      state.inquiryItems.push({ key: key, code: code, label: label, image: image || "", qty: 1 });
    }
    renderInquiryCart();
    renderProducts();
    if (state.activeModalProduct) {
      renderProductModalContent(state.activeModalProduct);
    }
    showToast(t("toast.added") + " " + (code ? code + " — " : "") + label);
  }

  function updateInquiryQty(key, delta) {
    var idx = state.inquiryItems.findIndex(function (it) { return it.key === key; });
    if (idx === -1) return;
    state.inquiryItems[idx].qty += delta;
    if (state.inquiryItems[idx].qty <= 0) {
      state.inquiryItems.splice(idx, 1);
    }
    renderInquiryCart();
    renderProducts();
  }

  function isInInquiry(key) {
    return state.inquiryItems.some(function (it) { return it.key === key; });
  }

  function renderInquiryCart() {
    var wrap = document.getElementById("inquiry-selected-list");
    var fab = document.getElementById("inquiry-fab");
    var fabCount = document.getElementById("inquiry-fab-count");
    var totalQty = state.inquiryItems.reduce(function (sum, it) { return sum + it.qty; }, 0);

    if (fab && fabCount) {
      fabCount.textContent = String(totalQty);
      fab.classList.toggle("visible", totalQty > 0);
    }

    if (!wrap) return;
    if (state.inquiryItems.length === 0) {
      wrap.innerHTML = '<p class="selected-empty">' + escapeHtml(t("formular.selected_empty")) + "</p>";
      return;
    }

    wrap.innerHTML = state.inquiryItems.map(function (it) {
      return (
        '<div class="selected-item" data-key="' + escapeHtml(it.key) + '">' +
          '<div class="selected-item-info">' +
            (it.image ? '<span class="selected-item-thumb"><img src="' + escapeHtml(it.image) + '" alt="' + escapeHtml(it.label) + '"></span>' : "") +
            '<div class="selected-item-text">' +
              (it.code ? '<span class="code-pill">' + escapeHtml(it.code) + "</span>" : "") +
              '<span class="selected-item-name">' + escapeHtml(it.label) + "</span>" +
            "</div>" +
          "</div>" +
          '<div class="selected-item-controls">' +
            '<button type="button" class="qty-btn" data-action="dec" aria-label="-">−</button>' +
            '<span class="qty-val">' + it.qty + "</span>" +
            '<button type="button" class="qty-btn" data-action="inc" aria-label="+">+</button>' +
            '<button type="button" class="qty-btn qty-remove" data-action="rem" aria-label="Remove">×</button>' +
          "</div>" +
        "</div>"
      );
    }).join("");

    wrap.querySelectorAll(".selected-item").forEach(function (row) {
      var k = row.getAttribute("data-key");
      row.querySelector('[data-action="dec"]').addEventListener("click", function () { updateInquiryQty(k, -1); });
      row.querySelector('[data-action="inc"]').addEventListener("click", function () { updateInquiryQty(k, 1); });
      row.querySelector('[data-action="rem"]').addEventListener("click", function () { updateInquiryQty(k, -9999); });
    });
  }

  /* ==================== CATEGORY TABS & PRODUCTS ==================== */
  function renderCategoryTabs() {
    var tabsEl = document.getElementById("category-tabs");
    if (!tabsEl) return;

    tabsEl.innerHTML = DATA.categories.map(function (cat) {
      var count = cat.id === "all"
        ? DATA.products.length
        : DATA.products.filter(function (p) { return p.category === cat.id; }).length;
      var active = state.category === cat.id ? " active" : "";
      return (
        '<button type="button" class="cat-tab' + active + '" data-cat="' + cat.id + '">' +
          escapeHtml(loc(cat.label)) +
          ' <span class="cat-count">' + count + "</span>" +
        "</button>"
      );
    }).join("");

    tabsEl.querySelectorAll(".cat-tab").forEach(function (btn) {
      btn.addEventListener("click", function () {
        state.category = btn.getAttribute("data-cat");
        renderCategoryTabs();
        renderProducts();
      });
    });
  }

  function filterProducts() {
    var q = state.search.trim().toLowerCase();
    return DATA.products.filter(function (p) {
      if (state.category !== "all" && p.category !== state.category) return false;
      if (!q) return true;
      var hay = [
        loc(p.name),
        loc(p.summary),
        loc(p.badge),
        p.variants.map(function (v) { return v.code + " " + loc(v.desc); }).join(" ")
      ].join(" ").toLowerCase();
      return hay.indexOf(q) !== -1;
    });
  }

  function renderProductCardsInto(grid, list) {
    if (!grid) return;

    if (list.length === 0) {
      grid.innerHTML = '<div class="products-empty">' + escapeHtml(t("produkty.empty")) + "</div>";
      return;
    }

    grid.innerHTML = list.map(function (p) {
      var pName = loc(p.name);
      var inCart = isInInquiry("prod:" + p.id);
      var previewCodes = p.variants.slice(0, 4).map(function (v) {
        return '<span class="mini-code">' + escapeHtml(v.code) + "</span>";
      }).join("");
      var extraCount = p.variants.length > 4 ? '<span class="mini-code mini-more">+' + (p.variants.length - 4) + "</span>" : "";

      return (
        '<article class="product-card" data-id="' + p.id + '">' +
          '<div class="product-media">' +
            '<img src="' + escapeHtml(p.image) + '" alt="' + escapeHtml(pName) + '" loading="lazy">' +
            '<span class="product-badge' + (p.source === "floblast" ? " badge-floblast" : "") + '">' + escapeHtml(loc(p.badge)) + "</span>" +
          "</div>" +
          '<div class="product-body">' +
            '<h3 class="product-title">' + escapeHtml(pName) + "</h3>" +
            '<p class="product-summary">' + escapeHtml(loc(p.summary)) + "</p>" +
            '<div class="product-codes">' + previewCodes + extraCount + "</div>" +
            '<div class="product-actions">' +
              '<button type="button" class="btn-outline btn-detail" data-id="' + p.id + '">' +
                escapeHtml(t("produkty.detail_btn")) + " (" + p.variants.length + ")" +
              "</button>" +
              '<button type="button" class="btn-add' + (inCart ? " added" : "") + '" data-id="' + p.id + '">' +
                escapeHtml(inCart ? t("produkty.added_btn") : t("produkty.add_btn")) +
              "</button>" +
            "</div>" +
          "</div>" +
        "</article>"
      );
    }).join("");

    grid.querySelectorAll(".btn-detail").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var prod = DATA.products.find(function (p) { return p.id === btn.getAttribute("data-id"); });
        if (prod) openProductModal(prod);
      });
    });

    grid.querySelectorAll(".product-media, .product-title").forEach(function (el) {
      el.addEventListener("click", function () {
        var card = el.closest(".product-card");
        var prod = DATA.products.find(function (p) { return p.id === card.getAttribute("data-id"); });
        if (prod) openProductModal(prod);
      });
    });

    grid.querySelectorAll(".btn-add").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var prod = DATA.products.find(function (p) { return p.id === btn.getAttribute("data-id"); });
        if (prod) addInquiryItem("prod:" + prod.id, prod.variants[0] ? prod.variants[0].code : "", loc(prod.name), prod.image);
      });
    });
  }

  function renderProducts() {
    var grid = document.getElementById("product-grid");
    renderProductCardsInto(grid, filterProducts());
    renderBannerDrawer();
  }

  function renderBannerDrawer() {
    var drawer = document.getElementById("banner-drawer");
    var titleEl = document.getElementById("banner-drawer-title");
    var countEl = document.getElementById("banner-drawer-count");
    var gridEl = document.getElementById("banner-drawer-grid");
    if (!drawer || !gridEl) return;

    var activeCat = state.activeBannerCategory;
    document.querySelectorAll(".banner-polozka[data-target-cat]").forEach(function (card) {
      var isMatch = activeCat && card.getAttribute("data-target-cat") === activeCat;
      card.classList.toggle("active", Boolean(isMatch));
      card.setAttribute("aria-expanded", isMatch ? "true" : "false");
    });

    if (!activeCat) {
      drawer.classList.remove("open");
      drawer.setAttribute("aria-hidden", "true");
      return;
    }

    var catMeta = DATA.categories.find(function (c) { return c.id === activeCat; });
    var list = DATA.products.filter(function (p) { return p.category === activeCat; });

    if (titleEl) {
      var bannerCard = document.querySelector('.banner-polozka[data-target-cat="' + activeCat + '"] strong');
      titleEl.textContent = bannerCard ? bannerCard.textContent : (catMeta ? loc(catMeta.label) : "");
    }
    if (countEl) {
      countEl.textContent = list.length + " " + t("produkty.variants_count");
    }

    renderProductCardsInto(gridEl, list);
    drawer.classList.add("open");
    drawer.setAttribute("aria-hidden", "false");
  }

  /* ==================== PRODUCT DETAIL MODAL ==================== */
  function openProductModal(prod) {
    state.activeModalProduct = prod;
    var modal = document.getElementById("product-modal");
    if (!modal) return;
    renderProductModalContent(prod);
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeProductModal() {
    var modal = document.getElementById("product-modal");
    if (!modal) return;
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    state.activeModalProduct = null;
    document.body.style.overflow = "";
  }

  function renderProductModalContent(prod) {
    var body = document.getElementById("product-modal-body");
    if (!body) return;
    var thumbs = (prod.gallery && prod.gallery.length > 1)
      ? '<div class="modal-thumbs">' + prod.gallery.map(function (src, i) {
          return '<button type="button" class="modal-thumb' + (i === 0 ? " active" : "") + '" data-src="' + escapeHtml(src) + '"><img src="' + escapeHtml(src) + '" alt=""></button>';
        }).join("") + "</div>"
      : "";

    var rows = prod.variants.map(function (v, idx) {
      var vKey = "var:" + prod.id + ":" + idx;
      var inCart = isInInquiry(vKey);
      return (
        "<tr>" +
          "<td>" + escapeHtml(v.pos) + "</td>" +
          '<td><span class="code-pill">' + escapeHtml(v.code) + "</span></td>" +
          "<td>" + escapeHtml(loc(v.desc)) + "</td>" +
          '<td class="td-action"><button type="button" class="btn-mini-add' + (inCart ? " added" : "") + '" data-vidx="' + idx + '">' +
            escapeHtml(inCart ? "✓" : "+") +
          "</button></td>" +
        "</tr>"
      );
    }).join("");

    var pdfJumpBtn = prod.source === "floblast"
      ? '<button type="button" class="btn-outline btn-open-cat-modal" data-prod="' + prod.id + '">' + escapeHtml(t("katalogy.open_pdf")) + " (" + escapeHtml(prod.cataloguePages || "") + ")</button>"
      : "";

    body.innerHTML =
      '<div class="modal-header-grid">' +
        '<div class="modal-gallery">' +
          '<div class="modal-main-img"><img id="modal-active-img" src="' + escapeHtml(prod.image) + '" alt="' + escapeHtml(loc(prod.name)) + '"></div>' +
          thumbs +
        "</div>" +
        '<div class="modal-info">' +
          '<span class="product-badge' + (prod.source === "floblast" ? " badge-floblast" : "") + '">' + escapeHtml(loc(prod.badge)) + "</span>" +
          "<h3>" + escapeHtml(loc(prod.name)) + "</h3>" +
          "<p>" + escapeHtml(loc(prod.summary)) + "</p>" +
          '<div class="modal-cta-row">' +
            '<button type="button" class="btn-primary" id="modal-add-whole">' + escapeHtml(t("produkty.add_btn")) + "</button>" +
            pdfJumpBtn +
          "</div>" +
        "</div>" +
      "</div>" +
      '<div class="modal-table-wrap">' +
        '<div class="modal-table-title">' + escapeHtml(loc(prod.tableTitle)) + "</div>" +
        '<table class="spec-table">' +
          "<thead><tr>" +
            "<th>" + escapeHtml(t("produkty.col_pos")) + "</th>" +
            "<th>" + escapeHtml(t("produkty.col_code")) + "</th>" +
            "<th>" + escapeHtml(t("produkty.col_desc")) + "</th>" +
            "<th>" + escapeHtml(t("produkty.col_action")) + "</th>" +
          "</tr></thead>" +
          "<tbody>" + rows + "</tbody>" +
        "</table>" +
      "</div>";

    body.querySelectorAll(".modal-thumb").forEach(function (th) {
      th.addEventListener("click", function () {
        var mainImg = document.getElementById("modal-active-img");
        if (mainImg) mainImg.src = th.getAttribute("data-src");
        body.querySelectorAll(".modal-thumb").forEach(function (b) { b.classList.remove("active"); });
        th.classList.add("active");
      });
    });

    body.querySelectorAll(".btn-mini-add").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var idx = parseInt(btn.getAttribute("data-vidx"), 10);
        var v = prod.variants[idx];
        if (v) addInquiryItem("var:" + prod.id + ":" + idx, v.code, loc(v.desc), prod.image);
      });
    });

    var addWhole = document.getElementById("modal-add-whole");
    if (addWhole) {
      addWhole.addEventListener("click", function () {
        addInquiryItem("prod:" + prod.id, prod.variants[0] ? prod.variants[0].code : "", loc(prod.name), prod.image);
      });
    }

    var catBtn = body.querySelector(".btn-open-cat-modal");
    if (catBtn) {
      catBtn.addEventListener("click", function () {
        var tocItem = DATA.floblastToc.find(function (item) { return item.productId === prod.id; });
        closeProductModal();
        openPdfModal(tocItem ? tocItem.pdfPage : 1);
      });
    }
  }

  /* ==================== FLO-BLAST CATALOGUE & PDF MODAL ==================== */
  function renderCatalogueExtras() {
    var tocEl = document.getElementById("floblast-toc");
    if (tocEl) {
      tocEl.innerHTML = DATA.floblastToc.map(function (item) {
        return (
          '<button type="button" class="toc-row" data-pdfpage="' + item.pdfPage + '">' +
            '<span class="toc-title">' + escapeHtml(loc(item.title)) + "</span>" +
            '<span class="toc-pages">str. ' + escapeHtml(item.pages) + "</span>" +
          "</button>"
        );
      }).join("");

      tocEl.querySelectorAll(".toc-row").forEach(function (btn) {
        btn.addEventListener("click", function () {
          openPdfModal(parseInt(btn.getAttribute("data-pdfpage"), 10) || 1);
        });
      });
    }

    var airBody = document.getElementById("air-chart-body");
    if (airBody) {
      airBody.innerHTML = DATA.airChart.map(function (row) {
        return (
          "<tr>" +
            "<td><strong>" + escapeHtml(row.bore) + "</strong></td>" +
            "<td>" + escapeHtml(row.air) + "</td>" +
            "<td>" + escapeHtml(row.power) + "</td>" +
            "<td>" + escapeHtml(row.abrasive) + "</td>" +
          "</tr>"
        );
      }).join("");
    }
  }

  function openPdfModal(pageNum) {
    var modal = document.getElementById("pdf-modal");
    var frame = document.getElementById("pdf-iframe");
    if (!modal || !frame) return;
    var hash = pageNum && pageNum > 1 ? "#page=" + pageNum : "#view=FitH";
    frame.src = PDF_PATH + hash;
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closePdfModal() {
    var modal = document.getElementById("pdf-modal");
    var frame = document.getElementById("pdf-iframe");
    if (!modal) return;
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    if (frame) frame.src = "about:blank";
    document.body.style.overflow = "";
  }

  /* ==================== INTEREST CHECKBOXES & EMAIL FORM ==================== */
  function renderInterestChips() {
    var wrap = document.getElementById("interest-chips");
    if (!wrap) return;
    wrap.innerHTML = DATA.interestOptions.map(function (opt) {
      var checked = state.selectedInterests.has(opt.id);
      return (
        '<label class="interest-chip' + (checked ? " active" : "") + '">' +
          '<input type="checkbox" value="' + opt.id + '"' + (checked ? " checked" : "") + ">" +
          "<span>" + escapeHtml(loc(opt.label)) + "</span>" +
        "</label>"
      );
    }).join("");

    wrap.querySelectorAll('input[type="checkbox"]').forEach(function (cb) {
      cb.addEventListener("change", function () {
        if (cb.checked) state.selectedInterests.add(cb.value);
        else state.selectedInterests.delete(cb.value);
        cb.closest(".interest-chip").classList.toggle("active", cb.checked);
      });
    });
  }

  function buildInquirySummaryText(fields) {
    var lang = fields.lang || state.lang || "sk";
    var copy = {
      sk: {
        greeting: "Dobrý deň,",
        intro: "zasielam nezáväzný dopyt prostredníctvom webovej stránky SEMI s.r.o. Prosím o vypracovanie cenovej ponuky a technického odporúčania.",
        secContact: "KONTAKTNÉ ÚDAJE",
        firma: "Firma",
        meno: "Kontaktná osoba",
        email: "E-mail",
        telefon: "Telefón",
        secInterests: "OBLASTI ZÁUJMU",
        secProducts: "VYBRANÉ PRODUKTY / OBJEDNÁVACIE KÓDY",
        secMessage: "DOPYT A TECHNICKÉ POŽIADAVKY",
        none: "Neuvedené",
        closing: "Ďakujem vopred za skorú odpoveď.",
        regards: "S pozdravom,",
        footer: "Odoslané cez formulár www.semi.sk"
      },
      cs: {
        greeting: "Dobrý den,",
        intro: "zasílám nezávaznou poptávku prostřednictvím webové stránky SEMI s.r.o. Prosím o vypracování cenové nabídky a technického doporučení.",
        secContact: "KONTAKTNÍ ÚDAJE",
        firma: "Firma",
        meno: "Kontaktní osoba",
        email: "E-mail",
        telefon: "Telefon",
        secInterests: "OBLASTI ZÁJMU",
        secProducts: "VYBRANÉ PRODUKTY / OBJEDNACÍ KÓDY",
        secMessage: "POPTÁVKA A TECHNICKÉ POŽADAVKY",
        none: "Neuvedeno",
        closing: "Předem děkuji za brzkou odpověď.",
        regards: "S pozdravem,",
        footer: "Odesláno přes formulář www.semi.sk"
      },
      en: {
        greeting: "Hello,",
        intro: "I am sending a non-binding inquiry via the SEMI s.r.o. website. Please provide a quotation and technical recommendation.",
        secContact: "CONTACT DETAILS",
        firma: "Company",
        meno: "Contact Person",
        email: "Email",
        telefon: "Phone",
        secInterests: "AREAS OF INTEREST",
        secProducts: "SELECTED PRODUCTS / PART CODES",
        secMessage: "INQUIRY & TECHNICAL REQUIREMENTS",
        none: "Not specified",
        closing: "Thank you in advance for your prompt response.",
        regards: "Best regards,",
        footer: "Sent via www.semi.sk inquiry form"
      }
    }[lang] || {};

    var now = new Date();
    var dateStr = now.toLocaleDateString(lang === "en" ? "en-GB" : lang === "cs" ? "cs-CZ" : "sk-SK", {
      year: "numeric",
      month: "2-digit",
      day: "2-digit"
    });

    var lines = [
      copy.greeting,
      "",
      copy.intro,
      "",
      "━━━ " + copy.secContact + " ━━━━━━━━━━━━━━━━━━━━━━━━━━",
      "• " + copy.firma + ": " + fields.firma,
      "• " + copy.meno + ": " + (fields.meno || copy.none),
      "• " + copy.email + ": " + fields.email,
      "• " + copy.telefon + ": " + (fields.telefon || copy.none),
      ""
    ];

    if (fields.zaujmyList && fields.zaujmyList.length > 0) {
      lines.push("━━━ " + copy.secInterests + " ━━━━━━━━━━━━━━━━━━━━━━━━━━");
      fields.zaujmyList.forEach(function (item) {
        lines.push("▸ " + item);
      });
      lines.push("");
    }

    if (fields.produktyList && fields.produktyList.length > 0) {
      lines.push("━━━ " + copy.secProducts + " ━━━━━━━━━━");
      fields.produktyList.forEach(function (item, idx) {
        lines.push((idx + 1) + ". " + item);
      });
      lines.push("");
    }

    lines.push("━━━ " + copy.secMessage + " ━━━━━━━━━━━━━━");
    lines.push(fields.dotaz);
    lines.push("");
    lines.push("────────────────────────────────────────");
    lines.push(copy.closing);
    lines.push("");
    lines.push(copy.regards);
    lines.push(fields.meno ? fields.meno + " (" + fields.firma + ")" : fields.firma);
    lines.push("");
    lines.push(copy.footer + " • " + dateStr);

    return lines.join("\n");
  }

  function initInquiryForm() {
    var form = document.getElementById("inquiry-form");
    var statusBox = document.getElementById("form-status");
    if (!form || !statusBox) return;

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var firma = form.firma.value.trim();
      var meno = form.meno.value.trim();
      var email = form.email.value.trim();
      var telefon = form.telefon.value.trim();
      var extraProdukt = form.produkt.value.trim();
      var dotaz = form.dotaz.value.trim();

      if (!firma || !email || email.indexOf("@") === -1 || !dotaz) {
        statusBox.className = "form-status status-error";
        statusBox.innerHTML = "<p>" + escapeHtml(t("formular.validation_err")) + "</p>";
        return;
      }

      var interestsList = DATA.interestOptions
        .filter(function (o) { return state.selectedInterests.has(o.id); })
        .map(function (o) { return loc(o.label); });

      var productsLines = state.inquiryItems.map(function (it) {
        return (it.code ? "[" + it.code + "] " : "") + it.label + " × " + it.qty + " ks";
      });
      if (extraProdukt) {
        productsLines.push(extraProdukt);
      }

      var payload = {
        firma: firma,
        meno: meno,
        email: email,
        telefon: telefon,
        zaujmy: interestsList.join(", "),
        zaujmyList: interestsList,
        produkty: productsLines.join("\n"),
        produktyList: productsLines,
        dotaz: dotaz,
        lang: state.lang
      };

      var subjectPrefix = state.lang === "en"
        ? "Product Inquiry — "
        : state.lang === "cs"
          ? "Nezávazná poptávka — "
          : "Nezáväzný dopyt — ";

      var fullText = buildInquirySummaryText(payload);
      var mailtoHref =
        "mailto:" + RECIPIENT_EMAIL +
        "?cc=" + encodeURIComponent(CC_EMAIL) +
        "&subject=" + encodeURIComponent(subjectPrefix + firma + " | SEMI s.r.o.") +
        "&body=" + encodeURIComponent(fullText);

      statusBox.className = "form-status status-ready";
      statusBox.innerHTML =
        "<p>" + escapeHtml(t("formular.mailto_ready")) + "</p>" +
        '<div class="status-actions">' +
          '<a class="btn-primary" href="' + mailtoHref + '">' + escapeHtml(t("formular.open_mail")) + "</a>" +
          '<button type="button" class="btn-outline" id="copy-inquiry-btn">' + escapeHtml(t("formular.copy_text")) + "</button>" +
        "</div>";

      var copyBtn = document.getElementById("copy-inquiry-btn");
      if (copyBtn) {
        copyBtn.addEventListener("click", function () {
          if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(fullText).then(function () {
              showToast(t("formular.copied"));
            });
          } else {
            var ta = document.createElement("textarea");
            ta.value = fullText;
            document.body.appendChild(ta);
            ta.select();
            document.execCommand("copy");
            document.body.removeChild(ta);
            showToast(t("formular.copied"));
          }
        });
      }

      // Immediately open the user's default mail client with pre-filled recipient, CC, subject, and body
      window.location.href = mailtoHref;
    });
  }

  /* ==================== HERO RANDOM PRODUCT SHOWCASE ==================== */
  function pickRandomHeroProduct(excludeId) {
    var pool = (DATA && DATA.products) ? DATA.products.slice() : [];
    if (pool.length === 0) return null;
    if (pool.length > 1 && excludeId) {
      pool = pool.filter(function (p) { return p.id !== excludeId; });
    }
    return pool[Math.floor(Math.random() * pool.length)];
  }

  function renderHeroShowcase() {
    var grid = document.getElementById("hero-showcase-grid");
    if (!grid || !DATA || !DATA.products) return;

    if (!state.heroShowcaseIds || state.heroShowcaseIds.length === 0) {
      var first = pickRandomHeroProduct(null);
      state.heroShowcaseIds = first ? [first.id] : [];
    }

    var p = DATA.products.find(function (item) { return item.id === state.heroShowcaseIds[0]; });
    if (!p) return;

    var pName = loc(p.name);
    var pBadge = loc(p.badge);
    var pSummary = loc(p.summary);

    grid.innerHTML =
      '<button type="button" class="hero-mini-card" data-id="' + escapeHtml(p.id) + '">' +
        '<span class="hero-mini-media">' +
          '<img src="' + escapeHtml(p.image) + '" alt="' + escapeHtml(pName) + '">' +
        "</span>" +
        '<span class="hero-mini-badge">' + escapeHtml(pBadge) + "</span>" +
        '<span class="hero-mini-title">' + escapeHtml(pName) + "</span>" +
        '<span class="hero-mini-summary">' + escapeHtml(pSummary) + "</span>" +
      "</button>";

    var card = grid.querySelector(".hero-mini-card");
    if (card) {
      card.addEventListener("click", function () {
        openProductModal(p);
      });
    }
  }

  function initHeroShowcase() {
    var showcase = document.querySelector(".hero-showcase");
    var grid = document.getElementById("hero-showcase-grid");
    var shuffleBtn = document.getElementById("hero-showcase-shuffle");
    if (!grid) return;

    var isHovered = false;

    function refreshShowcase() {
      grid.classList.add("fading");
      setTimeout(function () {
        var currentId = state.heroShowcaseIds && state.heroShowcaseIds[0];
        var next = pickRandomHeroProduct(currentId);
        if (next) {
          state.heroShowcaseIds = [next.id];
          renderHeroShowcase();
        }
        grid.classList.remove("fading");
      }, 180);
    }

    var autoTimer = setInterval(function () {
      if (!isHovered) refreshShowcase();
    }, 6000);

    if (showcase) {
      showcase.addEventListener("mouseenter", function () { isHovered = true; });
      showcase.addEventListener("mouseleave", function () { isHovered = false; });
      showcase.addEventListener("focusin", function () { isHovered = true; });
      showcase.addEventListener("focusout", function (event) {
        if (!showcase.contains(event.relatedTarget)) isHovered = false;
      });
    }

    if (shuffleBtn) {
      shuffleBtn.addEventListener("click", function () {
        clearInterval(autoTimer);
        refreshShowcase();
        autoTimer = setInterval(function () {
          if (!isHovered) refreshShowcase();
        }, 6000);
      });
    }

    var promoCard = document.getElementById("hero-promo-card");
    if (promoCard) {
      promoCard.addEventListener("click", function () {
        state.selectedInterests.add("masks");
        renderInterestChips();
        var prodInput = document.getElementById("produkt");
        if (prodInput && !prodInput.value.trim()) {
          prodInput.value = t("hero.promo_masks_title");
        }
        scrollToPageTarget("#formular");
      });
    }
  }

  /* ==================== APPLY LANGUAGE ==================== */
  function applyLanguage() {
    document.documentElement.setAttribute("lang", state.lang);

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      el.textContent = t(el.getAttribute("data-i18n"));
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach(function (el) {
      el.setAttribute("placeholder", t(el.getAttribute("data-i18n-placeholder")));
    });
    document.querySelectorAll("[data-i18n-alt]").forEach(function (el) {
      el.setAttribute("alt", t(el.getAttribute("data-i18n-alt")));
    });
    document.querySelectorAll("[data-i18n-aria]").forEach(function (el) {
      el.setAttribute("aria-label", t(el.getAttribute("data-i18n-aria")));
    });
    document.querySelectorAll(".slide-dots button").forEach(function (el, i) {
      el.setAttribute("aria-label", t("slide.dot") + " " + (i + 1));
    });
    var langCurrent = document.getElementById("lang-current");
    document.querySelectorAll(".lang-option").forEach(function (btn) {
      var isActive = btn.getAttribute("data-lang") === state.lang;
      btn.classList.toggle("active", isActive);
      btn.setAttribute("aria-checked", isActive ? "true" : "false");
      if (isActive && langCurrent) {
        langCurrent.textContent = btn.getAttribute("data-code") || state.lang.toUpperCase();
      }
    });

    renderCategoryTabs();
    renderProducts();
    renderHeroShowcase();
    renderCatalogueExtras();
    renderInterestChips();
    renderInquiryCart();
    if (state.activeModalProduct) {
      renderProductModalContent(state.activeModalProduct);
    }
  }

  /* ==================== SLIDESHOW ==================== */
  function initSlideshow() {
    var slideshow = document.querySelector(".slideshow");
    if (!slideshow) return;
    var slides = slideshow.querySelectorAll(".slide");
    var dotsWrap = slideshow.querySelector(".slide-dots");
    var captionEl = document.getElementById("slide-caption");
    var current = 0;
    var timer;

    slides.forEach(function (_, i) {
      var dot = document.createElement("button");
      dot.type = "button";
      if (i === 0) dot.classList.add("active");
      dot.addEventListener("click", function () {
        show(i);
        resetTimer();
      });
      dotsWrap.appendChild(dot);
    });
    var dots = dotsWrap.querySelectorAll("button");

    function updateCaption() {
      if (captionEl && slides[current]) {
        captionEl.textContent = slides[current].getAttribute("alt") || "";
      }
    }

    function show(index) {
      slides[current].classList.remove("active");
      dots[current].classList.remove("active");
      current = (index + slides.length) % slides.length;
      slides[current].classList.add("active");
      dots[current].classList.add("active");
      updateCaption();
    }

    function resetTimer() {
      clearInterval(timer);
      timer = setInterval(function () { show(current + 1); }, 5500);
    }

    slideshow.querySelector(".slide-next").addEventListener("click", function () {
      show(current + 1);
      resetTimer();
    });
    slideshow.querySelector(".slide-prev").addEventListener("click", function () {
      show(current - 1);
      resetTimer();
    });

    var touchStartX = 0;
    var touchStartY = 0;
    slideshow.addEventListener("touchstart", function (event) {
      if (!event.touches || event.touches.length !== 1) return;
      touchStartX = event.touches[0].clientX;
      touchStartY = event.touches[0].clientY;
    }, { passive: true });

    slideshow.addEventListener("touchend", function (event) {
      if (!event.changedTouches || event.changedTouches.length !== 1) return;
      var dx = event.changedTouches[0].clientX - touchStartX;
      var dy = event.changedTouches[0].clientY - touchStartY;
      if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) {
        show(dx < 0 ? current + 1 : current - 1);
        resetTimer();
      }
    }, { passive: true });

    updateCaption();
    resetTimer();
  }

  /* ==================== NAVIGATION & INTERACTIONS ==================== */
  var activeScrollFrame = null;

  function cancelSmoothScroll() {
    if (activeScrollFrame !== null) {
      cancelAnimationFrame(activeScrollFrame);
      activeScrollFrame = null;
    }
  }

  function animateScrollTo(targetY, duration) {
    cancelSmoothScroll();

    var startY = window.pageYOffset || document.documentElement.scrollTop || 0;
    var maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
    var endY = Math.max(0, Math.min(targetY, maxScroll));
    var distance = endY - startY;

    if (Math.abs(distance) < 1) {
      window.scrollTo({ top: endY, behavior: "instant" });
      return;
    }

    var totalDuration = duration || Math.min(850, Math.max(420, Math.abs(distance) * 0.45));
    var startTime = null;

    function easeInOutCubic(t) {
      return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
    }

    function step(timestamp) {
      if (startTime === null) startTime = timestamp;
      var elapsed = timestamp - startTime;
      var progress = Math.min(elapsed / totalDuration, 1);
      var currentY = startY + distance * easeInOutCubic(progress);

      window.scrollTo({ top: currentY, behavior: "instant" });

      if (progress < 1) {
        activeScrollFrame = requestAnimationFrame(step);
      } else {
        activeScrollFrame = null;
      }
    }

    activeScrollFrame = requestAnimationFrame(step);
  }

  function normalizePathname(pathname) {
    var p = (pathname || "/").replace(/\/index\.html$/i, "/");
    return p || "/";
  }

  function scrollToPageTarget(hash) {
    if (!hash || hash === "#" || hash === "#top") {
      animateScrollTo(0);
      try {
        if (window.location.hash) {
          history.replaceState(null, "", window.location.pathname + window.location.search);
        }
      } catch (_) {}
      return true;
    }

    var targetId = hash.slice(1);
    var target = document.getElementById(targetId);
    if (!target) return false;

    var header = document.querySelector("header");
    var headerOffset = header ? header.offsetHeight + 12 : 84;
    var targetY = target.getBoundingClientRect().top + (window.pageYOffset || document.documentElement.scrollTop || 0) - headerOffset;

    animateScrollTo(targetY);
    try {
      if (window.location.hash !== hash) {
        history.pushState(null, "", hash);
      }
    } catch (_) {}
    return true;
  }

  function initNavigation() {
    var nav = document.querySelector("header nav");
    var toggle = nav ? nav.querySelector(".nav-toggle") : null;

    window.addEventListener("wheel", cancelSmoothScroll, { passive: true });
    window.addEventListener("touchstart", cancelSmoothScroll, { passive: true });

    function closeNav() {
      if (!nav) return;
      nav.classList.remove("nav-open");
      if (toggle) toggle.setAttribute("aria-expanded", "false");
    }

    if (toggle) {
      toggle.addEventListener("click", function () {
        var isOpen = nav.classList.toggle("nav-open");
        toggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
      });
    }

    document.querySelectorAll("header a, a[href^='#']").forEach(function (link) {
      link.addEventListener("click", function (event) {
        var href = link.getAttribute("href");
        if (!href || href.indexOf("mailto:") === 0 || href.indexOf("tel:") === 0) return;

        var url;
        try {
          url = new URL(href, window.location.href);
        } catch (_) {
          return;
        }

        var samePage =
          url.origin === window.location.origin &&
          normalizePathname(url.pathname) === normalizePathname(window.location.pathname);

        if (samePage) {
          var handled = scrollToPageTarget(url.hash);
          if (handled) {
            event.preventDefault();
          }
        }
        closeNav();
      });
    });

    document.addEventListener("click", function (event) {
      if (nav && !nav.contains(event.target)) closeNav();
    });
  }

  function initHeroCategoryLinks() {
    document.querySelectorAll(".banner-polozka[data-target-cat]").forEach(function (card) {
      card.addEventListener("click", function () {
        var targetCat = card.getAttribute("data-target-cat");
        if (!targetCat) return;
        state.activeBannerCategory = state.activeBannerCategory === targetCat ? null : targetCat;
        renderBannerDrawer();
      });
    });

    var closeBtn = document.getElementById("banner-drawer-close");
    if (closeBtn) {
      closeBtn.addEventListener("click", function () {
        state.activeBannerCategory = null;
        renderBannerDrawer();
      });
    }
  }

  function initModals() {
    var prodModal = document.getElementById("product-modal");
    if (prodModal) {
      prodModal.querySelector(".modal-close").addEventListener("click", closeProductModal);
      prodModal.addEventListener("click", function (e) {
        if (e.target === prodModal) closeProductModal();
      });
    }

    var pdfModal = document.getElementById("pdf-modal");
    if (pdfModal) {
      pdfModal.querySelector(".modal-close").addEventListener("click", closePdfModal);
      pdfModal.addEventListener("click", function (e) {
        if (e.target === pdfModal) closePdfModal();
      });
    }

    document.querySelectorAll("[data-open-pdf]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var pg = parseInt(btn.getAttribute("data-open-pdf"), 10) || 1;
        openPdfModal(pg);
      });
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") {
        closeProductModal();
        closePdfModal();
      }
    });
  }

  function initSearch() {
    var input = document.getElementById("product-search");
    if (!input) return;
    input.addEventListener("input", function () {
      state.search = input.value;
      renderProducts();
    });
  }

  function initLangSwitch() {
    var switcher = document.getElementById("lang-switch");
    var trigger = document.getElementById("lang-trigger");
    if (!switcher || !trigger) return;

    function closeLangMenu() {
      switcher.classList.remove("open");
      trigger.setAttribute("aria-expanded", "false");
    }

    function toggleLangMenu() {
      var isOpen = switcher.classList.toggle("open");
      trigger.setAttribute("aria-expanded", isOpen ? "true" : "false");
    }

    trigger.addEventListener("click", function (event) {
      event.stopPropagation();
      toggleLangMenu();
    });

    switcher.querySelectorAll(".lang-option").forEach(function (btn) {
      btn.addEventListener("click", function () {
        state.lang = btn.getAttribute("data-lang");
        localStorage.setItem("semiLang", state.lang);
        applyLanguage();
        closeLangMenu();
      });
    });

    document.addEventListener("click", function (event) {
      if (!switcher.contains(event.target)) {
        closeLangMenu();
      }
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") {
        closeLangMenu();
      }
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    initNavigation();
    initHeroShowcase();
    initSlideshow();
    initHeroCategoryLinks();
    initModals();
    initSearch();
    initInquiryForm();
    initLangSwitch();
    applyLanguage();
  });
})();
