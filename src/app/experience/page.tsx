import type { Metadata } from "next";
import Footer from "@/components/Footer";
import ScrollEffects from "@/components/effects/ScrollEffects";
import { css } from "@/styles/certifications";

export const metadata: Metadata = {
  title: "Experience & Credentials — RL",
  description:
    "Work experience, education and certificates of Rheinel Fred M. Lacson — Web Developer with IT support experience, graduating BSIT student at Holy Angel University, Philippines.",
  keywords: [
    "Rhein Lacson resume",
    "Rhein Lacson certifications",
    "web developer resume",
    "front-end developer resume",
    "IT support resume",
    "IT student Philippines",
  ],
  openGraph: {
    title: "Experience & Credentials — Rhein Lacson",
    description:
      "Web Developer with IT support experience. Work experience, education and 9 certificates.",
    images: [
      "https://rheinlacson.netlify.app/assets/images/rl-logo-transparent.png",
    ],
    type: "website",
  },
};

export default function ExperiencePage() {
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: css }} />
      <main id="main-content" className="exp-page">
        <div className="page-hero">
          <div className="hero-dots" aria-hidden="true" />
          <div className="container page-hero-inner">
            <span className="eyebrow">Resume and certificates</span>
            <h1 className="page-title">
              EXPERIENCE
              <br />
              <span style={{ color: "var(--blue-ll)" }}>&amp; CREDENTIALS.</span>
            </h1>
            <p className="page-subtitle">
              Where I have worked, what I am studying, and the certificates I
              have earned.
            </p>
            <div className="exp-actions">
              <a
                href="/assets/Resume-Rhein-Lacson.pdf"
                className="btn-primary"
                download="Resume-Rheinel-Lacson.pdf"
              >
                Download Resume PDF ↓
              </a>
              <a href="#credentials" className="btn-ghost">
                See 9 Certificates
              </a>
            </div>
          </div>
        </div>
        <section className="section">
          <div className="container">
            <p className="exp-summary reveal">
                Graduating BSIT student majoring in Web Development at Holy Angel
                University who builds web applications with React, Next.js,
                Vue.js and Laravel, and is also knowledgeable in IT support,
                including troubleshooting, system setup and helping end users.
            </p>
            <div className="resume-layout">
              <div>
                <h2 className="resume-col-title">Experience</h2>
                <div className="timeline">
                  <div className="tl-item">
                    <div className="tl-dot" />
                    <div>
                      <p className="tl-period">Jul 2026 — Oct 2026</p>
                      <p className="tl-title">IT Support Intern (OJT)</p>
                      <p className="tl-place">Clark Outsourcing</p>
                      <ul className="tl-list">
                        <li>Completed 486 OJT hours handling employee IT support tickets, resolving internet and connectivity issues, monitor, webcam and headset faults, and installing applications and correcting system settings for employees.</li>
                        <li>Diagnosed connectivity problems using command-prompt network checks and managed Wi-Fi voucher issuance, tracking voucher inventory in the company's ledger system.</li>
                        <li>Set up workstations and onboarded new employees with minimal supervision; performed routine PC maintenance, including file backups, cleaning and reformatting units, and crimping LAN cables.</li>
                      </ul>
                    </div>
                  </div>
                  <div className="tl-item">
                    <div className="tl-dot" />
                    <div>
                      <p className="tl-period">Dec 2024 — May 2026</p>
                      <p className="tl-title">Student Aide</p>
                      <p className="tl-place">Holy Angel University · Athletic Library, ITSS, OIA</p>
                      <ul className="tl-list">
                        <li>Athletic Library: assisted the supervisor in handling student requests and the borrowing of sports supplies and equipment.</li>
                        <li>ITSS: supported technical and troubleshooting concerns, including Campus++/Student Portal, Office 365/MS Teams and Canvas support.</li>
                        <li>Office of International Affairs: guided foreign students through admission requirements, orientation and campus integration.</li>
                      </ul>
                    </div>
                  </div>
                </div>
                <h2 className="resume-col-title" style={{ marginTop: "40px" }}>
                  Capstone Project
                </h2>
                <div className="timeline">
                  <div className="tl-item">
                    <div className="tl-dot" />
                    <div>
                      <p className="tl-period">Group Project</p>
                      <p className="tl-title">AI-Powered Photo Studio Management and Online Booking System</p>
                      <p className="tl-place">Big Space Studio</p>
                      <ul className="tl-list">
                        <li>Group capstone: online booking and studio management system with AI customer assistance for a photo studio.</li>
                        <li>Responsible for the research gap and existing-systems analysis, the RAD methodology and diagram, and the functional requirements for reporting and AI assistance.</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
              <div>
                <h2 className="resume-col-title">
                  Education
                </h2>
                <div className="timeline">
                  <div className="tl-item">
                    <div className="tl-dot" />
                    <div>
                      <p className="tl-period">Expected 2027</p>
                      <p className="tl-title">Bachelor of Science in Information Technology</p>
                      <p className="tl-place">Holy Angel University · Angeles City</p>
                      <ul className="tl-list">
                        <li>Major in Web Development · School of Computing</li>
                        <li>Dean’s Lister, 2023 – present</li>
                        <li>Relevant coursework: Data Structures &amp; Algorithms, Software Engineering, Information Management</li>
                      </ul>
                    </div>
                  </div>
                </div>
                <h2 className="resume-col-title" style={{ marginTop: "28px" }}>
                  Soft Skills
                </h2>
                <div className="soft-skills-grid reveal">
                  <div className="soft-skill-card">
                    <span className="soft-skill-icon">⚡</span>{" "}
                    <span className="soft-skill-label">Problem Solving</span>
                  </div>
                  <div className="soft-skill-card">
                    <span className="soft-skill-icon">🔍</span>{" "}
                    <span className="soft-skill-label">
                      Attention to Detail
                    </span>
                  </div>
                  <div className="soft-skill-card">
                    <span className="soft-skill-icon">📈</span>{" "}
                    <span className="soft-skill-label">
                      Continuous Learning
                    </span>
                  </div>
                  <div className="soft-skill-card">
                    <span className="soft-skill-icon">🤝</span>{" "}
                    <span className="soft-skill-label">Team Collaboration</span>
                  </div>
                  <div className="soft-skill-card">
                    <span className="soft-skill-icon">⏱</span>{" "}
                    <span className="soft-skill-label">Time Management</span>
                  </div>
                  <div className="soft-skill-card">
                    <span className="soft-skill-icon">🔄</span>{" "}
                    <span className="soft-skill-label">Adaptability</span>
                  </div>
                  <div className="soft-skill-card">
                    <span className="soft-skill-icon">💡</span>{" "}
                    <span className="soft-skill-label">Creative Thinking</span>
                  </div>
                </div>
                <h2 className="resume-col-title" style={{ marginTop: "28px" }}>
                  Languages
                </h2>
                <div className="lang-cards reveal">
                  <div className="lang-card">
                    <div className="lang-card-top">
                      <span className="lang-flag">🇵🇭</span>
                      <div>
                        <span className="lang-name">Tagalog</span>{" "}
                        <span className="lang-level native">
                          Native · Primary
                        </span>
                      </div>
                    </div>
                    <div className="lang-bar-track">
                      <div
                        className="lang-bar-fill"
                        style={{ width: "100%", background: "var(--blue-ll)" }}
                      />
                    </div>
                  </div>
                  <div className="lang-card">
                    <div className="lang-card-top">
                      <span className="lang-flag">🗣</span>
                      <div>
                        <span className="lang-name">Kapampangan</span>{" "}
                        <span className="lang-level native">
                          Native · Regional Dialect
                        </span>
                      </div>
                    </div>
                    <div className="lang-bar-track">
                      <div
                        className="lang-bar-fill"
                        style={{ width: "100%", background: "#0ACF83" }}
                      />
                    </div>
                  </div>
                  <div className="lang-card">
                    <div className="lang-card-top">
                      <span className="lang-flag">🇬🇧</span>
                      <div>
                        <span className="lang-name">English</span>{" "}
                        <span className="lang-level professional">
                          Fluent · Professional
                        </span>
                      </div>
                    </div>
                    <div className="lang-bar-track">
                      <div
                        className="lang-bar-fill"
                        style={{ width: "85%", background: "var(--blue)" }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="section section-alt" id="credentials">
          <div className="container">
            <span className="eyebrow reveal">Certificates</span>
            <h2 className="section-title reveal">CREDENTIALS</h2>
            <div className="cert-stats-bar">
              <div className="cert-stat">
                <span className="cert-stat-num">9</span>
                <span className="cert-stat-label">Credentials</span>
              </div>
              <div className="cert-stat">
                <span className="cert-stat-num">4</span>
                <span className="cert-stat-label">Issuers</span>
              </div>
              <div className="cert-stat">
                <span className="cert-stat-num">4</span>
                <span className="cert-stat-label">Disciplines</span>
              </div>
              <div className="cert-stat">
                <span className="cert-stat-num">2026</span>
                <span className="cert-stat-label">Latest</span>
              </div>
            </div>
            <div className="cert-issuer-section reveal">
              <div className="cert-issuer-header fcc-hdr">
                <div className="cert-issuer-left">
                  <div className="cert-issuer-badge badge-fcc">🏅</div>
                  <div>
                    <span className="cert-issuer-name">freeCodeCamp</span>{" "}
                    <span className="cert-issuer-sub">
                      Open-source coding education
                    </span>
                  </div>
                </div>
                <div className="cert-issuer-right">
                  <span className="cert-issuer-count">2 Credentials</span>
                </div>
              </div>
              <div className="cert-card-list">
                <div className="cert-card-row cols-2">
                  <a
                    href="https://www.freecodecamp.org/certification/rheinlacson/back-end-development-and-apis"
                    target="_blank"
                    rel="noopener"
                    className="cert-card-v2 fcc"
                  >
                    <div className="cert-card-top">
                      <span className="cert-card-icon-v2">⚙️</span>
                      <span className="cert-card-num">01</span>
                    </div>
                    <span className="cert-card-category cat-dev">
                      Development
                    </span>
                    <p className="cert-card-title-v2">
                      Back End Development &amp; APIs
                    </p>
                    <p className="cert-card-desc">
                      Server-side logic, Node.js, Express, and RESTful API
                      design and integration.
                    </p>
                    <div className="cert-card-footer">
                      <span className="cert-card-year">2026</span>
                      <span className="cert-card-verify">Verify ↗</span>
                    </div>
                  </a>{" "}
                  <a
                    href="https://www.freecodecamp.org/certification/rheinlacson/javascript-algorithms-and-data-structures"
                    target="_blank"
                    rel="noopener"
                    className="cert-card-v2 fcc"
                  >
                    <div className="cert-card-top">
                      <span className="cert-card-icon-v2">📜</span>
                      <span className="cert-card-num">02</span>
                    </div>
                    <span className="cert-card-category cat-dev">
                      Development
                    </span>
                    <p className="cert-card-title-v2">
                      JavaScript Algorithms &amp; Data Structures
                    </p>
                    <p className="cert-card-desc">
                      ES6+, algorithms, data structures, and functional
                      programming patterns.
                    </p>
                    <div className="cert-card-footer">
                      <span className="cert-card-year">2026</span>
                      <span className="cert-card-verify">Verify ↗</span>
                    </div>
                  </a>
                </div>
              </div>
            </div>
            <div className="cert-issuer-section reveal">
              <div className="cert-issuer-header hub-hdr">
                <div className="cert-issuer-left">
                  <div className="cert-issuer-badge badge-hub">📣</div>
                  <div>
                    <span className="cert-issuer-name">HubSpot Academy</span>{" "}
                    <span className="cert-issuer-sub">
                      SEO &amp; growth education
                    </span>
                  </div>
                </div>
                <div className="cert-issuer-right">
                  <span className="cert-issuer-count">2 Credentials</span>
                </div>
              </div>
              <div className="cert-card-list">
                <div className="cert-card-row cols-2">
                  <a
                    href="https://app-na2.hubspot.com/academy/achievements/4v779zl2/en/1/rheinel-fred-lacson/seo"
                    target="_blank"
                    rel="noopener"
                    className="cert-card-v2 hub"
                  >
                    <div className="cert-card-top">
                      <span className="cert-card-icon-v2">🔍</span>
                      <span className="cert-card-num">01</span>
                    </div>
                    <span className="cert-card-category cat-seo">SEO</span>
                    <p className="cert-card-title-v2">SEO</p>
                    <p className="cert-card-desc">
                      On-page SEO, keyword research, link building, and
                      technical optimization fundamentals.
                    </p>
                    <div className="cert-card-footer">
                      <span className="cert-card-year">2026</span>
                      <span className="cert-card-verify">Verify ↗</span>
                    </div>
                  </a>{" "}
                  <a
                    href="https://app-na2.hubspot.com/academy/achievements/v2gbdzhp/en/1/rheinel-fred-lacson/seo-ii"
                    target="_blank"
                    rel="noopener"
                    className="cert-card-v2 hub"
                  >
                    <div className="cert-card-top">
                      <span className="cert-card-icon-v2">🔎</span>
                      <span className="cert-card-num">02</span>
                    </div>
                    <span className="cert-card-category cat-seo">SEO</span>
                    <p className="cert-card-title-v2">SEO II</p>
                    <p className="cert-card-desc">
                      Advanced SEO strategies, technical audits, schema markup,
                      and search performance.
                    </p>
                    <div className="cert-card-footer">
                      <span className="cert-card-year">2026</span>
                      <span className="cert-card-verify">Verify ↗</span>
                    </div>
                  </a>
                </div>
              </div>
            </div>
            <div className="cert-issuer-section reveal">
              <div className="cert-issuer-header sim-hdr">
                <div className="cert-issuer-left">
                  <div className="cert-issuer-badge badge-sim">🎓</div>
                  <div>
                    <span className="cert-issuer-name">Simplilearn</span>{" "}
                    <span className="cert-issuer-sub">
                      Professional skills &amp; tech training
                    </span>
                  </div>
                </div>
                <div className="cert-issuer-right">
                  <span className="cert-issuer-count">3 Credentials</span>
                </div>
              </div>
              <div className="cert-card-list">
                <div className="cert-card-row cols-3">
                  <a
                    href="https://www.simplilearn.com/skillup-certificate-landing?token=eyJjb3Vyc2VfaWQiOiIxOTY4IiwiY2VydGlmaWNhdGVfdXJsIjoiaHR0cHM6XC9cL2NlcnRpZmljYXRlcy5zaW1wbGljZG4ubmV0XC9zaGFyZVwvNzg5NzI5OF84MDU2Nzg5MTczOTQ1ODE5Mzc5OC5wbmciLCJ1c2VybmFtZSI6IkxhY3NvbiwgUmhlaW5lbCBGcmVkIE0uIn0%3D&amp;referrer=https%3A%2F%2Flms.simplilearn.com%2Fcourses%2F4587%2FIntroduction-to-PHP%2Fcertificate%2Fdownload-skillup&amp;%24web_only=true"
                    target="_blank"
                    rel="noopener"
                    className="cert-card-v2 sim"
                  >
                    <div className="cert-card-top">
                      <span className="cert-card-icon-v2">🐘</span>
                      <span className="cert-card-num">01</span>
                    </div>
                    <span className="cert-card-category cat-dev">
                      Development
                    </span>
                    <p className="cert-card-title-v2">Introduction to PHP</p>
                    <p className="cert-card-desc">
                      PHP scripting fundamentals, server-side development, and
                      form handling basics.
                    </p>
                    <div className="cert-card-footer">
                      <span className="cert-card-year">2025</span>
                      <span className="cert-card-verify">Verify ↗</span>
                    </div>
                  </a>{" "}
                  <a
                    href="https://www.simplilearn.com/skillup-certificate-landing?token=eyJjb3Vyc2VfaWQiOiIxNzgwIiwiY2VydGlmaWNhdGVfdXJsIjoiaHR0cHM6XC9cL2NlcnRpZmljYXRlcy5zaW1wbGljZG4ubmV0XC9zaGFyZVwvODcwNDQwNl84MDU2Nzg5MTc1Mzc5MTA4NjY2OS5wbmciLCJ1c2VybmFtZSI6IkxhY3NvbiwgUmhlaW5lbCBGcmVkIE0uIn0%3D&amp;referrer=https%3A%2F%2Flms.simplilearn.com%2Fcourses%2F4299%2FDesign%2520Thinking%2520for%2520Beginners%2Fcertificate%2Fdownload-skillup&amp;%24web_only=true"
                    target="_blank"
                    rel="noopener"
                    className="cert-card-v2 sim"
                  >
                    <div className="cert-card-top">
                      <span className="cert-card-icon-v2">💡</span>
                      <span className="cert-card-num">02</span>
                    </div>
                    <span className="cert-card-category cat-des">Design</span>
                    <p className="cert-card-title-v2">
                      Design Thinking for Beginners
                    </p>
                    <p className="cert-card-desc">
                      Human-centered design, empathy mapping, ideation, and
                      rapid prototyping methods.
                    </p>
                    <div className="cert-card-footer">
                      <span className="cert-card-year">2025</span>
                      <span className="cert-card-verify">Verify ↗</span>
                    </div>
                  </a>{" "}
                  <a
                    href="https://www.simplilearn.com/skillup-certificate-landing?token=eyJjb3Vyc2VfaWQiOiIzMjM3IiwiY2VydGlmaWNhdGVfdXJsIjoiaHR0cHM6XC9cL2NlcnRpZmljYXRlcy5zaW1wbGljZG4ubmV0XC9zaGFyZVwvODkwODEwMl85Mjk3NTk5MTc1NjkxMTg0MjA4OC5wbmciLCJ1c2VybmFtZSI6IkxhY3NvbiwgUmhlaW5lbCBGcmVkIE0uIn0%3D&amp;referrer=https%3A%2F%2Flms.simplilearn.com%2Fcourses%2F6024%2FWebsite-UI%252FUX-Designing-using-ChatGPT-%3A-Become-a-UI-UX-designer%2Fcertificate%2Fdownload-skillup&amp;%24web_only=true"
                    target="_blank"
                    rel="noopener"
                    className="cert-card-v2 sim"
                  >
                    <div className="cert-card-top">
                      <span className="cert-card-icon-v2">🤖</span>
                      <span className="cert-card-num">03</span>
                    </div>
                    <span className="cert-card-category cat-ai">
                      AI · Design
                    </span>
                    <p className="cert-card-title-v2">
                      Website UI/UX Designing using ChatGPT
                    </p>
                    <p className="cert-card-desc">
                      AI-assisted design workflows, prompting for UI/UX, and
                      rapid prototype iteration.
                    </p>
                    <div className="cert-card-footer">
                      <span className="cert-card-year">2025</span>
                      <span className="cert-card-verify">Verify ↗</span>
                    </div>
                  </a>
                </div>
              </div>
            </div>
            <div className="cert-issuer-section reveal">
              <div className="cert-issuer-header ibm-hdr">
                <div className="cert-issuer-left">
                  <div className="cert-issuer-badge badge-ibm">🧠</div>
                  <div>
                    <span className="cert-issuer-name">IBM SkillsBuild</span>{" "}
                    <span className="cert-issuer-sub">
                      AI &amp; technology skills training
                    </span>
                  </div>
                </div>
                <div className="cert-issuer-right">
                  <span className="cert-issuer-count">2 Credentials</span>
                </div>
              </div>
              <div className="cert-card-list">
                <div className="cert-card-row cols-2">
                  <a
                    href="https://www.credly.com/go/1CZ0Obfm"
                    target="_blank"
                    rel="noopener"
                    className="cert-card-v2 ibm"
                  >
                    <div className="cert-card-top">
                      <span className="cert-card-icon-v2">🎖️</span>
                      <span className="cert-card-num">01</span>
                    </div>
                    <span className="cert-card-category cat-ai">AI</span>
                    <p className="cert-card-title-v2">AI Literacy</p>
                    <p className="cert-card-desc">
                      How AI works, its benefits and risks, AI ethics, and where AI is used
                      in everyday life and work.
                    </p>
                    <div className="cert-card-footer">
                      <span className="cert-card-year">2026</span>
                      <span className="cert-card-verify">Verify ↗</span>
                    </div>
                  </a>{" "}
                  <a
                    href="/assets/certificates/crafting-precision-prompts-ibm.png"
                    target="_blank"
                    rel="noopener"
                    className="cert-card-v2 ibm"
                  >
                    <div className="cert-card-top">
                      <span className="cert-card-icon-v2">💬</span>
                      <span className="cert-card-num">02</span>
                    </div>
                    <span className="cert-card-category cat-ai">AI</span>
                    <p className="cert-card-title-v2">Crafting Precision Prompts with Generative AI</p>
                    <p className="cert-card-desc">
                      IBM SkillsBuild course on writing prompts for generative AI.
                    </p>
                    <div className="cert-card-footer">
                      <span className="cert-card-year">2026</span>
                      <span className="cert-card-verify">View certificate ↗</span>
                    </div>
                  </a>
                </div>
              </div>
            </div>
            <div className="resume-download-block reveal">
              <p>Download a full PDF copy of my resume</p>
              <a
                href="/assets/Resume-Rhein-Lacson.pdf"
                className="btn-primary"
                target="_blank"
                rel="noopener"
                download="Resume-Rheinel-Lacson.pdf"
              >
                Download Resume PDF ↓
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer variant="b" />
      <ScrollEffects />
    </>
  );
}
