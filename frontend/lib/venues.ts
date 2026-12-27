import bakery from "./bakery.json";
import brasserie from "./brasserie.json";
import cafe from "./cafe.json";
import cheese from "./cheese.json";
import christmas from "./christmas.json";
import flea from "./flea.json";
import hairdresser from "./hairdresser.json";
import market from "./market.json";

export type VenueItem = {
  name: string;
  detail: string;
  zh: string;
  en: string;
  /** 0 is free of charge; absent when the line is only a way of saying things. */
  price?: number;
  /** "le kilo", "la pièce"… */
  unit?: string;
  /** Sentences to say about it: French, Chinese, English. */
  lines?: string[][];
};

/** What the learner can look at while talking. The same JSON files brief the AI partner. */
export const venues = {
  restaurant: {
    initials: ["B", "de", "P"],
    name: "Brasserie de Paris",
    title: ["Brasserie", "de", "Paris"],
    teaser: "Œufs mayonnaise · Steak-frites",
    kicker: "CUISINE FRANÇAISE TRADITIONNELLE",
    label: "La carte de la Brasserie de Paris",
    open: "Voir la carte",
    short: "La carte",
    tabs: ["Entrées", "Plats", "Desserts", "Boissons"],
    askLabel: "问问这道菜",
    sections: brasserie as Record<string, VenueItem[]>,
  },
  cafe: {
    initials: ["C", "de", "P"],
    name: "Café de Paris",
    title: ["Café", "de", "Paris"],
    teaser: "Café crème · Café viennois",
    kicker: "CAFÉS & GOURMANDISES",
    label: "La carte du Café de Paris",
    open: "Voir la carte",
    short: "La carte",
    tabs: ["Classiques", "Au lait", "Spécialités", "Douceurs"],
    askLabel: "问问这一款",
    sections: cafe as Record<string, VenueItem[]>,
  },
  christmas_market: {
    initials: ["M", "de", "N"],
    name: "Marché de Noël",
    title: ["Marché", "de", "Noël"],
    teaser: "Vin chaud · Bredele · Cadeaux",
    kicker: "GOURMANDISES & ARTISANAT",
    label: "Le stand du marché de Noël",
    open: "Regarder le stand",
    short: "Le stand",
    tabs: ["Boissons", "À manger", "Cadeaux", "Décos"],
    askLabel: "",
    sections: christmas as Record<string, VenueItem[]>,
  },
  bakery: {
    initials: ["F", "du", "C"],
    name: "Fournil du Coin",
    title: ["Fournil", "du", "Coin"],
    teaser: "Baguette · Croissant · Éclair",
    kicker: "PAINS & PÂTISSERIES",
    label: "La vitrine de la boulangerie",
    open: "Regarder la vitrine",
    short: "La vitrine",
    tabs: ["Pains", "Croissants", "Gâteaux", "Déjeuner"],
    askLabel: "",
    sections: bakery as Record<string, VenueItem[]>,
  },
  cheese_shop: {
    initials: ["F", "et", "V"],
    name: "Fromages et Vins",
    title: ["Fromages", "et", "Vins"],
    teaser: "Comté · Munster · Riesling",
    kicker: "FROMAGERIE & CAVE",
    label: "La vitrine de la fromagerie",
    open: "Regarder la vitrine",
    short: "La vitrine",
    tabs: ["Doux", "Forts", "Vins", "À côté"],
    askLabel: "",
    sections: cheese as Record<string, VenueItem[]>,
  },
  market: {
    initials: ["M", "du", "Q"],
    name: "Marché du Quartier",
    title: ["Marché", "du", "Quartier"],
    teaser: "Clémentines · Tomates · Miel",
    kicker: "FRUITS & LÉGUMES",
    label: "L’étal du marché",
    open: "Regarder l’étal",
    short: "L’étal",
    tabs: ["Fruits", "Légumes", "Herbes", "Ferme"],
    askLabel: "",
    sections: market as Record<string, VenueItem[]>,
  },
  hairdresser: {
    initials: ["S", "de", "C"],
    name: "Salon de Coiffure",
    title: ["Salon", "de", "Coiffure"],
    teaser: "Coupe · Frange · Brushing",
    kicker: "COUPES & SOINS",
    label: "Les tarifs du salon",
    open: "Voir les tarifs",
    short: "Les tarifs",
    tabs: ["Coupes", "Dire", "Pendant", "En plus"],
    askLabel: "",
    sections: hairdresser as Record<string, VenueItem[]>,
  },
  flea_market: {
    initials: ["B", "du", "C"],
    name: "Brocante du Coin",
    title: ["Brocante", "du", "Coin"],
    teaser: "Lampe · Vinyle · Canard",
    kicker: "OBJETS ANCIENS",
    label: "Le stand de la brocante",
    open: "Regarder le stand",
    short: "Le stand",
    tabs: ["Déco", "Cuisine", "À porter", "Musique"],
    askLabel: "",
    sections: flea as Record<string, VenueItem[]>,
  },
};

export type Venue = keyof typeof venues;

export const venueOf = (topic?: string): Venue | undefined =>
  topic && Object.hasOwn(venues, topic) ? (topic as Venue) : undefined;
