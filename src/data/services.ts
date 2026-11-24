export type Service = {
  slug: string;
  title: string;
  description: string;
  featured: boolean;
};

// Single source of truth for Studio Neeti's services.
// "featured" services are shown first and larger on the home page.
export const services: Service[] = [
  {
    slug: "wedding",
    title: "Wedding Photography & Films",
    description:
      "Every ritual, every glance, every quiet moment, told as a story you will want to revisit for years.",
    featured: true,
  },
  {
    slug: "pre-wedding",
    title: "Pre-Wedding Shoots",
    description:
      "Relaxed, cinematic sessions that capture the two of you before the big day.",
    featured: true,
  },
  {
    slug: "engagement",
    title: "Engagement & Roka",
    description:
      "The first celebration of your new beginning, photographed with warmth.",
    featured: false,
  },
  {
    slug: "maternity-newborn",
    title: "Maternity & Newborn",
    description:
      "Gentle, unhurried sessions for the most tender chapters of a family.",
    featured: false,
  },
  {
    slug: "portraits-family",
    title: "Portraits & Family",
    description:
      "Natural portraits for individuals, couples and families of every size.",
    featured: false,
  },
  {
    slug: "birthdays-events",
    title: "Birthdays & Events",
    description:
      "Celebrations big and small, covered so you can enjoy them instead of worrying about them.",
    featured: false,
  },
  {
    slug: "corporate-product",
    title: "Corporate & Product Shoots",
    description:
      "Clean, polished imagery for brands, teams and products.",
    featured: false,
  },
];
