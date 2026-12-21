import { imageSize } from "@/lib/image-sizes";
import { AGE_LABEL, MIN_GUEST_AGE, SITE_NAME, SITE_URL, routes, sectionHref, type Locale } from "@/lib/site";

/* ---------------------------------------------------------------------------
 *  Kontakty a zakladni udaje
 * ------------------------------------------------------------------------- */
export const OPERATOR_NAME = "Ivana Smolková";

export const PHONE_LABEL = "+420 777 559 973";
export const PHONE_HREF = "tel:+420777559973";
export const HAS_PHONE = true;

export const EMAIL = "ivanas3004@gmail.com";
export const EMAIL_HREF = "mailto:ivanas3004@gmail.com";
export const HAS_EMAIL = true;

export const WHATSAPP_NUMBER = "";
export const HAS_WHATSAPP = false;

export const ADDRESS_STREET = "U Velkého rybníka 2339/49";
export const ADDRESS_ZIP = "301 00";
export const ADDRESS_CITY = "Plzeň-Bolevec";
export const ADDRESS_FULL = "U Velkého rybníka 2339/49, 301 00 Plzeň-Bolevec";

export const GOOGLE_MAPS_EMBED =
  "https://www.google.com/maps?q=U+Velk%C3%A9ho+rybn%C3%ADka+2339%2F49%2C+Plze%C5%88-Bolevec&hl=cs&z=16&output=embed";
export const GOOGLE_MAPS_LINK =
  "https://www.google.com/maps/search/?api=1&query=U+Velk%C3%A9ho+rybn%C3%ADka+2339%2F49%2C+Plze%C5%88-Bolevec";

/** Oficiální listing na Booking.com (zdroj hodnocení, pravidel a vybavení). */
export const BOOKING_URL = "https://www.booking.com/hotel/cz/apartmany-i-amp-v.html";

export const APARTMENT_COUNT = 4;
export const MAX_GUESTS = 3;
export const MIN_NIGHTS = 1;
export const PETS_ALLOWED = false;
export const STAY_FEE_CZK = 35;
export const CHECK_IN = "15:00–21:00";
export const CHECK_OUT = "do 11:00";
export const QUIET_HOURS = "22:00-07:00";

/** Booking.com guest score (stav k 2026). */
export const BOOKING_SCORE = "9.9";
export const BOOKING_REVIEW_COUNT = 249;

export const TREVLIX_FROM = "2027-01";

export function whatsappHref(locale: Locale): string {
  if (!HAS_WHATSAPP || !WHATSAPP_NUMBER) return sectionHref("contact");
  const text =
    "Dobrý den, mám zájem o ubytování v Apartmánech I&V. Máte prosím volný termín?";
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
}

export const ctaPrimary =
  "box-border inline-flex min-h-12 items-center justify-center text-center rounded-lg border-2 border-transparent bg-accent px-8 py-3.5 text-[15px] leading-none font-semibold tracking-[0.2px] text-white no-underline transition duration-200 hover:bg-accent-lt max-md:w-full";

export const ctaAccentOutline =
  "box-border inline-flex min-h-12 items-center justify-center text-center rounded-lg border-2 border-accent bg-transparent px-8 py-3.5 text-[15px] leading-none font-semibold tracking-[0.2px] text-accent no-underline transition duration-200 hover:bg-accent hover:text-white max-md:w-full";

/* ---------------------------------------------------------------------------
 *  Fotografie
 * ------------------------------------------------------------------------- */
export type GalleryImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

