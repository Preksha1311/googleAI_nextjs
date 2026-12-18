/**
 * Parashar Lighting — Contact & Showroom Configuration
 *
 * Review any "[Update before launch]" fields before switching live.
 * NOTE: Keep `phone` empty unless you have an active studio phone line.
 * WhatsApp Business is wired strictly to NEXT_PUBLIC_WHATSAPP_NUMBER.
 */

export interface StoreImageItem {
  src: string;
  alt: string;
  caption: string;
}

export const CONTACT_CONFIG = {
  showroomName: "Parashar Lighting Showroom",
  address: "SD – 78, Shiv Colony, Shanti Nagar, Jaipur, Rajasthan, India",
  googleMapsUrl:
    "https://www.google.com/maps/search/?api=1&query=SD-78%2C+Shiv+Colony%2C+Shanti+Nagar%2C+Jaipur%2C+Rajasthan%2C+India",
  directionsUrl:
    "https://www.google.com/maps/dir/?api=1&destination=SD-78%2C+Shiv+Colony%2C+Shanti+Nagar%2C+Jaipur%2C+Rajasthan%2C+India",

  // Optional Google Maps details — rendered only when non-empty
  plusCode: "",
  landmark: "", // [Update before launch — e.g., Near Shanti Nagar Circle]
  parkingNote: "", // [Update before launch — e.g., Street & visitor parking outside showroom]

  // Editable studio schedule & SLA
  visitingHours: "[Update before launch]",
  responseWindow: "[Update before launch]",

  email: "parasharlighting@gmail.com",

  // Leave EMPTY by default — a phone card renders ONLY if populated
  phone: "",

  /**
   * Drop real showroom photos into `public/images/showroom/` and list them here:
   *
   * storeImages: [
   *   {
   *     src: "/images/showroom/front-facade.jpg",
   *     alt: "Parashar Lighting Jaipur showroom entrance",
   *     caption: "Front Facade — Shanti Nagar, Jaipur",
   *   },
   * ],
   */
  storeImages: [] as StoreImageItem[],

  placeholderFrames: [
    {
      label: "Front Facade",
      detail: "Exterior entrance & signage at Shanti Nagar, Jaipur",
    },
    {
      label: "Chandelier Floor",
      detail: "Suspended crystal, brass & architectural lighting display",
    },
    {
      label: "Finish & Shade Corner",
      detail: "Metal patinas, blown glass swatches & cloth lampshades",
    },
  ],
} as const;
