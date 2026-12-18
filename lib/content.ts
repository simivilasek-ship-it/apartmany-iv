import { imageSize } from "@/lib/image-sizes";
import { SITE_NAME, SITE_URL, routes, sectionHref, type Locale } from "@/lib/site";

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
export const ADULTS_ONLY = true;
export const STAY_FEE_CZK = 35;
export const CHECK_IN = "15:00-21:00";
export const CHECK_OUT = "do 11:00";
export const QUIET_HOURS = "22:00-07:00";
export const MIN_GUEST_AGE = 18;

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
  "box-border inline-flex min-h-12 items-center justify-center whitespace-nowrap rounded-lg border-2 border-transparent bg-accent px-8 py-3.5 text-[15px] leading-none font-semibold tracking-[0.2px] text-white no-underline transition duration-200 hover:bg-accent-lt max-md:w-full";

export const ctaAccentOutline =
  "box-border inline-flex min-h-12 items-center justify-center whitespace-nowrap rounded-lg border-2 border-accent bg-transparent px-8 py-3.5 text-[15px] leading-none font-semibold tracking-[0.2px] text-accent no-underline transition duration-200 hover:bg-accent hover:text-white max-md:w-full";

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
export const GALLERY_CAP = 12;

const APT_PHOTO_COUNTS: Record<1 | 2 | 3 | 4, number> = {
  1: 23,
  2: 29,
  3: 33,
  4: 30,
};

/** Vyřazené fotky (garáž, schodiště, duplicity, poškozené snímky). */
const APT_PHOTO_EXCLUDES: Partial<Record<1 | 2 | 3 | 4, readonly number[]>> = {
  1: [3, 5, 6, 9, 12, 14, 15],
  2: [8, 13, 24, 28],
  3: [2, 7, 8, 12, 13, 29, 31],
  4: [23, 28],
};

function pad2(n: number): string {
  return String(n).padStart(2, "0");
}

function aptAlt(apt: 1 | 2 | 3 | 4): string {
  return `Apartmán ${apt} - Apartmány I&V, Plzeň-Bolevec`;
}

export function getApartmentPhotos(
  apt: 1 | 2 | 3 | 4,
  _locale: Locale = "cs",
  limit = Number.POSITIVE_INFINITY,
): GalleryImage[] {
  const total = APT_PHOTO_COUNTS[apt];
  const excluded = new Set(APT_PHOTO_EXCLUDES[apt] ?? []);
  const images: GalleryImage[] = [];
  for (let i = 1; i <= total && images.length < limit; i++) {
    if (excluded.has(i)) continue;
    const src = `/photos/apt${apt}/apt${apt}-${pad2(i)}.jpg`;
    const [width, height] = imageSize(src);
    images.push({ src, alt: aptAlt(apt), width, height });
  }
  return images;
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
    alt: "Apartmány I&V – Adults Only, Plzeň-Bolevec",
    width,
    height,
  };
}

