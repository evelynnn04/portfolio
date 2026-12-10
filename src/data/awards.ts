export interface Award {
  id: string;
  event: string;
  date: string;
  /** Short headline result shown as a badge. */
  result: string;
}

export const awards: Award[] = [
  {
    id: "nasa-space-apps-2026",
    event: "NASA Space Apps Challenge 2026",
    date: "Nov 2026",
    result: "Global Nominee · Most Innovative"
  },
  {
    id: "brin-aideanation-2026",
    event: "BRIN AIDeaNation 2026",
    date: "Aug 2026",
    result: "Finalist"
  }
];
