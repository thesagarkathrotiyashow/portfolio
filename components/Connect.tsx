"use client";

import Link from "next/link";
import { useState } from "react";
import { connect, profile, socials } from "@/lib/content";
import { ArrowIcon, MailIcon, SocialIcon } from "@/components/icons";

export default function Connect() {
  const [copyLabel, setCopyLabel] = useState("Copy");

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopyLabel("Copied");
    } catch {
      setCopyLabel("Select it");
    }
    setTimeout(() => setCopyLabel("Copy"), 1800);
  }

  return (
    <section className="band connect" id="connect">
      <div className="wrap">
        <h2>{connect.heading}</h2>
        <div>
          <p>{connect.body}</p>

          <div className="mail">
            <i>
              <MailIcon />
            </i>
            <div>
              <small>Email</small>
              <a href={`mailto:${profile.email}`}>{profile.email}</a>
            </div>
            <button type="button" onClick={copyEmail}>
              {copyLabel}
            </button>
          </div>

          <div className="socials">
            {socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
              >
                <SocialIcon label={social.label} />
              </a>
            ))}
          </div>

          <Link className="btn dark" href="/work-with-me">
            Work with me
            <ArrowIcon />
          </Link>
        </div>
      </div>
    </section>
  );
}
