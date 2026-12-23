import Link from "next/link";

type Variant = "a" | "b" | "c";

/* The original site used three slightly different footer copies. Kept as-is. */
const VARIANTS: Record<
  Variant,
  { heading: string; accent: string; desc: string }
> = {
  a: {
    heading: "Want to connect?",
    accent: "Let's talk.",
    desc: "Aspiring front-end web developer with IT support experience. 4th-year B.S. IT student at Holy Angel University, Philippines. Available for work.",
  },
  b: {
    heading: "Want to connect?",
    accent: "Let's talk.",
    desc: "Aspiring front-end web developer with IT support experience. 4th-year B.S. IT student at Holy Angel University, Philippines. Available for work.",
  },
  c: {
    heading: "Got a project?",
    accent: "Let's build.",
    desc: "IT Student & Front-End Developer at Holy Angel University, Philippines. Building fast, responsive, and purposeful web experiences.",
  },
};

export default function Footer({
  variant = "a",
  cta: showCta = true,
}: {
  variant?: Variant;
  /** Contact turns this off: the button would only lead back to itself. */
  cta?: boolean;
}) {
  const { desc, ...cta } = VARIANTS[variant];
  return (
    <footer>
      <div className="footer-main">
        <div className="container">
          {showCta && (
            <div className="footer-cta-row">
              <div className="footer-cta-left">
                <span className="footer-cta-eyebrow">Let's Connect</span>
                <h2 className="footer-cta-heading">
                  {cta.heading} <span>{cta.accent}</span>
                </h2>
              </div>
              <Link href="/contact" className="footer-cta-btn">
                Start a Conversation →
              </Link>
            </div>
          )}
          <div className="footer-links-row">
            <div>
              <div className="footer-brand-new">
                <img
                  loading="lazy"
                  decoding="async"
                  src="/assets/images/rl-logo-transparent.png"
                  alt="RL"
                  className="footer-logo-img"
                />{" "}
                <span className="footer-name">Rhein Lacson</span>
              </div>
              <p className="footer-desc">{desc}</p>
            </div>
            <div>
              <span className="footer-col-title">Navigate</span>
              <nav className="footer-nav" aria-label="Footer navigation">
                <Link href="/">Home</Link> <Link href="/about">About</Link>{" "}
                <Link href="/services">Services</Link>{" "}
                <Link href="/projects">Projects</Link>{" "}
                <Link href="/stack">Stack</Link>{" "}
                <Link href="/experience">Experience</Link>{" "}
                <Link href="/blog">Blog</Link>{" "}
                <Link href="/contact">Contact</Link>
              </nav>
            </div>
            <div className="footer-connect">
              <span className="footer-col-title">Connect</span>
              <div className="footer-socials">
                <a
                  href="https://github.com/rehein16"
                  target="_blank"
                  rel="noopener"
                  className="footer-social"
                >
                  GitHub
                </a>{" "}
                <a
                  href="https://www.linkedin.com/in/rheinel-fred-lacson-500388440/"
                  target="_blank"
                  rel="noopener"
                  className="footer-social"
                >
                  LinkedIn
                </a>{" "}
                <a
                  href="mailto:rfmlacson.16@gmail.com"
                  className="footer-social"
                >
                  rfmlacson.16@gmail.com
                </a>
              </div>
            </div>
          </div>
          <div className="footer-bottom-bar">
            <span className="footer-copy">
              © 2026 · All rights reserved. Built with purpose.
            </span>{" "}
            <span className="footer-tagline">
              "Continuous Improvement. Relentless."
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