export const FEATURED_GALLERY_COUNT = 9;
const galleries: Record<ApartmentDef["id"], [number, string][]> = {
  1: [
    [8, "Manželská postel a noční stolky"], [7, "Posezení u televize"],
    [22, "Stolek a židle na terase"], [11, "Pohovka u kuchyňského koutu"],
    [2, "Postel s kostkovaným povlečením"], [10, "Přízemí domu"],
    [23, "Terasa u prosklených dveří"], [16, "Molo u Boleveckého rybníka"],
    [21, "Cesta podél vody"], [1, "Postel s připravenými ručníky"],
    [13, "Protější břeh Boleváku"], [20, "Pohled přes hladinu rybníka"],
  ],
  2: [
    [10, "Obývací pokoj s výstupem na terasu"], [4, "Manželská postel"],
    [27, "Kuchyňský kout s lednicí"], [11, "Koupelna s pračkou"],
    [3, "Vchod do apartmánu"], [7, "Pohovka v obývacím pokoji"],
    [19, "Ložnice u okna"], [26, "Jídelní stůl u terasy"],
    [22, "Sprchový kout"], [9, "Pohovka a kuchyňský kout"],
    [29, "Předsíň"], [1, "Rozložená přistýlka"],
  ],
  3: [
    [21, "Obývací pokoj s křeslem a pohovkou"], [1, "Ložnice s manželskou postelí"],
    [15, "Kuchyňská linka"], [4, "Koupelna s velkým zrcadlem"],
    [16, "Křeslo u prosklených dveří"], [24, "Pohovka naproti kuchyni"],
    [3, "Vana pod okny"], [6, "Předsíň s věšákem"],
    [11, "Obývací pokoj s televizí"], [25, "Posezení u konferenčního stolku"],
    [9, "Kuchyňská linka s lednicí"], [30, "Schodiště v domě"],
  ],
  4: [
    [18, "Obývací pokoj s kuchyňským koutem"], [11, "Terasa s výhledem do zeleně"],
    [5, "Koupelna se sprchou"], [22, "Kuchyňská linka"],
    [20, "Pohovka u okna"], [12, "Jídelní stůl a televize"],
    [3, "Předsíň s věšákem"], [15, "Pračka"],
    [29, "Šedá pohovka s červenými polštáři u prosklených dveří"], [24, "Umyvadlo a zrcadlo"],
    [7, "Kuchyňský kout s lednicí"], [2, "Vstup do domu"],
  ],
};

export function previewPath(src: string): string {
  return src.replace("/photos/", "/previews/").replace(".jpg", ".webp");
}

function pad2(n: number): string {
  return String(n).padStart(2, "0");
}

export function getApartmentPhotos(
  apt: 1 | 2 | 3 | 4,
  _locale: Locale = "cs",
  limit = Number.POSITIVE_INFINITY,
): GalleryImage[] {
  return galleries[apt].slice(0, limit).map(([i, caption]) => {
    const src = `/photos/apt${apt}/apt${apt}-${pad2(i)}.jpg`;
    const [width, height] = imageSize(src);
    return { src, alt: `Apartmán ${apt} – ${caption}`, width, height };
  });
}

export function getHeroPhoto(
  _locale: Locale = "cs",
  variant: "desktop" | "mobile" = "desktop",
): GalleryImage {
  const file = variant === "mobile" ? "hero-03.jpg" : "hero-01.jpg";
  const src = `/photos/hero/${file}`;
  const [width, height] = imageSize(src);
  return {
    src,
    alt: `Apartmány I&V – ubytování ${AGE_LABEL} v Plzni na Bolevci`,
    width,
    height,
  };
}

export function getSurroundingsPhotos(_locale: Locale = "cs"): GalleryImage[] {
  const files = [
    { file: "okoli-01.jpg", alt: "Vchod do domu" },
    { file: "okoli-02.jpg", alt: "Velký Bolevecký rybník" },
  ];
  return files.map(({ file, alt }) => {
    const src = `/photos/okoli/${file}`;
    const [width, height] = imageSize(src);
    return { src, alt, width, height };
  });
}

/* ---------------------------------------------------------------------------
 *  Apartmany (fakta)
 * ------------------------------------------------------------------------- */