export function getSurroundingsPhotos(_locale: Locale = "cs"): GalleryImage[] {
  const files = [
    { file: "okoli-01.jpg", alt: "Budova Apartmánů I&V, U Velkého rybníka, Plzeň-Bolevec" },
    { file: "okoli-02.jpg", alt: "Velký Bolevecký rybník u Apartmánů I&V" },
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
  capacity: string;
  couplesOnly: boolean;
};

export const apartmentsMeta: ApartmentDef[] = [
  { id: 1, sectionId: "apartman-1", areaM2: 41, capacity: "2+1", couplesOnly: false },
  { id: 2, sectionId: "apartman-2", areaM2: 41, capacity: "2+1", couplesOnly: false },
  { id: 3, sectionId: "apartman-3", areaM2: 65, capacity: "2", couplesOnly: true },
  { id: 4, sectionId: "apartman-4", areaM2: 46, capacity: "2", couplesOnly: true },
];

/** Co je v ceně. */
export const pricingIncludes: string[] = [
  "Wi-Fi zdarma v celém objektu",
  "Parkování v uzavřeném areálu",
  "Kuchyňka (lednice, mikrovlnka, kávovar, rychlovarná konvice)",
  "Terasa u každého apartmánu",
  "Poplatek z pobytu 35 Kč / osoba / noc",
];

export type PriceRow = {
  name: string;
  price: string;
  nonRefundable: string;
};

/** Ceny za celý apartmán / noc, celý rok. */
export const priceRows: PriceRow[] = [
  { name: "Apartmán 1 a 2", price: "2 205 Kč", nonRefundable: "1 985 Kč" },
  { name: "Apartmán 3 Deluxe", price: "2 690 Kč", nonRefundable: "2 421 Kč" },
  { name: "Apartmán 4", price: "2 299 Kč", nonRefundable: "2 069 Kč" },
];

/* ---------------------------------------------------------------------------
 *  FAQ (pouze overena fakta)
 * ------------------------------------------------------------------------- */
export const faqItems: { q: string; a: string }[] = [
  {
    q: "Jsou apartmány vhodné pro děti?",
    a: "Ne. Apartmány I&V jsou Adults Only, děti ubytovávat nelze.",
  },
  {
    q: "Jsou povolená zvířata?",
    a: "Ne, zvířata nejsou povolená.",
  },
  {
    q: "Kolik osob se vejde do apartmánů?",
    a: "Apartmány 1 a 2: 2+1 (nesnímatelné boxspring + rozkládací pohovka). Apartmány 3 a 4: pouze páry (2 osoby), manželská postel bez přistýlky.",
  },
  {
    q: "Jak daleko je pláž?",
    a: "Nejbližší pláž je asi 600 m (asi 10 minut pěšky). Další pláž je o dalších asi 600 m dál. Objekt leží u Velkého Boleveckého rybníka (Bolevák).",
  },
  {
    q: "Jaké jsou časy check-in a check-out?",
    a: `Check-in ${CHECK_IN}, check-out ${CHECK_OUT}. Příjezd prosím nahlaste předem. Při check-inu je potřeba průkaz totožnosti.`,
  },
  {
    q: "Je na místě parkování?",
    a: "Ano. Bezplatné soukromé parkování v uzavřeném areálu.",
  },
  {
    q: "Smí se kouřit?",
    a: "Ne. Apartmány jsou nekuřácké. Noční klid je 22:00-07:00. Párty a podobné akce nejsou povoleny.",
  },
];

/* ---------------------------------------------------------------------------
 *  Hero copy (CS / EN / DE — web běží v CS; EN/DE připravené ve stejném tvaru)
 * ------------------------------------------------------------------------- */
export const heroCopy = {
  cs: {
    brand: "Klid pro dva u Boleveckého rybníka",
    adultsOnly: "ADULTS ONLY · PLZEŇ-BOLEVEC",
    title: "Klid pro dva u Boleveckého rybníka",
    subtitle:
      "Moderní apartmány jen pro dospělé. Bez ruchu, s vlastní terasou a pár minut od vody.",
    ctaPrimary: "Zkontrolovat termíny",
    ctaSecondary: "Napsat dotaz",
    facts: ["9.9 na Booking.com", "Vlastní terasa", "Plzeň-Bolevec"],
  },
  en: {
    brand: "A quiet escape for two by Bolevec Pond",
    adultsOnly: "ADULTS ONLY · PLZEŇ-BOLEVEC",
    title: "A quiet escape for two by Bolevec Pond",
    subtitle:
      "Modern apartments for adults only. Peaceful, with a private terrace and just minutes from the water.",
    ctaPrimary: "Check availability",
    ctaSecondary: "Send an enquiry",
    facts: ["9.9 on Booking.com", "Private terrace", "Plzeň-Bolevec"],
  },
  de: {
    brand: "Ruhe zu zweit am Bolevecký-Teich",
    adultsOnly: "ADULTS ONLY · PLZEŇ-BOLEVEC",
    title: "Ruhe zu zweit am Bolevecký-Teich",
    subtitle:
      "Moderne Apartments nur für Erwachsene. Ruhig, mit eigener Terrasse und nur wenige Minuten vom Wasser entfernt.",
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
    title: "Apartmány I&V – Adults Only | Plzeň-Bolevec",
    description:
      "Moderní Adults Only apartmány u Velkého Boleveckého rybníka v Plzni. Hodnocení 9.9 na Booking.com. Klid, soukromí, vlastní terasa a parkování.",
    apartmentsTitle: "Apartmány | Apartmány I&V – Adults Only",
    apartmentsDescription:
      "Čtyři moderní apartmány s kuchyňkou, koupelnou a vlastní terasou. Adults Only.",
    surroundingsTitle: "Okolí | Apartmány I&V – Adults Only",
    surroundingsDescription:
      "Plzeň-Bolevec u Boleváku: pláže, restaurace a příroda v docházkové vzdálenosti, centrum do 10 minut.",
    pricingTitle: "Ceník | Apartmány I&V – Adults Only",
    pricingDescription:
      "Aktuální ceny podle termínu najdete na Booking.com. Wi‑Fi a soukromé parkování jsou v ceně.",
    rulesTitle: "Pravidla a FAQ | Apartmány I&V – Adults Only",
    rulesDescription:
      "Check-in, Adults Only, nekuřácké apartmány a další podmínky pobytu Apartmány I&V.",
    bookingTitle: "Rezervace | Apartmány I&V – Adults Only",
    bookingDescription:
      "Rezervujte na Booking.com, nebo pošlete poptávku. Online widget Trevlix od ledna 2027.",
    contactTitle: "Kontakt | Apartmány I&V – Adults Only",
    contactDescription: "Napište termín a počet osob. Ozveme se co nejdříve.",
    privacyTitle: "Ochrana osobních údajů | Apartmány I&V",
    privacyDescription: "Informace o zpracování osobních údajů pro poptávku ubytování Apartmány I&V.",
  },
  nav: {
    apartments: "Apartmány",
    surroundings: "Okolí",
    pricing: "Ceník",
    rules: "FAQ",
    booking: "Rezervace",
    contact: "Kontakt",
    call: "Rezervovat",
    openMenu: "Otevřít menu",
    closeMenu: "Zavřít menu",
    language: "Jazyk",
  },
  hero: heroCopy.cs,
  highlights: {
    ratingLabel: "Booking.com",
    ratingValue: "9.9",
    ratingMeta: "249 hodnocení · Exceptional",
    items: [
      "Bezplatné Wi‑Fi",
      "Soukromé parkování",
      "Adults Only 18+",
      "Nekuřácké apartmány",
    ],
  },
  reviews: {
    title: "Co říkají hosté",
    subtitle: "Výběr z hodnocení na Booking.com.",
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
    subtitle:
      "Čtyři vkusně zařízené apartmány s vlastní kuchyňkou, koupelnou a terasou pro váš dokonalý odpočinek. Prohlédněte si fotogalerii každého z nich.",
    showAll: "Zobrazit další fotky",
    close: "Zavřít",
    prev: "Předchozí fotografie",
    next: "Další fotografie",
    zoom: "Zvětšit",
    items: [
      {
        name: "Apartmán 1",
        facts: "41 m² · 2+1 · přízemí",
        text: "Útulný apartmán v přízemí s vlastním vchodem a soukromou terasou. Díky umístění přímo u parkoviště pohodlně vyložíte zavazadla až ke dveřím. Uvnitř je extra velká manželská postel, rozkládací pohovka, kuchyňka a vlastní koupelna.",
      },
      {
        name: "Apartmán 2",
        facts: "41 m² · 2+1 · přízemí",
        text: "Světlý apartmán s vlastní terasou a výhledem do zeleně na přilehlou louku. K dispozici je manželská postel, vybavená kuchyňka a vlastní koupelna.",
      },
      {
        name: "Apartmán 3 Deluxe",
        facts: "65 m² · pouze pro páry",
        text: "Prostorný apartmán určený výhradně pro páry. Nabízí manželskou postel, kuchyňku, koupelnu a terasy, ze kterých je od podzimu do jara výhled na rybník.",
      },
      {
        name: "Apartmán 4",
        facts: "46 m² · pouze pro páry",
        text: "Útulný apartmán pro pobyt ve dvou. Manželská postel, vybavená kuchyňka, vlastní koupelna a terasy s výhledem na rybník od podzimu do jara.",
      },
    ],
  },
  surroundings: {
    title: "Okolí",
    subtitle:
      "Jeden z nejklidnějších koutů Plzně, přímo u Velkého Boleveckého rybníka (Bolevák). Příroda i město na dosah.",
    points: [
      "Nejbližší pláž asi 600 m (asi 10 minut pěšky); další pláž asi o 600 m dál.",
      "Turistika, cyklistika a procházky kolem rybníka hned za prahem.",
      "Restaurace U Boleváku a další občerstvení v okolí; centrum Plzně do cca 10 minut autem nebo MHD.",
      "Pilsner Urquell, katedrála sv. Bartoloměje a Doosan Arena jsou rychle dosažitelné.",
    ],
    addressLabel: "Adresa",
    openMap: "Otevřít v Google Mapách →",
    mapTitle: "Mapa Apartmány I&V, U Velkého rybníka 2339/49, Plzeň-Bolevec",
  },
  pricing: {
    title: "Ceník",
    subtitle:
      "Ceny platí celý rok za celý apartmán a noc. Při nevratné rezervaci sleva 10 %.",
    bestPriceNote:
      "Při přímé rezervaci přes naše webové stránky nebo telefonicky získáte vždy nejvýhodnější cenu bez provizí rezervačních portálů.",
    currency: "Kč",
    pricesHeading: "Ceny za noc",
    includesHeading: "Co je v ceně",
    priceLabel: "Standardní cena",
    nonRefundableLabel: "Nevratná rezervace",
    note: "Volné termíny vám ověříme po telefonu, rezervovat můžete i přes Booking.com.",
    cta: "Napsat dotaz",
    bookingCta: "Zobrazit termíny na Booking.com",
    placeholderNote: "",
  },
  rules: {
    title: "Domovní řád",
    subtitle: "Podmínky pobytu podle oficiálního listingu Apartmány I&V.",
    items: [
      `Adults Only: děti nejsou povoleny (minimální věk hosta ${MIN_GUEST_AGE} let).`,
      "Zvířata nejsou povolená.",
      "Nekuřácké apartmány, kouření není dovoleno.",
      `Check-in ${CHECK_IN}, check-out ${CHECK_OUT}. Příjezd nahlaste předem; při check-inu průkaz totožnosti.`,
      `Noční klid ${QUIET_HOURS}.`,
      "Párty, rozlučky a podobné akce nejsou povoleny.",
    ],
  },
  booking: {
    title: "Rezervace",
    subtitle:
      "Nejjednodušší je rezervace na Booking.com. Od ledna 2027 přidáme i online widget Trevlix. Mezitím rádi vyřídíme poptávku.",
    trevlixNote: "Trevlix widget (od ledna 2027)",
    trevlixPlaceholder: "Místo pro Trevlix widget",
    inquiryCta: "Napsat dotaz",
    inquiryHint: "Formulář najdete na stránce Kontakt.",
    bookingCta: "Rezervovat na Booking.com",
  },
  homeTeaser: {
    apartmentsCta: "Prohlédnout všechny apartmány",
    viewMore: "Prohlédnout více",
    bookingTitle: "Připraveni na termín?",
    bookingText:
      "Rezervujte na Booking.com, nebo nám napište termín a počet osob. Ozveme se co nejdříve.",
    bookingCta: "Rezervovat",
    contactCta: "Napsat dotaz",
  },
  faq: {
    title: "Časté otázky",
    subtitle: "Adults Only, check-in, parkování a okolí Boleváku.",
  },
  contact: {
    eyebrow: "Kontakt",
    title: "Napsat dotaz",
    subtitle: "Pošlete termín a počet osob. Ozveme se co nejdříve.",
    phonePrimary: "Telefon",
    bestPriceNote:
      "Při přímé rezervaci přes naše webové stránky nebo telefonicky získáte vždy nejvýhodnější cenu bez provizí rezervačních portálů.",
    phonePlaceholder: PHONE_LABEL,
    email: "E-mail",
    emailPlaceholder: EMAIL,
    whatsapp: "WhatsApp",
    whatsappCta: "Napsat na WhatsApp",
    address: "Adresa",
    formTitle: "Poptávka",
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
    apartmentAny: "Bez preference",
    message: "Poznámka",
    messageOptional: "(nepovinná)",
    messagePlaceholder: "Apartmán, čas příjezdu, přání...",
    gdprPrefix: "Souhlasím se",
    gdprLink: "zpracováním osobních údajů",
    submit: "Odeslat poptávku",
    sending: "Odesílám...",
    underButton: "Ozveme se co nejdříve.",
    success: "Děkujeme, poptávka dorazila. Ozveme se co nejdříve.",
    notConfiguredPrefix: "Formulář zatím není napojený. Doplňte kontakt nebo napište na",
    notConfiguredMiddle: "nebo",
    sendErrorPrefix: "Odeslání se nepovedlo. Zkuste to znovu, nebo napište na",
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
    description: "Apartmány I&V – Adults Only. U Velkého rybníka 2339/49, 301 00 Plzeň-Bolevec.",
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
          "Z poptávkového formuláře zpracováváme jméno, telefon nebo e-mail, datum příjezdu a odjezdu, počet osob a poznámku. Údaje používáme jen k vyřízení poptávky a domluvě ubytování.",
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
          "Odeslání formuláře zajišťuje služba Web3Forms nebo Formspree. Na stránce je vložená mapa Google Maps. Údaje nepoužíváme k marketingu.",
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
        name: `${SITE_NAME} – Adults Only`,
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
        aggregateRating: {
          "@type": "AggregateRating",
          ratingValue: BOOKING_SCORE,
          reviewCount: BOOKING_REVIEW_COUNT,
          bestRating: "10",
          worstRating: "1",
        },
        checkinTime: "15:00",
        checkoutTime: "11:00",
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
