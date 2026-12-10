export interface Publication {
  id: string;
  title: string;
  authors: string[];
  venueShort: string;
  location: string;
  year: string;
  publisher: string;
  doi: string;
  url: string;
}

/** Name highlighted in author lists. */
export const MY_NAME = "Evelyn Yosiana";

export const publications: Publication[] = [
  {
    id: "beam-relation-extraction",
    title: "An LLM-based Relation Extraction Pipeline for Automated Boxology Extended Annotation Model Construction from Scientific Publications",
    authors: ["Evelyn Yosiana", "Fariska Zakhralativa Ruskanda", "Fajar Juang Ekaputra"],
    venueShort: "ICAICTA 2026",
    location: "Kampar, Perak, Malaysia",
    year: "2026",
    publisher: "IEEE",
    doi: "10.1109/ICAICTA72237.2026.11811759",
    url: "https://ieeexplore.ieee.org/document/11811759/"
  }
];
