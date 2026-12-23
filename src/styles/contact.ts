/* Styles that only apply to the contact page (moved from the <style> block in contact.html). */
export const css = String.raw`
    /* ── BASE STYLES ───────────────────────────────────────── */
    .contact-hero {
      display: flex; align-items: center;
      padding: 130px 0 48px; position: relative; overflow: hidden;
      border-bottom: 1px solid var(--border);
    }
    .contact-hero .hero-dots { opacity: 0.4; }
    .contact-hero-inner {
      position: relative; z-index: 2; width: 100%;
      display: grid; grid-template-columns: 1fr 1fr;
      gap: 60px; align-items: center;
    }
    .contact-hero-eyebrow {
      font-family: var(--ff-mono); font-size: 0.75rem;
      letter-spacing: 0.2em; color: var(--blue-ll); text-transform: uppercase;
      display: block; margin-bottom: 16px;
      animation: fadeUp 0.7s ease 0.1s both;
    }
    .contact-hero-title {
      font-family: var(--ff-display);
      font-size: clamp(4rem, 9vw, 8rem);
      font-weight: 400; line-height: 0.88; color: var(--white);
      letter-spacing: 0.02em; animation: fadeUp 0.7s ease 0.2s both;
      margin-bottom: 24px;
    }
    .contact-hero-title .line2 { color: var(--blue-ll); }
    .contact-hero-right { animation: fadeUp 0.7s ease 0.3s both; }
    .contact-hero-sub { font-size: 1.05rem; color: var(--white-2); line-height: 1.7; }
    .contact-avail {
      display: inline-flex; align-items: center; gap: 8px;
      font-family: var(--ff-mono); font-size: 0.75rem;
      color: #4ade80; letter-spacing: 0.12em; text-transform: uppercase;
      background: rgba(74,222,128,0.06); border: 1px solid rgba(74,222,128,0.2);
      padding: 7px 16px; border-radius: 100px;
      animation: fadeUp 0.7s ease 0.45s both;
    }
    .avail-dot {
      width: 6px; height: 6px; border-radius: 50%;
      background: #4ade80; box-shadow: 0 0 6px #4ade80;
      animation: blink 2s ease-in-out infinite;
    }
    .contact-main { padding: 48px 0 80px; }
    .contact-grid {
      display: grid; grid-template-columns: minmax(280px, 400px) 1fr;
      gap: 48px; align-items: start;
    }
    .contact-left-col { display: flex; flex-direction: column; }
    .ch-label {
      font-family: var(--ff-mono); font-size: 0.75rem;
      letter-spacing: 0.14em; text-transform: uppercase;
      color: var(--blue-ll); margin-bottom: 18px; display: block;
    }
    .ch-list { display: flex; flex-direction: column; gap: 10px; margin-bottom: 28px; }
    .ch-card {
      display: flex; align-items: center; gap: 16px;
      padding: 15px 18px; background: var(--black-3);
      border: 1px solid var(--border); border-radius: 8px;
      transition: border-color 0.2s, background 0.2s, transform 0.2s;
      text-decoration: none;
    }
    .ch-card:hover { border-color: var(--border-hi); background: var(--black-4); transform: translateX(4px); }
    .ch-icon {
      width: 40px; height: 40px; border-radius: 8px;
      background: var(--black-4); border: 1px solid var(--border);
      display: flex; align-items: center; justify-content: center;
      color: var(--blue-ll); flex-shrink: 0; transition: border-color 0.2s;
    }
    .ch-icon svg { width: 20px; height: 20px; }
    .ch-card:hover .ch-icon { border-color: var(--border-hi); }
    .ch-info { flex: 1; min-width: 0; }
    .ch-type { display: block; font-family: var(--ff-mono); font-size: 0.72rem; color: var(--white-3); letter-spacing: 0.1em; text-transform: uppercase; margin-bottom: 3px; }
    .ch-val { display: block; font-size: 0.95rem; color: var(--white-2); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .ch-arr { font-family: var(--ff-mono); font-size: 0.7rem; color: var(--white-3); flex-shrink: 0; transition: color 0.2s, transform 0.2s; }
    .ch-card:hover .ch-arr { color: var(--blue-ll); transform: translateX(3px); }
    .help-list { display: flex; flex-direction: column; gap: 8px; }
    .help-item { display: flex; align-items: center; gap: 10px; font-size: 0.95rem; color: var(--white-2); }
    .help-item span { color: var(--blue-ll); font-size: 0.7rem; }
    .form-card {
      background: var(--black-3); border: 1px solid var(--border);
      border-radius: 12px; padding: 36px;
    }
    .form-card-title { font-family: var(--ff-display); font-size: 2rem; color: var(--white); margin-bottom: 6px; }
    .form-card-sub { font-size: 0.95rem; color: var(--white-2); margin-bottom: 24px; line-height: 1.6; }
    .form-row { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 14px; }
    .form-row .form-input { width: 100%; min-width: 0; }

    /* the form is first in the page, so phones reach it first; wide screens keep it on the right */
    @media (min-width: 1025px) {
      .form-card { grid-column: 2; grid-row: 1; }
      .contact-left-col { grid-column: 1; grid-row: 1; }
    }

    /* ── RESPONSIVE (always AFTER base styles) ─────────────── */
    @media (max-width: 1024px) {
      .contact-hero-inner { grid-template-columns: 1fr; gap: 20px; }
      .contact-grid { grid-template-columns: minmax(0, 1fr); gap: 36px; }
      .contact-hero { padding: 120px 0 36px; }
    }
    @media (max-width: 768px) {
      .contact-hero { padding: 110px 0 28px; }
      .contact-main { padding: 32px 0 56px; }
      .form-card { padding: 28px 22px; }
      .form-input { font-size: 16px; } /* smaller text makes iPhones zoom in */
    }
    @media (max-width: 600px) {
      .contact-hero { padding: 90px 0 24px; }
      .contact-hero-title { font-size: clamp(3rem, 15vw, 5rem); }
      .contact-hero-sub { font-size: 0.95rem; }
      .contact-main { padding: 24px 0 44px; }
      .form-card { padding: 20px 16px; border-radius: 8px; }
      .form-card-title { font-size: 1.6rem; }
      .ch-card { padding: 12px 14px; gap: 12px; }
      .ch-icon { width: 36px; height: 36px; }
    }
    @media (max-width: 480px) {
      .contact-hero-title { font-size: clamp(2.6rem, 16vw, 4rem); }
      .form-card { padding: 16px 14px; }
      .form-card-title { font-size: 1.4rem; }
      .ch-list { gap: 8px; }
    }

    .footer-bigname {
      text-align: center; padding: 60px 0 0; overflow: hidden;
      border-top: 1px solid var(--border); margin-top: 80px;
    }
    .footer-bigname-text {
      font-family: var(--ff-display);
      font-size: clamp(3.5rem, 10vw, 9rem);
      color: transparent; -webkit-text-stroke: 1px rgba(255,255,255,0.05);
      line-height: 0.9; letter-spacing: 0.02em;
      user-select: none; white-space: nowrap;
    }

    /* contact-grid handled above */

    /* light theme: same readable green as the Home badge */
    [data-theme="light"] .contact-avail {
      color: #166534; background: rgba(22,101,52,0.07); border-color: rgba(22,101,52,0.3);
    }
    [data-theme="light"] .form-status.success { color: #166534; }
    [data-theme="light"] .form-status.error { color: #b91c1c; }
`;