export type ApartmentDef = {
  id: 1 | 2 | 3 | 4;
  sectionId: string;
  areaM2: number;
  capacity: 2 | 3;
};

export const apartmentsMeta: ApartmentDef[] = [
  { id: 1, sectionId: "apartman-1", areaM2: 41, capacity: 3 },
  { id: 2, sectionId: "apartman-2", areaM2: 41, capacity: 3 },
  { id: 3, sectionId: "apartman-3", areaM2: 65, capacity: 2 },
  { id: 4, sectionId: "apartman-4", areaM2: 46, capacity: 2 },
];

/** Co je v ceně. */
export const pricingIncludes: string[] = [
  "Wi-Fi zdarma v celém objektu",
  "Parkování v uzavřeném areálu",
  "Kuchyňka (lednice, mikrovlnka, kávovar, rychlovarná konvice)",
  "Terasa u každého apartmánu",
  "Poplatek z pobytu 35 Kč / osoba / noc",
];

export const priceRows = [
  { ids: [1, 2], name: "Apartmány 1 a 2", price: 2205, nonRefundable: 1985 },
  { ids: [3], name: "Apartmán 3 Deluxe", price: 2690, nonRefundable: 2421 },
  { ids: [4], name: "Apartmán 4", price: 2299, nonRefundable: 2069 },
];

export function ratesFor(id: ApartmentDef["id"]) {
  return priceRows.find((row) => row.ids.includes(id))!;
}

export function czk(amount: number) {
  return amount.toLocaleString("cs-CZ") + " Kč";
}

/* ---------------------------------------------------------------------------
 *  FAQ (pouze overena fakta)
 * ------------------------------------------------------------------------- */
export const faqItems: { q: string; a: string }[] = [
  {
    q: "Jsou apartmány vhodné pro děti?",
    a: `Ubytováváme dospělé a mládež od ${MIN_GUEST_AGE} let.`,
  },
  {
    q: "Jsou povolená zvířata?",
    a: "Ne, zvířata nejsou povolená.",
  },
  {
    q: "Kolik osob se vejde do apartmánů?",
    a: `V apartmánech 1 a 2 se vyspí až tři osoby (${AGE_LABEL}). Apartmány 3 a 4 jsou pro dvě osoby (${AGE_LABEL}) a nemají přistýlku.`,
  },
  {
    q: "Jak daleko je pláž?",
    a: "Na nejbližší pláž u Velkého Boleveckého rybníka je to asi 600 metrů, tedy zhruba deset minut pěšky.",
  },
  {
    q: "Kdy můžeme přijet a do kolika musíme odjet?",
    a: `Přijet můžete mezi 15:00 a 21:00. Čas nám prosím dejte vědět předem a vezměte si doklad totožnosti. V den odjezdu je apartmán váš ${CHECK_OUT}.`,
  },
  {
    q: "Je na místě parkování?",
    a: "Ano, zaparkujete zdarma v uzavřeném areálu u domu.",
  },
  {
    q: "Smí se kouřit?",
    a: "Všechny čtyři apartmány jsou nekuřácké.",
  },
];

/* ---------------------------------------------------------------------------
 *  Hero copy (CS / EN / DE — web běží v CS; EN/DE připravené ve stejném tvaru)
 * ------------------------------------------------------------------------- */
