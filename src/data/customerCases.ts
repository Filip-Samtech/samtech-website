export interface CaseImage {
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
}

export interface CaseSection {
  id: string;
  layout: 'wide' | 'pair' | 'split';
  eyebrow: string;
  heading: string;
  paragraphs: string[];
  images: CaseImage[];
}

export interface CustomerCase {
  slug: string;
  name: string;
  category: string;
  location: string;
  imageAlt: string;
  logo: string;
  logoWidth: number;
  logoHeight: number;
  darkLogoBackground?: boolean;
  eyebrow: string;
  heading: string;
  introduction: string;
  paragraphs: string[];
  delivery: string[];
  website: string;
  imagePositionMobile?: string;
  sections?: CaseSection[];
}

// Ordningen här är också ordningen på sidan. Varje case har ett eget ankare
// som kan användas för kundval när fler projekt tillkommer.
export const customerCases: CustomerCase[] = [
  {
    "slug": "ahlsell",
    "name": "Ahlsell",
    "category": "Huvudkontor",
    "location": "Liljeholmen, Stockholm",
    "imageAlt": "Styrelserum, mindre mötesrum och utbildningssal på Ahlsells huvudkontor i Liljeholmen.",
    "imagePositionMobile": "35% center",
    "logo": "/kundcase/ahlsell-logo.svg",
    "logoWidth": 300,
    "logoHeight": 80,
    "eyebrow": "Ett uppdrag i två etapper",
    "heading": "Från kontorsflytt till färdiga mötesrum",
    "introduction": "När Ahlsell skulle renovera sitt huvudkontor följde vi med tekniken till det tillfälliga kontoret – och tillbaka igen. Ett uppdrag som började 2024 och som två år senare omfattade färdigställandet av omkring 30 mötesytor.",
    "paragraphs": [
      "Ahlsell förser yrkesproffs inom bland annat installation, bygg och industri med produkter och tjänster. På huvudkontoret i Liljeholmen i Stockholm finns både mindre mötesrum, utbildningsytor och ett stort styrelserum. Här behöver tekniken passa flera olika sätt att arbeta och mötas.",
      "År 2024 fick vi på SamTech i uppdrag att ta ned, flytta och återmontera Ahlsells utrustning på ett tillfälligt kontor i Liljeholmen. Medan de ordinarie lokalerna renoverades fick den befintliga tekniken fortsätta användas på den tillfälliga adressen.",
      "Två år senare var vi tillbaka för återflytten. Den här gången ingick också att färdigställa mötesytorna och kontorets signage-lösningar. Utrustningen flyttades tillbaka och systemen anpassades till de renoverade rummen, med allt från bokningspaneler till kameror, mikrofoner och styrsystem på plats."
    ],
    "delivery": [
      "Demontering & återmontering",
      "Kontorsflytt i två etapper",
      "Teams-system från HP Poly",
      "PTZ-kameror & takmikrofoner",
      "Styrsystem & bokningspaneler",
      "Digital signage",
      "Styrelserum & utbildningsrum"
    ],
    "website": "https://www.ahlsell.se/",
    "sections": [
      {
        "id": "ahlsell-utbildningsrum",
        "layout": "wide",
        "eyebrow": "Utbildning & större möten",
        "heading": "När fler ska kunna vara med i rummet",
        "paragraphs": [
          "I utbildningsrummen har vi installerat PTZ-kameror, takmikrofoner och styrsystem. Det ger stöd för utbildningar och möten där deltagarna finns både på plats och på distans.",
          "Kamerorna kan riktas och zoomas efter mötets upplägg. Mikrofonerna sitter i taket och styrsystemen samlar hanteringen av rummets teknik. Ljud, bild och styrning har anpassats till de större ytorna och hur de ska användas."
        ],
        "images": [
          {
            "src": "/kundcase/ahlsell-utbildningsrum",
            "alt": "Utbildningsrum på Ahlsells huvudkontor med bildskärmar, PTZ-kamera och takmikrofoner.",
            "caption": "Utbildningsytan med bildskärmar och teknik anpassad för större grupper.",
            "width": 1536,
            "height": 1024
          },
          {
            "src": "/kundcase/ahlsell-ptz-kamera",
            "alt": "Takmonterad PTZ-kamera i Ahlsells utbildningsrum.",
            "caption": "PTZ-kameran kan riktas och zoomas efter mötets upplägg.",
            "width": 1536,
            "height": 1024
          }
        ]
      },
      {
        "id": "ahlsell-motesrum",
        "layout": "pair",
        "eyebrow": "Olika rum, olika förutsättningar",
        "heading": "Från mindre möten till styrelserummet",
        "paragraphs": [
          "Omkring 30 mötesytor innebär många olika rum att ta hänsyn till. Vi har anpassat systemen efter rummens storlek och utförande, från de mindre mötesrummen till huvudkontorets styrelserum.",
          "I styrelserummet har tekniken fått sin plats runt det stora mötesbordet. Bildskärm, kamera och mötespanel är integrerade i en miljö där både inredning och funktion får ta plats. Samma omsorg om placering och användning finns i de mindre rummen, där utrustningen ska rymmas på en betydligt mindre yta."
        ],
        "images": [
          {
            "src": "/kundcase/ahlsell-styrelserum",
            "alt": "Styrelserummet på Ahlsells huvudkontor med stor bildskärm, kamera och mötespanel vid det långa mötesbordet.",
            "caption": "Styrelserummet med bildskärm, kamera och mötespanel samlade runt det stora mötesbordet.",
            "width": 1536,
            "height": 1024
          },
          {
            "src": "/kundcase/ahlsell-mindre-motesrum",
            "alt": "Mindre mötesrum med bildskärm, kamerabar och anslutning vid bordet.",
            "caption": "Ett av de mindre rummen, med bildskärm och kamera placerade framför mötesbordet.",
            "width": 1536,
            "height": 1024
          }
        ]
      },
      {
        "id": "ahlsell-teams-och-bokning",
        "layout": "split",
        "eyebrow": "Möten, bokning & information",
        "heading": "HP Poly för Teams och en panel vid varje mötesyta",
        "paragraphs": [
          "Ahlsell har valt Teams-system från HP Poly. Det är den gemensamma plattformen för mötena, medan installationerna har anpassats till de olika rummen.",
          "Varje mötesyta har också en bokningspanel, så att rummets bokningsläge syns redan utanför dörren. Utöver mötesrummen har vi färdigställt kontorets signage-lösningar för digital information. Tillsammans med återflytten och installationerna i mötesrummen blev det vår del i att göra det renoverade huvudkontoret klart för vardagen igen."
        ],
        "images": [
          {
            "src": "/kundcase/ahlsell-motespanel",
            "alt": "Mötespanel på ett konferensbord i ett av Ahlsells mötesrum.",
            "caption": "Mötespanelen på bordet gör rummets funktioner tillgängliga för deltagarna.",
            "width": 1536,
            "height": 1024
          }
        ]
      }
    ]
  },
  {
    slug: 'steningevik',
    name: 'Steningevik',
    category: 'Hotell & konferens',
    location: 'Steninge, Sigtuna',
    imageAlt: 'Ljusa konferensrum på Steningevik med projektorer, presentationsytor och utsikt mot trädgården.',
    logo: '/kundcase/steningevik-logo.webp',
    logoWidth: 480,
    logoHeight: 293,
    darkLogoBackground: true,
    eyebrow: 'Ett långvarigt samarbete',
    heading: 'Mötesteknik som gästerna kan använda direkt',
    introduction: 'På Steningevik möts nya grupper varje dag. Tekniken behöver vara enkel att använda, också för den som kliver in i konferensrummet för första gången.',
    paragraphs: [
      'Vid Mälarens strand i Steninge ligger Steningevik, en konferensanläggning med hotell, restaurang och mötesrum i flera storlekar. Här finns lugnet vid vattnet, med både Arlanda och Stockholm inom räckhåll.',
      'Steningevik har varit kund hos oss på SamTech i många år. Vi har installerat styrsystem, projektorer, bildskärmar och professionellt ljud, med utgångspunkt i hur rummen används av gäster och personal.',
      'Alla ytor har trådlös bilddelning och är anpassade för att gästerna tar med sin egen dator, så kallat Bring Your Own Device. Den som ska hålla i mötet kan ansluta sin dator och visa sin presentation. Styrsystemen samlar hanteringen av rummets teknik, så att gästerna enkelt kan komma igång med sitt möte.',
    ],
    delivery: ['Styrsystem', 'Projektorer & bildskärmar', 'Trådlös bilddelning', 'Professionellt ljud', 'Bring Your Own Device'],
    website: 'https://steningevik.se/',
  },
  {
    slug: 'harry-b-james',
    name: 'Harry B James',
    category: 'Bar & restaurang',
    location: 'Kungsträdgården, Stockholm',
    imageAlt: 'Baren och sittplatserna på Harry B James i Kungsträdgården, med bildskärmar ovanför bardisken.',
    logo: '/kundcase/harry-b-james-logo.webp',
    logoWidth: 480,
    logoHeight: 322,
    eyebrow: 'Bild och ljud för matchkvällen',
    heading: 'Rätt match på rätt skärm',
    introduction: 'När flera matcher pågår samtidigt behöver personalen snabbt kunna välja vad som visas, var det visas och vilket ljud som hörs i lokalen.',
    paragraphs: [
      'Mitt i Kungsträdgården ligger Harry B James. Här samlas gäster för mat, en öl efter jobbet, matchkvällar och karaoke. Restaurangen och baren har ett centralt läge i Stockholm, med parken alldeles utanför.',
      'Vi på SamTech har installerat ljud, styrsystem och en AV över IP-lösning, där bild och ljud distribueras via nätverket. Personalen kan välja vilken källa som ska visas på respektive skärm och växla mellan sändningarna när det behövs.',
      'Ljudet är indelat i zoner som kan styras var för sig. Skärmar, källor och ljudzoner är samlade i samma styrsystem. Det gör handgreppen färre när en match börjar, en sändning behöver bytas eller ljudet ska justeras i en del av lokalen.',
    ],
    delivery: ['AV över IP', 'Styrsystem', 'Skärm- & källval', 'Ljudsystem', 'Separata ljudzoner'],
    website: 'https://harrybjames.se/',
  },
];
