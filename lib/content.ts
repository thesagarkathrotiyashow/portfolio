// Single source of truth for everything the site says.
// Edit here, not in the components.

export const profile = {
  name: "Sagar Kathrotiya",
  initials: "SK",
  role: "Entrepreneur",
  kicker: "Serial entrepreneur & podcaster",
  email: "contact@sagarkathrotiya.com",
} as const;

// Only add a profile here once you have the real URL — an empty string is
// skipped at render time, so no placeholder link ever ships. These also become
// the `sameAs` list in the Person schema, which is how search engines tie the
// site to the person.
export const socials: { label: string; href: string }[] = [
  { label: "YouTube", href: "https://www.youtube.com/@sagarkathrotiyashow" },
  { label: "Spotify", href: "https://open.spotify.com/show/1ynoth7NZJKt7ZThpivglI" },
  { label: "Instagram", href: "https://www.instagram.com/sagarkathrotiyashow/" },
  { label: "LinkedIn", href: "https://in.linkedin.com/in/sagar-kathrotiya" },
  { label: "Facebook", href: "https://www.facebook.com/sagar.kathrotiya.1/" },
].filter((social) => social.href !== "");

export type Venture = {
  mark: "podcast" | "growth" | "ai";
  role: string;
  name: string;
  description: string;
  tags: string[];
  href: string;
  linkLabel: string;
};

export const ventures: Venture[] = [
  {
    mark: "podcast",
    role: "Host",
    name: "The Sagar Kathrotiya Show",
    description:
      "Long-form conversations with India's founders, leaders and thinkers, across business, geopolitics, health and spirituality.",
    tags: ["Business", "Geopolitics", "Culture", "Gujarati & Hindi"],
    href: "https://www.youtube.com/@sagarkathrotiyashow",
    linkLabel: "Watch on YouTube",
  },
  {
    mark: "growth",
    role: "Co-founder",
    name: "UPSURE Media",
    description:
      "A growth and media agency for D2C and B2B brands: branding, social, influencer and performance marketing, PR and AI-led solutions.",
    tags: ["Branding", "Influencer", "Performance", "PR"],
    href: "https://upsuremedia.com",
    linkLabel: "upsuremedia.com",
  },
  {
    mark: "ai",
    role: "Co-founder",
    name: "OKRA Tech Labs",
    description:
      "An AI-native company building agentic automation, custom LLM solutions and products for creators and businesses.",
    tags: ["Agentic AI", "Custom LLMs", "SaaS", "GenAI content"],
    href: "https://okracompany.com",
    linkLabel: "okracompany.com",
  },
];

export const about = {
  heading: "Engineer by degree, builder by instinct.",
  photoCaption: "On the TEDx stage",
} as const;

export const connect = {
  heading: "Let's build something.",
  body: "Have an idea, a brand, a guest or a stage in mind? Reach out and I'll make sure it gets to the right desk.",
} as const;

export const contactPage = {
  heading: "Let's talk.",
  intro:
    "Tell me a little about yourself and what you have in mind. Every field is required, so I can get back to you properly.",
} as const;

export const topics = [
  {
    id: "podcast",
    value: "The Sagar Kathrotiya Show",
    label: "The Sagar Kathrotiya Show",
    hint: "Guest suggestion, sponsorship, collab with Sagar",
  },
  {
    id: "upsure",
    value: "UPSURE Media",
    label: "UPSURE Media",
    hint: "Branding, marketing, growth",
  },
  {
    id: "okra",
    value: "OKRA Tech Labs",
    label: "OKRA Tech Labs",
    hint: "AI products, AI automation",
  },
  {
    id: "other",
    value: "Speaker invite / Other",
    label: "Something else",
    hint: "Invite Sagar as a speaker, or other",
  },
];

// Where the contact form posts: the activated FormSubmit alias for
// contact@sagarkathrotiya.com. The token is used instead of the address so the
// endpoint itself carries no inbox (the address is still shown on the page, by
// design). Swap it for any endpoint that accepts JSON (Formspree, Web3Forms,
// your own route handler) and nothing else has to change; if the request fails
// the form falls back to opening the visitor's mail client.
export const formEndpoint =
  "https://formsubmit.co/ajax/12bc2c3339266cc7fea645b16f39b90a";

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
