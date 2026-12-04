"use client";

import { useState } from "react";
import Link from "next/link";
import { formEndpoint, profile, topics } from "@/lib/content";
import { ArrowIcon, CheckIcon } from "@/components/icons";

type Field = "name" | "email" | "phone" | "company" | "message";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function ContactForm() {
  const [values, setValues] = useState<Record<Field, string>>({
    name: "",
    email: "",
    phone: "",
    company: "",
    message: "",
  });
  const [topic, setTopic] = useState(topics[0].value);
  const [bad, setBad] = useState<Partial<Record<Field, boolean>>>({});
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState<{ title: string; text: string } | null>(null);

  const set = (field: Field) => (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setValues((current) => ({ ...current, [field]: event.target.value }));
    setBad((current) => ({ ...current, [field]: false }));
  };

  function validate() {
    const next: Partial<Record<Field, boolean>> = {
      name: !values.name.trim(),
      email: !emailPattern.test(values.email.trim()),
      phone: values.phone.replace(/\D/g, "").length < 10,
      company: !values.company.trim(),
      message: values.message.trim().length < 3,
    };
    setBad(next);
    return !Object.values(next).some(Boolean);
  }

  function mailtoFallback() {
    const subject = `Reaching out for ${topic} | ${values.name}, ${values.company}`;
    const body = [
      `Reaching out for: ${topic}`,
      `Name: ${values.name}`,
      `Email: ${values.email}`,
      `Mobile: ${values.phone}`,
      `Company: ${values.company}`,
      "",
      values.message,
    ].join("\n");
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!validate()) {
      document.querySelector<HTMLElement>(".f.bad input, .f.bad textarea")?.focus();
      return;
    }

    setSending(true);
    try {
      const response = await fetch(formEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          _subject: `Reaching out for ${topic} | ${values.name}, ${values.company}`,
          _template: "table",
          "Reaching out for": topic,
          Name: values.name,
          Email: values.email,
          Mobile: values.phone,
          Company: values.company,
          Message: values.message,
        }),
      });
      if (!response.ok) throw new Error(String(response.status));
      setSent({
        title: "Message sent",
        text: `Thanks, ${values.name}. Your message has reached Sagar.`,
      });
    } catch {
      // The relay is unreachable: hand the message to the visitor's mail client
      // rather than losing it.
      mailtoFallback();
      setSent({
        title: "Almost there",
        text: `Your email app should open with the message ready. If it does not, write to ${profile.email}.`,
      });
    } finally {
      setSending(false);
    }
  }

  if (sent) {
    return (
      <form onSubmit={(event) => event.preventDefault()}>
        <div className="done" role="status">
          <div className="tick">
            <CheckIcon />
          </div>
          <h3>{sent.title}</h3>
          <p>{sent.text}</p>
          <Link className="btn light" href="/">
            Back to home
          </Link>
        </div>
      </form>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <fieldset>
        <legend>You&rsquo;re reaching out to Sagar for</legend>
        <div className="opts">
          {topics.map((option) => (
            <label className="opt" key={option.id}>
              <input
                type="radio"
                name="topic"
                value={option.value}
                checked={topic === option.value}
                onChange={() => setTopic(option.value)}
              />
              <span>
                <b>{option.label}</b>
                <small>{option.hint}</small>
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <div className="row">
        <div className={`f${bad.name ? " bad" : ""}`}>
          <label htmlFor="name">
            Your name <span className="req">*</span>
          </label>
          <input id="name" type="text" autoComplete="name" value={values.name} onChange={set("name")} />
          <div className="err">Please add your name.</div>
        </div>
        <div className={`f${bad.email ? " bad" : ""}`}>
          <label htmlFor="email">
            Email <span className="req">*</span>
          </label>
          <input id="email" type="email" autoComplete="email" value={values.email} onChange={set("email")} />
          <div className="err">Please add a valid email.</div>
        </div>
      </div>

      <div className="row">
        <div className={`f${bad.phone ? " bad" : ""}`}>
          <label htmlFor="phone">
            Mobile number <span className="req">*</span>
          </label>
          <input
            id="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            value={values.phone}
            onChange={set("phone")}
          />
          <div className="err">Please add a valid mobile number.</div>
        </div>
        <div className={`f${bad.company ? " bad" : ""}`}>
          <label htmlFor="company">
            Company name <span className="req">*</span>
          </label>
          <input
            id="company"
            type="text"
            autoComplete="organization"
            value={values.company}
            onChange={set("company")}
          />
          <div className="err">Please add your company name.</div>
        </div>
      </div>

      <div className={`f${bad.message ? " bad" : ""}`}>
        <label htmlFor="msg">
          Why are you reaching out? <span className="req">*</span>
        </label>
        <textarea id="msg" value={values.message} onChange={set("message")} />
        <div className="err">Please write a short message.</div>
      </div>

      <button className="btn dark" type="submit" disabled={sending}>
        {sending ? "Sending…" : "Send message"}
        {sending ? null : <ArrowIcon />}
      </button>
    </form>
  );
}
