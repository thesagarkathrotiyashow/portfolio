import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Ventures from "@/components/Ventures";
import About from "@/components/About";
import Connect from "@/components/Connect";
import Footer from "@/components/Footer";
import { profile, seo, siteUrl, socials, ventures } from "@/lib/content";

// Tells Google (and anything else reading the page) who this is about.
// `sameAs` is the part that ties this domain to the real person: it lists the
// profiles Google already associates with the name.
const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: profile.role,
  description: seo.description,
  url: `${siteUrl}/`,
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
      <Nav />
      <main>
        <Hero />
        <Ventures />
        <About />
        <Connect />
      </main>
      <Footer />
    </>
  );
}
