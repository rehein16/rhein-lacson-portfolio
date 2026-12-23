"use client";

import { FormEvent, useEffect, useRef, useState } from "react";

const FORMSPREE_ID = "mykdnrjv";
const EMAIL = "rfmlacson.16@gmail.com";

type Status = { text: string; kind: "" | "error" | "success" };

export default function ContactForm() {
  const [status, setStatus] = useState<Status>({ text: "", kind: "" });
  const [sending, setSending] = useState(false);
  const clearTimer = useRef<ReturnType<typeof setTimeout> | undefined>(
    undefined,
  );

  useEffect(() => () => clearTimeout(clearTimer.current), []);

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const get = (id: string) =>
      (
        form.elements.namedItem(id) as
          HTMLInputElement | HTMLTextAreaElement | null
      )?.value.trim() ?? "";

    const first = get("firstNameInput");
    const last = get("lastNameInput");
    const email = get("emailInput");
    const subject = get("subjectInput");
    const message = get("msgInput");

    if (!first || !last || !email || !message) {
      const missing: string[] = [];
      if (!first) missing.push("First Name");
      if (!last) missing.push("Last Name");
      if (!email) missing.push("Email");
      if (!message) missing.push("Message");
      setStatus({ text: "⚠ Missing: " + missing.join(", "), kind: "error" });
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setStatus({
        text: "⚠ Please enter a valid email address.",
        kind: "error",
      });
      return;
    }

    setSending(true);
    setStatus({ text: "", kind: "" });
    try {
      const res = await fetch("https://formspree.io/f/" + FORMSPREE_ID, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: first + " " + last,
          email,
          subject: subject || "Portfolio Contact",
          message,
        }),
      });
      await res.json();
      if (res.ok) {
        setStatus({
          text: "✓ Message sent! I'll reply within 24 hours.",
          kind: "success",
        });
        form.reset();
      } else {
        setStatus({
          text: `⚠ Something went wrong. Please email ${EMAIL} directly.`,
          kind: "error",
        });
      }
    } catch {
      setStatus({
        text: `⚠ Network error. Please email ${EMAIL}`,
        kind: "error",
      });
    } finally {
      setSending(false);
      clearTimeout(clearTimer.current);
      clearTimer.current = setTimeout(
        () => setStatus({ text: "", kind: "" }),
        8000,
      );
    }
  };

  return (
    <form id="contactForm" noValidate onSubmit={onSubmit}>
      <div className="form-row" style={{ marginBottom: "14px" }}>
        <div className="form-group">
          <label className="form-label" htmlFor="firstNameInput">
            First Name *
          </label>{" "}
          <input
            className="form-input"
            type="text"
            id="firstNameInput"
            name="firstNameInput"
            autoComplete="given-name"
            placeholder="Juan"
            required
          />
        </div>
        <div className="form-group">
          <label className="form-label" htmlFor="lastNameInput">
            Last Name *
          </label>{" "}
          <input
            className="form-input"
            type="text"
            id="lastNameInput"
            name="lastNameInput"
            autoComplete="family-name"
            placeholder="dela Cruz"
            required
          />
        </div>
      </div>
      <div className="form-group" style={{ marginBottom: "14px" }}>
        <label className="form-label" htmlFor="emailInput">
          Email Address *
        </label>{" "}
        <input
          className="form-input"
          type="email"
          id="emailInput"
          name="emailInput"
          autoComplete="email"
          placeholder="juan@email.com"
          required
        />
      </div>
      <div className="form-group" style={{ marginBottom: "14px" }}>
        <label className="form-label" htmlFor="subjectInput">
          Subject
        </label>{" "}
        <input
          className="form-input"
          type="text"
          id="subjectInput"
          name="subjectInput"
          placeholder="Job Opportunity, Collaboration, General Question..."
        />
      </div>
      <div className="form-group" style={{ marginBottom: "20px" }}>
        <label className="form-label" htmlFor="msgInput">
          Message *
        </label>{" "}
        <textarea
          className="form-input form-textarea"
          id="msgInput"
          name="msgInput"
          placeholder="Tell me about your project or what you have in mind..."
          required
          style={{ minHeight: "140px" }}
        />
      </div>
      <div
        id="formStatus"
        className={"form-status" + (status.kind ? " " + status.kind : "")}
        role="status"
        aria-live="polite"
        style={{ marginBottom: "14px" }}
      >
        {status.text}
      </div>
      <button
        type="submit"
        className="btn-submit"
        disabled={sending}
        style={{
          width: "100%",
          justifyContent: "center",
          fontSize: "0.76rem",
          letterSpacing: "0.14em",
          padding: "16px",
        }}
      >
        {sending ? "SENDING..." : "SEND MESSAGE →"}
      </button>
      <p
        className="recaptcha-notice"
        style={{
          fontSize: "0.68rem",
          color: "var(--white-3)",
          lineHeight: "1.6",
          marginTop: "14px",
        }}
      >
        This site is protected by reCAPTCHA and the Google{" "}
        <a
          href="https://policies.google.com/privacy"
          target="_blank"
          rel="noopener"
          style={{ color: "var(--blue-ll)", textDecoration: "underline" }}
        >
          Privacy Policy
        </a>{" "}
        and{" "}
        <a
          href="https://policies.google.com/terms"
          target="_blank"
          rel="noopener"
          style={{ color: "var(--blue-ll)", textDecoration: "underline" }}
        >
          Terms of Service
        </a>{" "}
        apply.
      </p>
    </form>
  );
}
