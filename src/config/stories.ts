/**
 * Parashar Lighting — Manufacturing & Client Customisation Stories
 *
 * Edit any chapter copy below or drop real Jaipur workshop photographs into
 * `public/images/stories/` and set `image: "/images/stories/<file>.jpg"`.
 * When `image` is `null`, the UI renders a clean Cream/Obsidian editorial
 * workshop photo slot instead of unrelated stock imagery.
 */

export const CUSTOMISABLE_HIGHLIGHTS = [
  "Dimensions & Drop Length",
  "Tiers & Bulb Layout",
  "Metal Finish & Patina",
  "Glass & Colour Tint",
  "Cloth Shades",
  "Custom Furniture & Décor",
] as const;

export interface ManufacturingStory {
  id: string;
  step: string;
  eyebrow: string;
  title: string;
  summary: string;
  details: string[];
  customisableOptions: string[];
  image: string | null;
  imageAlt: string;
}

export const MANUFACTURING_STORIES: ManufacturingStory[] = [
  {
    id: "brief-spatial-concept",
    step: "01",
    eyebrow: "01 · Brief & Spatial Concept",
    title: "Starting With the Room Itself",
    summary:
      "How every residential or hospitality piece starts with the room itself: ceiling height, chandelier drop, ambient brightness goals, and matching the architectural theme — whether antique heritage, modern minimal, royal, or nature-inspired.",
    details: [
      "We review room photographs, ceiling heights, furniture layouts, and architectural drawings before recommending fixture silhouettes.",
      "Ambient illumination goals and sightlines guide whether a space calls for a sculptural focal chandelier, layered wall sconces, or quiet bedside table lamps.",
      "Design direction is aligned to the property's aesthetic language — antique heritage, modern minimal, royal palace, or organic nature-inspired motifs.",
    ],
    customisableOptions: [
      "Architectural Theme Alignment",
      "Ambient vs. Accent Brightness",
      "Room-by-Room Fixture Pairing",
    ],
    image: null,
    imageAlt: "Architectural lighting brief and spatial concept planning at Parashar Lighting",
  },
  {
    id: "made-to-order-sizing",
    step: "02",
    eyebrow: "02 · Made-to-Order Sizing & Proportion",
    title: "Tailored to Lobbies, Staircases & Dining Rooms",
    summary:
      "Customising fixture diameter, tier count, hanging chain or rod length, and canopy sizing to fit grand hotel lobbies, double-height staircases, corridors, or intimate dining tables.",
    details: [
      "Catalog silhouettes can be scaled up or down in width, height, and visual density so fixtures never look undersized in double-height foyers or overpowering in compact suites.",
      "Suspension systems — chains, rigid downrods, and multi-point ceiling canopies — are proportioned to site-specific ceiling heights and load points.",
      "Tier counts and arm/bulb spacing are tuned for balanced illumination across dining tables, banquet halls, and hospitality corridors.",
    ],
    customisableOptions: [
      "Fixture Diameter & Height",
      "Tier Count & Arm Layout",
      "Chain / Rod Drop Length",
      "Custom Ceiling Canopy",
    ],
    image: null,
    imageAlt: "Made-to-order chandelier sizing and proportion engineering in Jaipur",
  },
  {
    id: "metalwork-glass-stone-inlay",
    step: "03",
    eyebrow: "03 · Metalwork, Glass, Stone & Inlay Craft",
    title: "Shaped In-House by Jaipur Artisans",
    summary:
      "How our Jaipur workshop shapes brass, glass, stone, and inlay elements alongside handcrafted frames, detailing textures and patina finishes so pieces hold up in real spaces rather than just showroom photos.",
    details: [
      "Metal armatures, backplates, and ornamental details are fabricated and hand-chased in-house for structural rigidity and clean joinery.",
      "Glass, stone, and inlay components are fitted directly to each metal frame so tolerances stay tight and silhouettes read cleanly from every angle.",
      "Surface textures and hand-applied patinas are sealed for everyday durability across humid coastal resorts, busy hotel corridors, and lived-in homes.",
    ],
    customisableOptions: [
      "Hand-Worked Brass & Metal Frames",
      "Glass & Crystal Elements",
      "Stone & Inlay Accents",
      "Hand-Textured Detailing",
    ],
    image: null,
    imageAlt: "Jaipur artisans crafting brass, glass, stone, and inlay lighting components",
  },
  {
    id: "bespoke-finishes-cloth-shades",
    step: "04",
    eyebrow: "04 · Bespoke Finishes, Colours & Cloth Shades",
    title: "Matched to Your Interior Palette",
    summary:
      "Tailoring metal finishes, glass tints (clear, milky white, coloured artistic glass), and custom fabric and cloth shades to match each client's interior palette, upholstery, and wall tones.",
    details: [
      "Metal finishes can be tuned from deep antique brass and aged patinas to brushed, satin, or matte architectural tones.",
      "Glass shades and diffusers are available in clear, milky white, frosted, or coloured artistic glass depending on glare control and mood.",
      "Tailored fabric and cloth lampshades are crafted in complementary weaves, pleats, and linings to tie fixtures into drapery and upholstery.",
    ],
    customisableOptions: [
      "Antique, Brushed & Matte Patinas",
      "Clear, Milky White & Coloured Glass",
      "Custom Fabric & Cloth Shades",
      "Palette-Matched Diffusers",
    ],
    image: null,
    imageAlt: "Custom metal finishes, artistic glass tints, and fabric lampshades",
  },
  {
    id: "decor-custom-wooden-furniture",
    step: "05",
    eyebrow: "05 · Beyond Lighting: Décor & Custom Wooden Furniture",
    title: "One Cohesive Language Under One Roof",
    summary:
      "Creating coordinating showpieces, garden and outdoor pieces, and custom wooden furniture under one roof so hospitality and home interiors share one consistent design language.",
    details: [
      "Alongside indoor chandeliers and lamps, our workshop fabricates outdoor/garden lighting, decorative metalwork showpieces, and custom wooden furniture.",
      "Coordinating metal inlays, wood stains, and surface finishes under one studio ensures side tables, consoles, and lighting feel designed together.",
      "Ideal for architects and hotel procurement teams seeking unified craftsmanship across suites, lounges, courtyards, and public areas.",
    ],
    customisableOptions: [
      "Coordinating Décor & Showpieces",
      "Outdoor & Garden Pieces",
      "Custom Wooden Furniture",
      "Matched Wood & Metal Finishes",
    ],
    image: null,
    imageAlt: "Coordinating décor, outdoor pieces, and custom wooden furniture crafted in Jaipur",
  },
  {
    id: "client-review-safe-dispatch",
    step: "06",
    eyebrow: "06 · Client Review, Finishing & Safe Dispatch",
    title: "Inspected, Approved & Crated in Jaipur",
    summary:
      "Final assembly checks, electrical and fixture inspection, visual sign-off with photos and updates on WhatsApp Business for outstation and hospitality clients, and careful protective crating ahead of dispatch from Jaipur.",
    details: [
      "Every completed fixture undergoes dry assembly, electrical wiring inspection, and finish touch-up checks prior to packing.",
      "Outstation homeowners, architects, and hotel teams receive clear progress photographs and final visual sign-off updates over WhatsApp Business.",
      "Delicate glass, crystal drops, cloth shades, and multi-tier frames are individually cushioned and packed into protective boxes or timber crates for safe dispatch from Jaipur.",
    ],
    customisableOptions: [
      "Pre-Dispatch Assembly & Electrical Check",
      "WhatsApp Photo / Video Sign-Off",
      "Modular Component Labeling",
      "Protective Crating from Jaipur",
    ],
    image: null,
    imageAlt: "Final lighting inspection, client WhatsApp sign-off, and protective crating in Jaipur",
  },
];
