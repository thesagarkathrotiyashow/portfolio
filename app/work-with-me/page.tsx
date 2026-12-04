import type { Metadata } from "next";
import Link from "next/link";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import ContactForm from "@/components/ContactForm";
import { contactPage, profile } from "@/lib/content";

export const metadata: Metadata = {
  title: `Work with ${profile.name}`,
  description: `Get in touch with ${profile.name} about the podcast, UPSURE Media, OKRA Tech Labs or a speaking invitation.`,
  alternates: { canonical: "/work-with-me" },
};

export default function WorkWithMe() {
  return (
    <>
      <Nav />
      <main className="band formpage">
        <div className="wrap">
          <Link className="back" href="/">
            &larr; Back to home
          </Link>
          <h1>{contactPage.heading}</h1>
          <p className="intro">{contactPage.intro}</p>
          <ContactForm />
        </div>
      </main>
      <Footer />
    </>
  );
}