export const heroCopy = {
  cs: {
    brand: "Klid pro dva u Boleveckého rybníka",
    kicker: `UBYTOVÁNÍ ${AGE_LABEL} · PLZEŇ-BOLEVEC`,
    title: "Klid pro dva u Boleveckého rybníka",
    subtitle:
      `Čtyři apartmány pro dospělé a mládež od ${MIN_GUEST_AGE} let (bez domácích mazlíčků). Na pláž dojdete za deset minut.`,
    ctaPrimary: "Poptat termín",
    ctaSecondary: "Vybrat apartmán",
  },
  en: {
    brand: "A quiet escape for two by Bolevec Pond",
    kicker: `ACCOMMODATION ${AGE_LABEL} · PLZEŇ-BOLEVEC`,
    title: "A quiet escape for two by Bolevec Pond",
    subtitle:
      `Four apartments for guests aged ${MIN_GUEST_AGE} and over, each with a private terrace. No pets.`,
    ctaPrimary: "Check availability",
    ctaSecondary: "Send an enquiry",
    facts: ["9.9 on Booking.com", "Private terrace", "Plzeň-Bolevec"],
  },
  de: {
    brand: "Ruhe zu zweit am Bolevecký-Teich",
    kicker: `UNTERKUNFT ${AGE_LABEL} · PLZEŇ-BOLEVEC`,
    title: "Ruhe zu zweit am Bolevecký-Teich",
    subtitle:
      `Vier Apartments für Gäste ab ${MIN_GUEST_AGE} Jahren, jeweils mit eigener Terrasse. Keine Haustiere.`,
    ctaPrimary: "Termine prüfen",
    ctaSecondary: "Anfrage senden",
    facts: ["9.9 auf Booking.com", "Eigene Terrasse", "Plzeň-Bolevec"],
  },
} as const;

/* ---------------------------------------------------------------------------
 *  Slovnik textu (CS)
 * ------------------------------------------------------------------------- */
