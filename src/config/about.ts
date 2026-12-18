/**
 * Parashar Lighting — About Us Content Configuration
 *
 * Edit story copy, optional focal image, and milestone notes in this single file.
 * Any field marked "[Update before launch]" should be reviewed and updated
 * by the studio owner before switching the live parasharlighting.com domain.
 */

export const ABOUT_CONFIG = {
  eyebrow: "About Parashar Lighting · Jaipur",
  headline: "Architectural lighting crafted in Jaipur for enduring spaces.",
  intro:
    "From double-height palace chandeliers to tactile bedside lamps and bespoke wooden furniture, Parashar Lighting brings metalworkers, glassmakers, and lighting engineers together under one roof in Jaipur.",

  /**
   * Optional custom focal image (e.g., "/images/about/jaipur-atelier.jpg").
   * Leave empty to fall back automatically to real Parashar Lighting product imagery.
   */
  focalImage: "",
  focalImageAlt:
    "Handcrafted chandelier and metalwork from Parashar Lighting Jaipur studio",

  // Optional founding milestone — review before launch
  workshopMilestone: "[Update before launch — e.g., Crafting in Jaipur since YYYY]",

  /**
   * Editable Studio Values for the melting editorial statement on /about-us.
   * Update words or captions anytime in this single array.
   */
  studioValues: [
    {
      number: "01",
      word: "Craft",
      caption:
        "Brass, glass, stone, and inlay shaped and hand-finished inside our Jaipur workshop.",
    },
    {
      number: "02",
      word: "Proportion",
      caption:
        "Fixture diameter, tier count, and drop length tuned to the ceiling and room around it.",
    },
    {
      number: "03",
      word: "Atmosphere",
      caption:
        "Warmth, shade texture, and surface patina balanced for the space—not just a bright bulb.",
    },
    {
      number: "04",
      word: "Longevity",
      caption:
        "Made to hold up across heritage palaces, hospitality lobbies, and lived-in homes.",
    },
    {
      number: "05",
      word: "Continuity",
      caption:
        "Lighting, cloth shades, décor, and custom wooden furniture crafted under one roof.",
    },
  ],

  storyLead:
    "Rooted in Jaipur's living tradition of metalwork, glassblowing, and hand-finishing, our studio partners with architects, hoteliers, and interior designers to turn sketches into lasting architectural fixtures.",
  storyParagraphs: [
    "Our portfolio spans statement crystal and brass chandeliers, contemporary architectural pendants, hand-patinated wall sconces, sculptural table lamps, fine glass, stone, and inlay artistry, tailored fabric and cloth shades, and custom wooden furniture.",
    "Because design, prototyping, patina finishing, electrical assembly, and export-grade crating happen within our Jaipur ecosystem, we maintain strict dimensional accuracy and finish consistency across single residential commissions and multi-hundred-key hotel tenders alike.",
  ],

  founderNote: {
    label: "Studio & Workshop Note [Editable]",
    quote:
      "[Update before launch — Add a brief note from the founder or workshop leadership on Parashar Lighting's craft philosophy and commitment to hospitality & architectural partners.]",
    attribution: "Parashar Lighting Atelier, Jaipur",
  },

  capabilities: [
    {
      number: "01",
      title: "Design & Custom Sizing",
      description:
        "Scale existing silhouettes or engineer bespoke statement fixtures from architectural CAD drawings, ceiling loads, and drop heights.",
    },
    {
      number: "02",
      title: "Glass, Stone & Inlay Artistry",
      description:
        "Mouth-blown glass diffusers, cut crystal, carved stone accents, and hand-worked brass and iron patinas finished in small batches.",
    },
    {
      number: "03",
      title: "Hospitality-Scale Production",
      description:
        "Consistent multi-room production runs, finish-swatch approvals, and phased site-ready dispatch for luxury hotels and convention venues.",
    },
    {
      number: "04",
      title: "Shades, Décor & Custom Furniture",
      description:
        "Tailored cloth lampshades, decorative accents, and custom wooden furniture pieces coordinated to match your lighting palette.",
    },
  ],

  processSteps: [
    {
      step: "01",
      title: "Share Space & Brief",
      description:
        "Send room dimensions, reference images, BOQ schedules, or CAD elevations via WhatsApp or email.",
    },
    {
      step: "02",
      title: "Design & Material Sampling",
      description:
        "Approve shop drawings, proportions, lamping specifications, and physical metal or glass finish swatches.",
    },
    {
      step: "03",
      title: "Jaipur Workshop Craft",
      description:
        "Our artisans fabricate, hand-patinate, wire, and test every fixture in-house prior to sign-off.",
    },
    {
      step: "04",
      title: "Safe Crating & Dispatch",
      description:
        "Modular protective packaging and export-grade timber crating delivered safely across India and worldwide.",
    },
  ],

  clients: [
    { name: "Fairmont Hotels & Resorts", category: "Luxury Hospitality" },
    { name: "Raffles", category: "Heritage Hospitality" },
    { name: "Udai Vilas (Udaipur)", category: "Palace Resort" },
    { name: "ITC Hotels", category: "Hospitality Group" },
    { name: "Accord Hotels", category: "Hospitality" },
    { name: "Alsisar Hotels", category: "Heritage Properties" },
    { name: "Reliance Industries", category: "Enterprise" },
    { name: "Hilton Hotels & Resorts", category: "Global Hospitality" },
    { name: "Umaid Bhawan Palace", category: "Royal Palace" },
    { name: "Noor Mahal Palace (Karnal)", category: "Palace Hotel" },
    { name: "Hyatt Regency", category: "Luxury Hospitality" },
    { name: "Jio World Convention Centre", category: "Landmark Venue" },
  ],

  showroomAddress:
    "SD – 78, Shiv Colony, Shanti Nagar, Jaipur, Rajasthan, India",
} as const;
