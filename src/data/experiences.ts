export interface Experience {
  id: string;
  role: string;
  company: string;
  employmentType?: string;
  period: string;
  highlights: string[];
}

/** Newest first, by start date. */
export const experiences: Experience[] = [
  {
    id: "rioong",
    role: "Full-Stack Developer",
    company: "Rioong, STEI ITB",
    employmentType: "Part time",
    period: "Sep 2026 - Present",
    highlights: [
      "Built meeting features for a video-conferencing app with React, TypeScript, and LiveKit: meeting creation and joining, screen sharing, hand raising, background blur, virtual backgrounds, and GTCRN noise suppression.",
      "Developed Go (Gin) and PostgreSQL APIs for raise-hand moderation, effect preferences, anonymous feedback, call ratings, and a meeting audit log streamed live to an admin page."
    ]
  },
  {
    id: "lucas-app",
    role: "Junior Full-Stack Engineer",
    company: "Luca's App",
    employmentType: "Part time",
    period: "Feb 2026 - Nov 2026",
    highlights: [
      "Built ERP modules for sales, purchasing, inventory, and accounting (orders, invoices, returns, AR/AP aging, multi-currency, inventory valuation) with TanStack Start, React, TypeScript, Prisma, and PostgreSQL.",
      "Developed a POS terminal with receipt printing and multiple payment methods, and an engine that automatically posts POS settlements as accounting journal entries."
    ]
  },
  {
    id: "dago-engineering",
    role: "AI Engineer Intern",
    company: "Dago Engineering",
    employmentType: "Full time",
    period: "Jun 2025 - Sep 2025",
    highlights: [
      "Wrote Python scripts to merge thousands of per-segment Excel inspection files and KMZ coordinates into one master dataset, and ran EDA with piping engineers.",
      "Developed a Flask web app that predicts pipe wall thickness with Random Forest, scores remaining life and integrity status, clusters segments, and maps results with Leaflet.js and Chart.js."
    ]
  },
  {
    id: "kalimantan-prima-persada",
    role: "AI Engineer",
    company: "App for PT Kalimantan Prima Persada",
    employmentType: "Freelance",
    period: "Mar 2025 - Apr 2025",
    highlights: [
      "Built a rock fragmentation pipeline for post-blast mining photos with Meta's Segment Anything Model (ViT-H) and OpenCV, tuning mask generation with data analysts to output fragment outlines and per-rock cutouts.",
      "Developed an OCR pipeline that digitizes handwritten blast-hole depth forms with OpenCV grid detection and Azure AI Vision (chosen over PaddleOCR and Tesseract), and redesigned report templates for OCR."
    ]
  },
  {
    id: "ai-lab-assistant",
    role: "AI Laboratory Assistant",
    company: "STEI ITB",
    employmentType: "Part time",
    period: "Sep 2024 - Present",
    highlights: [
      "Coordinated teaching assistants for Computational Logic (team of 6) and Artificial Intelligence (team of 8) with the lecturers, mentoring 150+ students in labs and designing, monitoring, and grading projects.",
      "Assisted lecturers in Machine Learning, Basic Artificial Intelligence, Advanced Artificial Intelligence, and Natural Language Processing labs, mentoring 150+ students and designing, monitoring, and grading projects."
    ]
  },
  {
    id: "itb-career-center",
    role: "Data Engineer & Data Analyst",
    company: "ITB Career Center",
    employmentType: "Part time",
    period: "Sep 2024 - Apr 2025",
    highlights: [
      "Preprocessed and analyzed 10,000+ tracer study records for data quality and visualization.",
      "Developed interactive dashboards to analyze graduate outcomes and support data-driven decision-making."
    ]
  }
];
