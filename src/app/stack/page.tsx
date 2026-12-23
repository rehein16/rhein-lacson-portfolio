import type { Metadata } from "next";
import Link from "next/link";
import Footer from "@/components/Footer";
import ScrollEffects from "@/components/effects/ScrollEffects";
import { IT_SUPPORT, STACK, STACK_COUNT } from "@/data/stack";

export const metadata: Metadata = {
  title: "Stack — RL",
  description:
    "The languages, frameworks and tools Rhein Lacson works with, including React, Next.js, TypeScript, Laravel and PostgreSQL.",
  openGraph: {
    title: "Stack — Rhein Lacson",
    description: "The languages, frameworks and tools I work with.",
    images: [
      "https://rheinlacson.netlify.app/assets/images/rl-logo-transparent.png",
    ],
    type: "website",
  },
};

export default function StackPage() {
  return (
    <>
      <main id="main-content">
        <div className="page-hero">
          <div className="hero-dots" aria-hidden="true" />
          <div className="container page-hero-inner">
            <span className="eyebrow">{STACK_COUNT} languages, frameworks and tools</span>
            <h1 className="page-title">
              STACK<span style={{ color: "var(--blue-ll)" }}>.</span>
            </h1>
            <p className="page-subtitle">
              What I build with, and where I have used it.
            </p>
          </div>
        </div>
        <section className="section">
          <div className="container">
            <div className="offer-list">
              {[...STACK, IT_SUPPORT].map((group) => (
                <article key={group.title} className="offer reveal">
                  <h2>{group.title}</h2>
                  <div>
                    <ul className="stack-chips">
                      {group.items.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                    <p>{group.used}</p>
                  </div>
                </article>
              ))}
              <div className="offer-next reveal">
                <p>See these at work in my projects.</p>
                <Link href="/projects" className="btn-primary">
                  View Projects →
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer variant="c" />
      <ScrollEffects />
    </>
  );
}
