/**
 * Parashar Lighting — Careers & Studio Tracks Configuration
 *
 * NOTE: The tracks below are editable studio openings / rolling portfolio tracks.
 * Update titles, focus areas, or availability anytime in this single file —
 * no backend or database required.
 */

export const CAREER_DEPARTMENTS = [
  "All",
  "Design & CAD",
  "Workshop & Craft",
  "Projects & Hospitality",
  "Digital & Ops",
] as const;

export type CareerDepartment = (typeof CAREER_DEPARTMENTS)[number];

export interface CareerPillar {
  number: string;
  title: string;
  description: string;
}

export interface HiringStep {
  step: string;
  title: string;
  description: string;
}

export interface CareerRole {
  id: string;
  title: string;
  department: Exclude<CareerDepartment, "All">;
  location: string;
  employmentType: string;
  statusLabel: string;
  summary: string;
  whatYouWillBuild: string[];
  whatToShare: string[];
}

export const LANDMARK_CLIENT_ROSTER = [
  "Fairmont Hotels & Resorts",
  "Raffles",
  "Udai Vilas (Udaipur)",
  "ITC Hotels",
  "Umaid Bhawan Palace",
  "Hilton Hotels & Resorts",
  "Hyatt Regency",
  "Jio World Convention Centre",
] as const;

export const CAREER_PILLARS: CareerPillar[] = [
  {
    number: "01",
    title: "Artisan Mastery",
    description:
      "Work directly alongside master metalworkers, glassmakers, and patina finishers carrying Jaipur's craft legacy forward.",
  },
  {
    number: "02",
    title: "Architectural Scale",
    description:
      "Engineer statement chandeliers and layered lighting programs for double-height hotel lobbies, palaces, and landmark venues.",
  },
  {
    number: "03",
    title: "Design-Led Craft",
    description:
      "Translate architectural intent into shop drawings, physical prototypes, and tactile finishes without losing material honesty.",
  },
  {
    number: "04",
    title: "End-to-End Ownership",
    description:
      "Follow fixtures from initial sketch and CAD engineering through crating, dispatch, and final site commissioning.",
  },
];

export const HIRING_STEPS: HiringStep[] = [
  {
    step: "01",
    title: "Share Portfolio / Work",
    description:
      "Send your resume, CAD samples, workshop photographs, or project highlights via email or WhatsApp.",
  },
  {
    step: "02",
    title: "Intro Conversation",
    description:
      "A focused chat with our Jaipur studio team about your craft background, interests, and the spaces we light.",
  },
  {
    step: "03",
    title: "Craft / Studio Review",
    description:
      "Walk through a real fixture brief, drawing set, or workshop sample together — practical and collaborative.",
  },
  {
    step: "04",
    title: "Welcome to Jaipur",
    description:
      "Align on start date, studio onboarding, and your first landmark lighting commission.",
  },
];

/**
 * Editable sample openings & rolling portfolio tracks.
 * Update or add entries freely without touching page components.
 */
export const CAREER_ROLES: CareerRole[] = [
  {
    id: "lighting-industrial-designer",
    title: "Lighting & Industrial Designer (CAD / 3D)",
    department: "Design & CAD",
    location: "Jaipur · On-site / Hybrid",
    employmentType: "Full-time",
    statusLabel: "Open to Portfolio Submissions",
    summary:
      "Translate architect briefs into refined chandelier concepts, technical shop drawings, and prototype specifications.",
    whatYouWillBuild: [
      "Concept renders, AutoCAD / Rhino / SolidWorks shop drawings, and exploded fabrication assemblies.",
      "Material, patina, glass, and lamping specification packs for luxury hospitality tenders.",
      "Physical prototype reviews directly on our Jaipur workshop floor.",
    ],
    whatToShare: [
      "Portfolio PDF or link highlighting lighting, furniture, or metalwork projects.",
      "Examples of technical CAD drawings paired with finished photos (if available).",
    ],
  },
  {
    id: "metalwork-finishing-artisan",
    title: "Master Metalwork & Patina Artisan",
    department: "Workshop & Craft",
    location: "Jaipur · On-site",
    employmentType: "Full-time",
    statusLabel: "Rolling Applications",
    summary:
      "Shape, assemble, chase, and hand-finish brass, iron, and mixed-metal architectural lighting fixtures.",
    whatYouWillBuild: [
      "Precision metalwork frames, sand-cast detailing, and multi-tier chandelier armatures.",
      "Consistent antique, brushed, and custom architectural patinas for hotel and palace interiors.",
      "Pre-dispatch structural checks and modular sub-assembly labeling.",
    ],
    whatToShare: [
      "Brief note on your metalwork, casting, or surface-finishing experience.",
      "Photos of pieces or installations you have contributed to (via WhatsApp or email).",
    ],
  },
  {
    id: "hospitality-project-coordinator",
    title: "Hospitality & Trade Project Coordinator",
    department: "Projects & Hospitality",
    location: "Jaipur · On-site / Hybrid",
    employmentType: "Full-time",
    statusLabel: "Open to Portfolio Submissions",
    summary:
      "Partner with architects, interior studios, and hotel procurement teams from BOQ quotation through site delivery.",
    whatYouWillBuild: [
      "Clear fixture schedules, quotation follow-ups, and finish-swatch approvals with design firms.",
      "Production milestone tracking between client teams and our Jaipur workshop.",
      "Export/domestic crating coordination and commissioning handovers.",
    ],
    whatToShare: [
      "Resume detailing experience in lighting, architectural interiors, or hospitality procurement.",
      "A short note on the largest multi-room or commercial project you have coordinated.",
    ],
  },
  {
    id: "catalog-digital-operations",
    title: "Digital Catalog & Studio Operations Associate",
    department: "Digital & Ops",
    location: "Jaipur · Hybrid",
    employmentType: "Full-time",
    statusLabel: "Rolling Applications",
    summary:
      "Keep our digital product catalog, studio photography archive, and trade inquiry workflows sharp and responsive.",
    whatYouWillBuild: [
      "Accurate product specifications, collections, and editorial project showcases across our storefront.",
      "Fast, structured routing for WhatsApp Business and email inquiries.",
      "Clean documentation for studio launches, lookbooks, and visual storytelling.",
    ],
    whatToShare: [
      "Resume or LinkedIn profile plus examples of catalogs, websites, or brand operations you have managed.",
      "A brief note on how you organize product data and visual assets.",
    ],
  },
];
