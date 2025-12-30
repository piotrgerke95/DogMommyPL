export type Category = {
  id: string;
  name: string;
  slug: string;
};

export const CATEGORIES = [
  { id: "cat_1", name: "Akcesoria", slug: "akcesoria" },
  { id: "cat_4", name: "Jedzenie", slug: "jedzenie" },
  { id: "cat_2", name: "Zabawki", slug: "zabawki" },
  { id: "cat_3", name: "Pielęgnacja", slug: "pielegnacja" },
] as const satisfies readonly Category[];

export type CategorySlug = (typeof CATEGORIES)[number]["slug"];

export type Product = {
  id: string;
  name: string;
  description: string;
  price: number;
  image_urls: string[];
  category_slug: CategorySlug;
};

export const PRODUCTS = [
  {
    id: "prod_001",
    name: "Smycz miejska Dog Mommy 2m",
    description:
      "Miękka, wytrzymała smycz do codziennych spacerów w mieście i poza nim. Komfortowa pętla na nadgarstek oraz solidny karabińczyk ułatwiają kontrolę i zwiększają bezpieczeństwo.",
    price: 79.99,
    image_urls: [
      "https://placehold.co/600x400?text=Smycz+Dog+Mommy",
      "https://placehold.co/600x400?text=City+Leash",
    ],
    category_slug: "akcesoria",
  },
  {
    id: "prod_002",
    name: "Obroża z haftem (personalizowana)",
    description:
      "Regulowana obroża z miejscem na haft imienia i numer telefonu. Miękka taśma nie obciera szyi, a metalowe okucia zapewniają trwałość na lata.",
    price: 69.0,
    image_urls: [
      "https://placehold.co/600x400?text=Obroza+z+Haftem",
      "https://placehold.co/600x400?text=Personalized+Collar",
    ],
    category_slug: "akcesoria",
  },
  {
    id: "prod_003",
    name: "Szelki typu Y – Komfort Plus",
    description:
      "Ergonomiczne szelki, które rozkładają nacisk i nie krępują ruchów psa. Regulacja w kilku punktach pozwala dopasować je do sylwetki i sezonowej sierści.",
    price: 149.99,
    image_urls: [
      "https://placehold.co/600x400?text=Szelki+Y",
      "https://placehold.co/600x400?text=Harness+Comfort",
    ],
    category_slug: "akcesoria",
  },
  {
    id: "prod_004",
    name: "Etui na woreczki + karabińczyk",
    description:
      "Minimalistyczne etui, które przypniesz do smyczy lub szlufki spodni. Dzięki wygodnemu otworowi woreczki wysuwają się płynnie, nawet w rękawiczkach.",
    price: 29.99,
    image_urls: [
      "https://placehold.co/600x400?text=Etui+na+Woreczki",
      "https://placehold.co/600x400?text=Poop+Bag+Holder",
    ],
    category_slug: "akcesoria",
  },
  {
    id: "prod_005",
    name: "Saszetka na smaczki – Trening Pro",
    description:
      "Pojemna saszetka na smaczki z szybkim dostępem jedną ręką. Wewnątrz łatwa w czyszczeniu wyściółka, a z boku miejsce na małą butelkę lub klikera.",
    price: 59.99,
    image_urls: [
      "https://placehold.co/600x400?text=Saszetka+Trening",
      "https://placehold.co/600x400?text=Treat+Pouch",
    ],
    category_slug: "akcesoria",
  },
  {
    id: "prod_006",
    name: "Pluszowa zabawka – Squeaky Bone",
    description:
      "Miękki pluszak z piszczałką, idealny do delikatnej zabawy i aportowania w domu. Wzmocnione szwy wydłużają żywotność zabawki przy codziennym użytkowaniu.",
    price: 39.99,
    image_urls: [
      "https://placehold.co/600x400?text=Pluszak+Kosc",
      "https://placehold.co/600x400?text=Squeaky+Toy",
    ],
    category_slug: "zabawki",
  },
  {
    id: "prod_007",
    name: "Lina do przeciągania – Rope Duo",
    description:
      "Wytrzymała lina do przeciągania, która pomaga rozładować energię i budować relację z opiekunem. Skręcane włókna są przyjemne w chwytaniu i wspierają higienę jamy ustnej.",
    price: 34.99,
    image_urls: [
      "https://placehold.co/600x400?text=Lina+Rope+Duo",
      "https://placehold.co/600x400?text=Tug+Toy",
    ],
    category_slug: "zabawki",
  },
  {
    id: "prod_008",
    name: "Szczotka z miękkim włosiem – Soft Groom",
    description:
      "Szczotka do codziennej pielęgnacji, która delikatnie usuwa luźną sierść i wygładza włos. Ergonomiczna rączka ułatwia szczotkowanie nawet przy dłuższych sesjach.",
    price: 49.99,
    image_urls: [
      "https://placehold.co/600x400?text=Szczotka+Soft+Groom",
      "https://placehold.co/600x400?text=Grooming+Brush",
    ],
    category_slug: "pielegnacja",
  },
  {
    id: "prod_009",
    name: "Szampon owsiany – Sensitive Skin",
    description:
      "Łagodny szampon owsiany stworzony z myślą o wrażliwej skórze i częstych kąpielach. Pozostawia sierść miękką i pachnącą, a jednocześnie nie obciąża włosa.",
    price: 54.99,
    image_urls: [
      "https://placehold.co/600x400?text=Szampon+Owsiany",
      "https://placehold.co/600x400?text=Oat+Shampoo",
    ],
    category_slug: "pielegnacja",
  },
] as const satisfies readonly Product[];