const cs = {
  meta: {
    title: `Apartmány I&V | Ubytování ${AGE_LABEL} u Boleveckého rybníka v Plzni`,
    description: `Čtyři apartmány v Plzni na Bolevci pro dospělé a mládež od ${MIN_GUEST_AGE} let, bez domácích mazlíčků. Vlastní terasa, kuchyňka a parkování zdarma.`,
    apartmentsTitle: `Apartmány I&V ${AGE_LABEL} v Plzni na Bolevci | Fotky a ceny`,
    apartmentsDescription: `Fotky a ceny čtyř apartmánů u Velkého Boleveckého rybníka v Plzni. Ubytování pro dvě až tři osoby od ${MIN_GUEST_AGE} let, bez domácích mazlíčků.`,
    surroundingsTitle: `Okolí | Apartmány I&V ${AGE_LABEL}`,
    surroundingsDescription:
      "Plzeň-Bolevec u Boleváku: pláže, restaurace a příroda v docházkové vzdálenosti, centrum do 10 minut.",
    pricingTitle: `Ceník | Apartmány I&V ${AGE_LABEL}`,
    pricingDescription:
      "Aktuální ceny podle termínu najdete na Booking.com. Wi‑Fi a soukromé parkování jsou v ceně.",
    rulesTitle: `Pravidla a FAQ | Apartmány I&V ${AGE_LABEL}`,
    rulesDescription:
      `Ubytování od ${MIN_GUEST_AGE} let bez domácích mazlíčků. Časy příjezdu a odjezdu a další podmínky pobytu.`,
    bookingTitle: `Rezervace | Apartmány I&V ${AGE_LABEL}`,
    bookingDescription:
      "Rezervujte na Booking.com, nebo pošlete poptávku. Dostupnost vám potvrdíme.",
    contactTitle: `Kontakt | Apartmány I&V ${AGE_LABEL}`,
    contactDescription: "Napište termín a počet osob. Ozveme se co nejdříve.",
    privacyTitle: "Ochrana osobních údajů | Apartmány I&V",
    privacyDescription: "Informace o zpracování osobních údajů pro poptávku ubytování Apartmány I&V.",
  },
  nav: {
    apartments: "Apartmány",
    surroundings: "Okolí",
    pricing: "Ceník",
    rules: "Časté otázky",
    booking: "Rezervace",
    contact: "Kontakt",
    call: "Poptat termín",
    openMenu: "Otevřít menu",
    closeMenu: "Zavřít menu",
    language: "Jazyk",
  },
  hero: heroCopy.cs,
  highlights: {
    age: `Dospělí a mládež ${AGE_LABEL}`,
    ratingLabel: "Booking.com",
    ratingValue: BOOKING_SCORE.replace(".", ","),
    ratingMeta: `${BOOKING_REVIEW_COUNT} hodnocení`,
    items: [
      "Vlastní terasa",
      "Parkování zdarma",
      "Vybavená kuchyňka",
      "Wi-Fi zdarma",
    ],
  },
  reviews: {
    title: "Co říkají hosté",
    subtitle: `${BOOKING_SCORE.replace(".", ",")} z 10 podle ${BOOKING_REVIEW_COUNT} hodnocení na Booking.com`,
    source: "Booking.com",
    cta: "Zobrazit všechna hodnocení",
    showMore: "Zobrazit více",
    showLess: "Zobrazit méně",
    prev: "Předchozí recenze",
    next: "Další recenze",
    items: [
      {
        name: "Matěj",
        country: "Česko",
        text: "Byl jsem zde ubytovaný několik dní a vše bylo perfektní. Ubytování bylo čisté, klidné a velmi dobře vybavené. Velké plus je parkování v uzavřeném objektu pod kamerami. Pokoj byl skvěle vybavený – Wi‑Fi, televize, kuchyň, kávovar, mikrovlnka i trouba. V koupelně bylo vše, co je potřeba. Postel byla skvělá, povlečení i ručníky čisté a během pobytu jsem dostal i nové ručníky. Majitelé byli velmi příjemní a ochotní. Hned se ptali, jestli je vše v pořádku a jestli nepotřebuji například přitopit. Velmi příjemná byla také komunikace, jak po telefonu, tak osobně. Velmi jsem ocenil hlavně klid – nebylo slyšet ani ostatní ubytované. Cena mi přijde vzhledem ke kvalitě ubytování naprosto adekvátní. Velmi doporučuji a rád se sem znovu vrátím.",
      },
      {
        name: "Jan",
        country: "Česko",
        text: "Krásné ubytování, plně vybavené, čisté. Velmi vstřícní majitelé.",
      },
      {
        name: "Jakub",
        country: "Česko",
        text: "Velmi pěkný apartmán na kraji Plzně. Ve výbavě je vše, na co si vzpomenete, včetně pákového kávovaru a kávovaru na Dolce Gusto kapsle. Výhodou je také velká TV a gauč s křeslem. Velké parkoviště se závorou. Majitelé velice ochotní a milí.",
      },
      {
        name: "Jakub",
        country: "Česko",
        text: "Apartmán byl naprosto parádní. Všechno čisté, útulné a přesně jako na fotkách, spíš ještě lepší. Vybavení bylo kompletní, nic nám nechybělo. Komunikace s majitelem byla rychlá a příjemná, příjezd i odjezd bez jakéhokoliv problému.",
      },
      {
        name: "František",
        country: "Česko",
        text: "Čistota, vybavení, komunikace s majiteli. Jsem zde podruhé a určitě v Plzni už vyberu jen toto ubytování.",
      },
      {
        name: "Milan",
        country: "Česko",
        text: "Lokalita supr, klidné místo, majitelé jsou úžasní lidé.",
      },
      {
        name: "Vasyl",
        country: "Německo",
        text: "Všechno bylo skvělé! Apartmány, služby, individuální přístup – prostě špička! Čisté, útulné a pohodlné.",
      },
    ],
  },
  apartments: {
    title: "Apartmány",
    subtitle: `Každý apartmán má vlastní terasu, kuchyňku a koupelnu. V jedničce i dvojce se vyspí až tři osoby (${AGE_LABEL}). Trojka a čtyřka jsou pro dvě osoby (${AGE_LABEL}).`,
    showAll: "Další fotografie",
    close: "Zavřít",
    prev: "Předchozí fotografie",
    next: "Další fotografie",
    zoom: "Zvětšit",
    items: [
      {
        name: "Apartmán 1",
        facts: `Přízemí · 41 m² · až 3 osoby (${AGE_LABEL})`,
        text: "Od auta to máte jen pár kroků k vlastnímu vchodu. Kromě široké manželské postele je tu i rozkládací pohovka pro třetího hosta.",
      },
      {
        name: "Apartmán 2",
        facts: `Přízemí · 41 m² · až 3 osoby (${AGE_LABEL})`,
        text: "Z obývacího pokoje vyjdete rovnou na terasu s výhledem na louku. V ložnici je manželská postel, třetímu hostu připravíme přistýlku.",
      },
      {
        name: "Apartmán 3 Deluxe",
        facts: `65 m² · pro 2 osoby (${AGE_LABEL})`,
        text: "Náš největší apartmán má samostatnou ložnici a prostorný obývací pokoj. Od podzimu do jara je z teras vidět na rybník.",
      },
      {
        name: "Apartmán 4",
        facts: `46 m² · pro 2 osoby (${AGE_LABEL})`,
        text: "U okna si můžete sednout ke kávě a za teplého počasí ji vzít ven na terasu. Od podzimu do jara odtud uvidíte až na Bolevák.",
      },
    ],
  },
  surroundings: {
    title: "Kolem Boleváku",
    subtitle: "Od domu dojdete na nejbližší pláž asi za deset minut. Když budete chtít do města, auto můžete nechat u nás.",
    points: [
      "První pláž je asi 600 metrů od domu. K další je to podél vody ještě přibližně stejně daleko.",
      "Kolem rybníka se můžete projít nebo projet na kole. Na jídlo se dá zajít do restaurace U Boleváku.",
      "Do centra Plzně se dostanete autem i městskou dopravou. Na výletě můžete spojit prohlídku pivovaru s procházkou na náměstí Republiky.",
    ],
    addressLabel: "Adresa",
    openMap: "Otevřít v Google Mapách →",
    mapTitle: "Mapa Apartmány I&V, U Velkého rybníka 2339/49, Plzeň-Bolevec",
  },
  pricing: {
    title: "Ceník",
    subtitle:
      "Ceny jsou za celý apartmán na jednu noc a platí po celý rok. U nevratné rezervace ušetříte 10 %.",
    bestPriceNote:
      "Při rezervaci přímo u nás už za parkování ani za místní poplatek nic nedoplácíte.",
    currency: "Kč",
    pricesHeading: "Ceny za noc",
    includesHeading: "Co je v ceně",
    priceLabel: "Standardní cena",
    nonRefundableLabel: "Nevratná rezervace",
    note: "Vyberte si apartmán a zadejte termín v poptávce. Hned uvidíte cenu za celý pobyt.",
    cta: "Spočítat cenu",
    bookingCta: "Termíny na Booking.com",
    placeholderNote: "",
  },
  rules: {
    title: "Domovní řád",
    subtitle: "Dejte nám prosím předem vědět, v kolik přijedete.",
    items: [
      `Ubytování je pro dospělé a mládež od ${MIN_GUEST_AGE} let.`,
      `Příjezd ${CHECK_IN}, odjezd ${CHECK_OUT}. Při příjezdu si připravte doklad totožnosti.`,
      "V apartmánech se nekouří.",
      "Domácí mazlíčky u nás bohužel neubytujeme.",
      `Noční klid je od 22:00 do 7:00.`,
      "Oslavy a rozlučky se svobodou u nás pořádat nelze.",
      "Prosíme o ohleduplné zacházení s vybavením apartmánů. V případě neodstranitelného znečištění či poškození lůžkovin a textilií (například oleji, voskem apod.) hradí host náklady na jejich vyčištění nebo pořízení nových.",
    ],
  },
  booking: {
    title: "Rezervace a kontakt",
    subtitle: "Napište nám, kdy chcete přijet a kolik vás bude. Ověříme, které apartmány jsou volné, a potvrdíme vám cenu.",
    inquiryCta: "Poptat termín",
    bookingCta: "Termíny na Booking.com",
  },
  homeTeaser: {
    apartmentsCta: "Prohlédnout všechny apartmány",
    viewMore: "Prohlédnout fotky",
    bookingTitle: "Připraveni na termín?",
    bookingText:
      "Rezervujte na Booking.com, nebo nám napište termín a počet osob. Ozveme se co nejdříve.",
    bookingCta: "Rezervovat",
    contactCta: "Napsat dotaz",
  },
  faq: {
    title: "Časté otázky",
    subtitle: "Co se hodí vědět před příjezdem",
  },
  contact: {
    eyebrow: "Kontakt",
    title: "Telefon a e-mail",
    subtitle: "Pokud se chcete na něco zeptat, zavolejte nám nebo napište.",
    phonePrimary: "Telefon",
    phonePlaceholder: PHONE_LABEL,
    email: "E-mail",
    emailPlaceholder: EMAIL,
    whatsapp: "WhatsApp",
    whatsappCta: "Napsat na WhatsApp",
    address: "Adresa",
    formTitle: "Nezávazná poptávka",
    formRequiredHint: "Pole s * jsou povinná.",
    name: "Jméno *",
    namePlaceholder: "Jan Novák",
    contactField: "Telefon nebo e-mail *",
    contactPlaceholder: "Telefon nebo e-mail",
    arrival: "Příjezd *",
    departure: "Odjezd *",
    guests: "Počet osob *",
    guestsUnit: (n: number) => (n === 1 ? "1 osoba" : n < 5 ? `${n} osoby` : `${n} osob`),
    apartment: "Apartmán",
    capacityHint: `Pro tři osoby (${AGE_LABEL}) nabízíme apartmány 1 a 2.`,
    apartmentAny: "Bez preference",
    message: "Poznámka",
    messageOptional: "(nepovinná)",
    messagePlaceholder: "Například v kolik plánujete přijet",
    gdprPrefix: "Souhlasím se",
    gdprLink: "zpracováním osobních údajů",
    submit: "Odeslat poptávku",
    sending: "Odesílám...",
    underButton: "Termín je rezervovaný až po našem potvrzení.",
    success: "Děkujeme, poptávka dorazila. Ozveme se co nejdříve.",
    sendErrorPrefix: "Poptávku se nepodařilo odeslat. Zkuste to znovu nebo nás kontaktujte na",
    tooFast: "Odeslání přišlo moc rychle. Zkuste to za chvíli.",
    fixErrors: "Opravte prosím označená pole.",
    errors: {
      arrival: "Vyberte datum příjezdu (nejdříve dnes).",
      departure: "Odjezd musí být po příjezdu.",
      minNights: "Odjezd musí být po příjezdu.",
      name: "Vyplňte jméno.",
      contact: "Vyplňte platný telefon nebo e-mail.",
      gdpr: "Potvrďte prosím souhlas.",
    },
  },
  footer: {
    description: `${SITE_NAME} (${AGE_LABEL}, bez domácích mazlíčků)`,
    operator: "Provozovatel",
    privacy: "Ochrana osobních údajů",
    rights: "Všechna práva vyhrazena.",
    madeBy: "Web vytvořil",
  },
  privacy: {
    eyebrow: "Ochrana údajů",
    title: "Ochrana osobních údajů",
    backHome: "Zpět na úvod",
    controllerIntro: `Správcem osobních údajů je ${OPERATOR_NAME}, Apartmány I&V, ${ADDRESS_FULL}. Kontaktovat nás můžete na`,
    sections: [
      {
        h: "Jaké údaje zpracováváme a proč",
        p: [
          "Z poptávkového formuláře zpracováváme jméno, telefon nebo e-mail, datum příjezdu a odjezdu, počet osob, vybraný apartmán a poznámku. Údaje používáme jen k vyřízení poptávky a domluvě ubytování.",
          "Právním základem je jednání o smlouvě podle čl. 6 odst. 1 písm. b) GDPR. Při ubytování vedeme údaje v knize ubytovaných podle zákona.",
        ],
      },
      {
        h: "Doba uchování",
        p: [
          "Poptávky bez navazujícího pobytu mažeme nejpozději do 6 měsíců. Údaje o ubytovaných hostech uchováváme po dobu vyžadovanou zákonem.",
        ],
      },
      {
        h: "Kdo další má k údajům přístup",
        p: [
          process.env.NEXT_PUBLIC_WEB3FORMS_KEY?.trim()
            ? "Odeslání formuláře zajišťuje služba Web3Forms."
            : process.env.NEXT_PUBLIC_FORM_ENDPOINT?.trim()
              ? "Poptávky přijímáme prostřednictvím externí formulářové služby."
              : "Poptávku odešlete ze své e-mailové aplikace.",
          "Na stránce je vložená mapa Google Maps. Údaje nepoužíváme k marketingu.",
        ],
      },
      {
        h: "Cookies a vaše práva",
        p: [
          "Web nepoužívá reklamní ani sledovací cookies. Máte právo na přístup ke svým údajům, jejich opravu či výmaz. Stížnost lze podat u ÚOOÚ (uoou.gov.cz).",
        ],
      },
    ],
  },
  notFound: {
    title: "Stránka nenalezena",
    text: "Odkaz nevede na existující stránku.",
    back: "Zpět na úvod",
  },
};

