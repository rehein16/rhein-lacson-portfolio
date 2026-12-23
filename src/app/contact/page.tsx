import type { Metadata } from "next";
import Footer from "@/components/Footer";
import ScrollEffects from "@/components/effects/ScrollEffects";
import { css } from "@/styles/contact";
import ContactForm from "@/components/ContactForm";
import { ICONS } from "@/components/icons";

export const metadata: Metadata = {
  title: "Contact — RL",
  description:
    "Get in touch with Rhein Lacson — Web Developer with IT support experience. Available for work, freelance, and collaboration opportunities.",
  keywords: [
    "contact Rhein Lacson",
    "aspiring front-end developer",
    "web developer Philippines",
    "IT support Philippines",
    "IT student Holy Angel University",
  ],
  openGraph: {
    title: "Contact — Rhein Lacson",
    description:
      "Available for work and open to collaboration. Get in touch with Rhein Lacson.",
    images: [
      "https://rheinlacson.netlify.app/assets/images/rl-logo-transparent.png",
    ],
    type: "website",
  },
};

const CHANNELS = [
  {
    label: "Email",
    value: "rfmlacson.16@gmail.com",
    href: "mailto:rfmlacson.16@gmail.com",
    icon: ICONS.mail,
  },
  {
    label: "LinkedIn",
    value: "Rheinel Fred Lacson",
    href: "https://www.linkedin.com/in/rheinel-fred-lacson-500388440/",
    icon: ICONS.linkedin,
  },
  {
    label: "GitHub",
    value: "github.com/rehein16",
    href: "https://github.com/rehein16",
    icon: ICONS.github,
  },
  { label: "Location", value: "Magalang, Pampanga", icon: ICONS.pin },
];

const HELP = [
  "Web Design & Development",
  "UI/UX Design (Figma)",
  "Front-End Development",
  "Responsive & Accessible Sites",
  "Video, Reel & Ad Editing",
  "IT Support (Hardware & Software)",
  "SEO & Digital Marketing",
];

export default function ContactPage() {
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: css }} />
      <main id="main-content">
        <section className="contact-hero">
          <div className="hero-dots" aria-hidden="true" />
          <div className="container contact-hero-inner">
            <div className="contact-hero-left">
              <span className="contact-hero-eyebrow">Contact</span>
              <h1 className="contact-hero-title">
                LET'S
                <br />
                <span className="line2">BUILD</span>
                <br />
                SOMETHING<span className="accent">.</span>
              </h1>
              <span className="contact-avail">
                <span className="avail-dot" aria-hidden="true" /> Available for
                Work &amp; Open to Collaboration{" "}
              </span>
            </div>
            <div className="contact-hero-right">
              <p className="contact-hero-sub">
                Have a project, a question, or just want to connect? Drop me a
                message — I read every one.
              </p>
            </div>
          </div>
        </section>
        <div className="contact-main">
          <div className="container">
            <div className="contact-grid">
              <div className="form-card reveal">
                <h2 className="form-card-title">SEND A MESSAGE</h2>
                <p className="form-card-sub">
                  Fill out the form below and I'll get back to you within 24
                  hours.
                </p>
                <ContactForm />
              </div>
              <div className="contact-left-col reveal">
                <h2 className="ch-label">Other ways to reach me</h2>
                <div className="ch-list">
                  {CHANNELS.map(({ label, value, href, icon }) => {
                    const body = (
                      <>
                        <span className="ch-icon">{icon}</span>
                        <span className="ch-info">
                          <span className="ch-type">{label}</span>
                          <span className="ch-val">{value}</span>
                        </span>
                      </>
                    );
                    if (!href)
                      return (
                        <div className="ch-card" key={label}>
                          {body}
                        </div>
                      );
                    const web = href.startsWith("http");
                    return (
                      <a
                        key={label}
                        href={href}
                        className="ch-card"
                        target={web ? "_blank" : undefined}
                        rel={web ? "noopener" : undefined}
                      >
                        {body}
                        <span className="ch-arr" aria-hidden="true">
                          →
                        </span>
                      </a>
                    );
                  })}
                </div>
                <h2 className="ch-label">What I can help with</h2>
                <ul className="help-list">
                  {HELP.map((item) => (
                    <li className="help-item" key={item}>
                      <span aria-hidden="true">→</span> {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer variant="b" cta={false} />
      <ScrollEffects />
    </>
  );
}
