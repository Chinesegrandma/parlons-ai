import brasserie from "./brasserie.json";
import cafe from "./cafe.json";
import christmas from "./christmas.json";

export type VenueItem = {
  name: string;
  detail: string;
  zh: string;
  en: string;
  price: number;
  /** With its article, to order it: "un vin chaud". */
  say?: string;
  /** A natural question about it: French, Chinese, English. */
  ask?: string[];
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
};

export type Venue = keyof typeof venues;

export const venueOf = (topic?: string): Venue | undefined =>
  topic && Object.hasOwn(venues, topic) ? (topic as Venue) : undefined;
