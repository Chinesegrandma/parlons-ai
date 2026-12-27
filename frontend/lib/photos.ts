import list from "./photos.json";

/** Photos from Wikimedia Commons, cropped square. Files: public/menu/<id>.webp and <id>-s.webp. */
export type Photo = {
  id: string;
  /** Menu lines this photo shows. */
  names: string[];
  artist: string;
  license: string;
  licenseUrl: string;
  source: string;
};

const byName = new Map((list as Photo[]).flatMap((photo) => photo.names.map((name) => [name, photo])));

export const photoOf = (name: string) => byName.get(name);
