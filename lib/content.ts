// Single source of truth for everything the site says.
// Edit here, not in the components.

export const profile = {
  name: "Sagar Kathrotiya",
  role: "Entrepreneur",
  // The one line that has to do the work. Names all three ventures.
  intro:
    "I host The Sagar Kathrotiya Show, run Upsure Media, and build digital products at Okra.",
  // Secondary line: what the visitor gets from being here.
  summary:
    "Conversations with founders and builders, and a team that helps brands tell their story well.",
  email: "hello@sagarkathrotiya.com",
} as const;

// Only add a profile here once you have the real URL — an empty string is skipped
// at render time, so no placeholder link ever ships.
export const socials: { label: string; href: string }[] = [
  { label: "YouTube", href: "https://www.youtube.com/@sagarkathrotiyashow" },
  { label: "LinkedIn", href: "" },
  { label: "X", href: "" },
  { label: "Instagram", href: "" },
].filter((social) => social.href !== "");

export type Venture = {
  name: string;
  tagline: string;
  description: string;
  href: string;
  action: string;
  accent: string;
};

export const ventures: Venture[] = [
  {
    name: "The Sagar Kathrotiya Show",
    tagline: "Conversations that Matter",
    description:
      "A podcast exploring entrepreneurship, innovation, and the stories behind successful ventures. Deep conversations with founders, creators, and industry leaders.",
    href: "https://www.youtube.com/@sagarkathrotiyashow",
    action: "Listen to the show",
    accent: "#B91C1C",
  },
  {
    name: "Upsure Media",
    tagline: "Strategic Media Solutions",
    description:
      "Full-service media agency specializing in brand storytelling, digital strategy, and creative campaigns that drive real business results.",
    href: "https://www.upsuremedia.com/",
    action: "Work with Upsure",
    accent: "#8B2635",
  },
  {
    name: "Okra Company",
    tagline: "Building Digital Products",
    description:
      "Technology consultancy focused on building scalable digital products and innovative solutions for modern businesses.",
    href: "https://www.okracompany.com/",
    action: "See what we build",
    accent: "#1A1A1A",
  },
];

export const siteUrl = "https://sagarkathrotiya.com";
