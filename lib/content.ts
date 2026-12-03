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
// These also become the `sameAs` list in the Person schema, which is how search
// engines tie the site to the person.
export const socials: { label: string; href: string }[] = [
  { label: "YouTube", href: "https://www.youtube.com/@sagarkathrotiyashow" },
  { label: "Spotify", href: "https://open.spotify.com/show/1ynoth7NZJKt7ZThpivglI" },
  { label: "LinkedIn", href: "https://in.linkedin.com/in/sagar-kathrotiya" },
  { label: "Instagram", href: "https://www.instagram.com/sagarkathrotiyashow/" },
  { label: "Facebook", href: "https://www.facebook.com/sagar.kathrotiya.1/" },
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

// The canonical host: the apex domain redirects here, so every URL the site
// emits (canonical, Open Graph, sitemap) must use www.
export const siteUrl = "https://www.sagarkathrotiya.com";

// What search engines and link previews show. Kept apart from the page copy
// because the wording that works in a search result is not the wording that
// works on the page.
export const seo = {
  title: "Sagar Kathrotiya | Portfolio",
  description:
    "Explore the portfolio, projects, skills and professional experience of Sagar Kathrotiya.",
  openGraphTitle: "Sagar Kathrotiya — Personal Portfolio",
} as const;
