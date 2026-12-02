import Hero from "@/components/Hero";
import Ventures from "@/components/Ventures";
import Footer from "@/components/Footer";
import { profile, siteUrl, socials, ventures } from "@/lib/content";

// Tells Google (and anything else reading the page) who this is about.
const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: profile.role,
  description: profile.intro,
  url: siteUrl,
  email: `mailto:${profile.email}`,
  sameAs: socials.map((social) => social.href),
  worksFor: ventures.map((venture) => ({
    "@type": "Organization",
    name: venture.name,
    url: venture.href,
  })),
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
      />
      <main className="flex-1">
        <Hero />
        <Ventures />
      </main>
      <Footer />
    </>
  );
}
