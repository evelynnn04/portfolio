export interface Education {
  id: string;
  degree: string;
  school: string;
  period: string;
  note?: string;
}

export const education: Education[] = [
  {
    id: "itb-master",
    degree: "Master of Informatics Engineering",
    school: "Bandung Institute of Technology",
    period: "Aug 2026 - Aug 2027 (expected)",
    note: "Fast Track",
  },
  {
    id: "itb-bachelor",
    degree: "Bachelor of Informatics Engineering",
    school: "Bandung Institute of Technology",
    period: "Aug 2022 - Aug 2026",
  },
];