export type Dictionary = typeof cs;


export const dictionaries: Record<Locale, Dictionary> = { cs };

export function getDict(locale: Locale): Dictionary {
  return dictionaries[locale];
}

/* ---------------------------------------------------------------------------
 *  JSON-LD (LodgingBusiness + WebSite + FAQPage)
 * ------------------------------------------------------------------------- */
export function buildSiteJsonLd(locale: Locale) {
  const t = getDict(locale);
  const homeUrl = `${SITE_URL}${routes.home}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: homeUrl,
        name: SITE_NAME,
        description: t.meta.description,
        inLanguage: "cs-CZ",
        publisher: { "@id": `${SITE_URL}/#lodging` },
      },
      {
        "@type": "LodgingBusiness",
        "@id": `${SITE_URL}/#lodging`,
        name: SITE_NAME,
        description: t.meta.description,
        url: homeUrl,
        ...(HAS_PHONE ? { telephone: PHONE_LABEL } : {}),
        ...(HAS_EMAIL ? { email: EMAIL } : {}),
        image: [
          `${SITE_URL}/photos/hero/hero-01.jpg`,
          `${SITE_URL}/photos/apt1/apt1-01.jpg`,
          `${SITE_URL}/photos/apt3/apt3-01.jpg`,
        ],
        currenciesAccepted: "CZK",
        petsAllowed: PETS_ALLOWED,
        numberOfRooms: APARTMENT_COUNT,
        address: {
          "@type": "PostalAddress",
          streetAddress: ADDRESS_STREET,
          postalCode: ADDRESS_ZIP,
          addressLocality: ADDRESS_CITY,
          addressCountry: "CZ",
        },
        hasMap: GOOGLE_MAPS_LINK,
        containsPlace: apartmentsMeta.map((apt, i) => ({
          "@type": "Apartment",
          "@id": `${SITE_URL}${routes.apartments}#${apt.sectionId}`,
          name: t.apartments.items[i].name,
          floorSize: { "@type": "QuantitativeValue", value: apt.areaM2, unitCode: "MTK" },
          occupancy: { "@type": "QuantitativeValue", maxValue: apt.capacity },
        })),
        checkinTime: "15:00:00",
        checkoutTime: "11:00:00",
        availableLanguage: ["cs"],
        sameAs: [BOOKING_URL],
      },
    ],
  };
}

export function buildFaqJsonLd(locale: Locale) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqItems.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };
}