export type BlogPost = {
  id: string;
  title: string;
  slug: string;
  content: string;
  featured_image_url: string;
  published_at: string;
};

export const BLOG_POSTS = [
  {
    id: "post_001",
    title: "Jak dobrać idealne szelki dla psa?",
    slug: "jak-dobrac-idealne-szelki-dla-psa",
    content: `Dobrze dobrane szelki to komfort i bezpieczeństwo podczas spacerów. Zwróć uwagę na konstrukcję (np. typ Y), regulację oraz materiały, które nie obcierają.

Zacznij od zmierzenia obwodu klatki piersiowej i szyi, a następnie dopasuj rozmiar do tabeli producenta. Po założeniu sprawdź, czy między taśmą a ciałem psa mieszczą się dwa palce i czy nic nie ogranicza łopatek.`,
    featured_image_url: "https://placehold.co/600x400?text=Blog+Szelki",
    published_at: "2025-01-12T10:00:00Z",
  },
  {
    id: "post_002",
    title: "Pielęgnacja w domu: 5 prostych rytuałów Dog Mommy",
    slug: "pielegnacja-w-domu-5-prostych-rytualow-dog-mommy",
    content: `Regularna pielęgnacja nie musi być skomplikowana. Wystarczy kilka krótkich nawyków, by sierść wyglądała zdrowo, a pies czuł się komfortowo.

Postaw na szczotkowanie 2–3 razy w tygodniu, kontrolę uszu i łap po spacerze oraz delikatny szampon, gdy przyjdzie czas na kąpiel. Nagradzaj psa smaczkami, aby rutyna kojarzyła się pozytywnie.`,
    featured_image_url: "https://placehold.co/600x400?text=Blog+Pielęgnacja",
    published_at: "2025-02-03T08:30:00Z",
  },
  {
    id: "post_003",
    title: "Zabawki, które naprawdę zajmą Twojego psa",
    slug: "zabawki-ktore-naprawde-zajma-twojego-psa",
    content: `Nie każda zabawka jest taka sama — liczy się dopasowanie do temperamentu i stylu zabawy. Jedne psy uwielbiają aport, inne przeciąganie, a jeszcze inne spokojne memłanie.

Wybieraj zabawki z bezpiecznych materiałów, o rozmiarze adekwatnym do pyska. Rotuj je co kilka dni, aby podtrzymać ciekawość i uniknąć znudzenia.`,
    featured_image_url: "https://placehold.co/600x400?text=Blog+Zabawki",
    published_at: "2025-03-18T12:00:00Z",
  },
] as const satisfies readonly BlogPost[];
