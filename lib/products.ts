export type Product = {
  id: string;
  name: string;
  description: string;
  price: string;
  category: "brod" | "bakst" | "kake" | "wienerbrod" | "dessert" | "sandwich" | "drikke";
  badge?: "Populær" | "Nybakt" | "Signatur" | "Ny";
  image: string;
};

const u = (id: string) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=900&q=80`;

export const products: Product[] = [
  // Brød
  {
    id: "surdeigsbrod",
    name: "Surdeig­brød",
    description:
      "Vår signatur — naturlig surdeig hevet i 24 timer, sprø skorpe og åpen krumme.",
    price: "85 kr",
    category: "brod",
    badge: "Signatur",
    image: u("photo-1509440159596-0249088772ff"),
  },
  {
    id: "olivenfocaccia",
    name: "Oliven­focaccia",
    description:
      "Luftig focaccia med Kalamata-oliven, rosmarin og extra virgin olivenolje.",
    price: "75 kr",
    category: "brod",
    badge: "Populær",
    image: u("photo-1586444248902-2f64eddc13df"),
  },
  {
    id: "baguette",
    name: "Stein­ovns­baguette",
    description: "Tradisjonell fransk baguette med tynn sprø skorpe.",
    price: "45 kr",
    category: "brod",
    image: u("photo-1568471173242-461f0a730452"),
  },
  {
    id: "fullkorn",
    name: "Fullkorn med frø",
    description: "Saftig fullkornsbrød med solsikke, lin- og sesamfrø.",
    price: "90 kr",
    category: "brod",
    image: u("photo-1549931319-a545dcf3bc73"),
  },

  // Bakst (mediterranean)
  {
    id: "borek",
    name: "Børek med fetaost",
    description:
      "Sprø filodeig med fetaost, spinat og friske urter — bakt hver morgen.",
    price: "65 kr",
    category: "bakst",
    badge: "Populær",
    image: u("photo-1585238342024-78d387f4a707"),
  },
  {
    id: "baklava",
    name: "Baklava",
    description:
      "Lag på lag av filodeig, pistasj og honning fra det greske høylandet.",
    price: "55 kr",
    category: "bakst",
    badge: "Signatur",
    image: u("photo-1601979031925-424e53b6caaa"),
  },
  {
    id: "sesam-tahini",
    name: "Sesam & tahini-rull",
    description:
      "Smørbakt rull fylt med tahini, ristet sesam og en hint av kardemomme.",
    price: "48 kr",
    category: "bakst",
    badge: "Ny",
    image: u("photo-1558961363-fa8fdf82db35"),
  },
  {
    id: "tsoureki",
    name: "Tsoureki",
    description:
      "Flettet gresk søtbrød med mandler — myk innside og gyllen skorpe.",
    price: "120 kr",
    category: "bakst",
    image: u("photo-1568827999250-3f6afff96e66"),
  },

  // Kaker
  {
    id: "olivenoljekake",
    name: "Olivenolje­kake",
    description:
      "Saftig kake med sitron, mandler og ekstra virgin olivenolje fra Kreta.",
    price: "65 kr",
    category: "kake",
    badge: "Populær",
    image: u("photo-1565958011703-44f9829ba187"),
  },
  {
    id: "pistasjkake",
    name: "Pistasj & rose",
    description: "Lett kremost-frosting, knuste pistasjnøtter og rosenvann.",
    price: "75 kr",
    category: "kake",
    image: u("photo-1571115177098-24ec42ed204d"),
  },
  {
    id: "sjokoladekake",
    name: "Mørk sjokolade­kake",
    description: "Saftig 70% kakao med flak av havsalt og olivenolje.",
    price: "70 kr",
    category: "kake",
    image: u("photo-1578985545062-69928b1d9587"),
  },

  // Wienerbrød
  {
    id: "sjokoladering",
    name: "Sjokolade­ring",
    description: "Smørdeig fylt med mørk sjokolade og hasselnøtter.",
    price: "52 kr",
    category: "wienerbrod",
    badge: "Populær",
    image: u("photo-1509365465985-25d11c17e812"),
  },
  {
    id: "kanelsnurr",
    name: "Kardemomme­snurr",
    description: "Klassisk skandinavisk snurr med ekstra kardemomme.",
    price: "42 kr",
    category: "wienerbrod",
    image: u("photo-1583529245060-eee46c92dec5"),
  },
  {
    id: "frangipane",
    name: "Frangipane­bakst",
    description: "Mandelkrem, fersk frukt og en sky av melis.",
    price: "55 kr",
    category: "wienerbrod",
    image: u("photo-1620980776848-84cd9356a47d"),
  },

  // Desserter
  {
    id: "profiteroles",
    name: "Profiteroles",
    description: "Vaniljekrem, mørk sjokolade og en sky av kakao.",
    price: "78 kr",
    category: "dessert",
    badge: "Signatur",
    image: u("photo-1488477181946-6428a0291777"),
  },
  {
    id: "loukoumades",
    name: "Loukoumades",
    description: "Gylne honningboller med kanel og knuste valnøtter.",
    price: "65 kr",
    category: "dessert",
    image: u("photo-1626804475297-41608ea09aeb"),
  },
  {
    id: "tiramisu",
    name: "Tiramisù",
    description: "Tradisjonell italiensk dessert med espresso og mascarpone.",
    price: "85 kr",
    category: "dessert",
    image: u("photo-1571877227200-a0d98ea607e9"),
  },

  // Sandwicher
  {
    id: "halloumi",
    name: "Halloumi & zaatar",
    description:
      "Grillet halloumi, tomat, agurk og hjemmelaget zaatar-dressing på focaccia.",
    price: "115 kr",
    category: "sandwich",
    badge: "Populær",
    image: u("photo-1539252554453-80ab65ce3586"),
  },
  {
    id: "skinke-fiken",
    name: "Skinke & fiken",
    description:
      "Spekeskinke, ferske fikener, ruccola og kremost på surdeig.",
    price: "125 kr",
    category: "sandwich",
    image: u("photo-1565299585323-38d6b0865b47"),
  },
  {
    id: "tunfisk-niçoise",
    name: "Tunfisk Niçoise",
    description:
      "Tunfisk, sorte oliven, vaktelegg og kapers på sprø baguette.",
    price: "135 kr",
    category: "sandwich",
    image: u("photo-1554433607-66b5efe9d304"),
  },

  // Drikke
  {
    id: "espresso",
    name: "Espresso",
    description: "Single origin fra Etiopia — varm, intens, balansert.",
    price: "38 kr",
    category: "drikke",
    image: u("photo-1510707577719-ae7c14805e3a"),
  },
  {
    id: "cortado",
    name: "Cortado",
    description: "Lik del espresso og varm melk — fløyelsmyk.",
    price: "48 kr",
    category: "drikke",
    image: u("photo-1517701604599-bb29b565090c"),
  },
  {
    id: "mintte",
    name: "Marokkansk mynt­te",
    description: "Grønn te med fersk mynt og en hint av honning.",
    price: "55 kr",
    category: "drikke",
    image: u("photo-1576092768241-dec231879fc3"),
  },
];

export const categories = [
  { id: "all", label: "Alt" },
  { id: "brod", label: "Brød" },
  { id: "bakst", label: "Bakst" },
  { id: "kake", label: "Kaker" },
  { id: "wienerbrod", label: "Wienerbrød" },
  { id: "dessert", label: "Desserter" },
  { id: "sandwich", label: "Sandwiches" },
  { id: "drikke", label: "Drikke" },
] as const;
