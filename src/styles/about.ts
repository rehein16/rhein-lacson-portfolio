/* Styles that only apply to the about page (moved from the <style> block in about.html). */
export const css = String.raw`
    /* ABOUT PAGE SPECIFIC */
    .about-page-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 80px;
      align-items: start;
    }

    /* ── Editorial full-bleed layout ── */
    .about-page-grid { display: block !important; }

    /* BIO BLOCK */
    .about-bio-eyebrow {
      font-family: var(--ff-mono);
      font-size: 0.75rem;
      color: var(--blue-ll);
      letter-spacing: 0.2em;
      text-transform: uppercase;
      margin-bottom: 14px;
      display: block;
    }
    .about-bio-heading {
      font-family: var(--ff-display);
      font-size: clamp(2.5rem, 5vw, 4rem);
      color: var(--white);
      line-height: 0.95;
      margin-bottom: 28px;
    }
    .about-bio-text {
      font-size: 0.92rem;
      color: var(--white-3);
      line-height: 1.85;
      margin-bottom: 18px;
    }
    .about-page-stats {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 1px;
      background: var(--border);
      border: 1px solid var(--border);
      border-radius: 10px;
      overflow: hidden;
      margin: 32px 0;
    }
    .about-page-stat {
      background: var(--black-3);
      padding: 18px 16px;
      text-align: center;
    }
    .about-page-stat-num {
      font-family: var(--ff-display);
      font-size: 1.8rem;
      color: var(--blue-ll);
      line-height: 1;
      display: block;
    }
    .about-page-stat-label {
      font-family: var(--ff-mono);
      font-size: 0.72rem;
      color: var(--white-3);
      letter-spacing: 0.1em;
      text-transform: uppercase;
      display: block;
      margin-top: 5px;
    }
    .about-info-list {
      display: flex;
      flex-direction: column;
      gap: 0;
      border: 1px solid var(--border);
      border-radius: 10px;
      overflow: hidden;
      margin-top: 28px;
    }
    .about-info-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 12px 18px;
      border-bottom: 1px solid var(--border);
      font-size: 0.82rem;
    }
    .about-info-row:last-child { border-bottom: none; }
    .about-info-key {
      font-family: var(--ff-mono);
      font-size: 0.75rem;
      color: var(--white-3);
      letter-spacing: 0.1em;
      text-transform: uppercase;
    }
    .about-info-val { color: var(--white-2); }
    .about-avail-dot {
      display: inline-block;
      width: 7px; height: 7px;
      border-radius: 50%;
      background: #0ACF83;
      margin-right: 7px;
      animation: pulse 2s infinite;
    }

    /* RIGHT COLUMN — photo */
    /* ══════════════════════════════════════════════════════
       EDITORIAL HERO SECTION — full width, person centred
    ══════════════════════════════════════════════════════ */

    /* Full-width editorial section, no container constraint */
    .about-editorial {
      position: relative;
      width: 100%;
      overflow: hidden;
      padding: 0;
    }

    /* Giant heading above */
    .editorial-headline {
      text-align: center;
      padding: 80px 40px 0;
      position: relative;
      z-index: 2;
    }
    .editorial-headline-main {
      font-family: var(--ff-display);
      font-size: clamp(2.6rem, 6.5vw, 5.2rem);
      color: var(--white);
      line-height: 1.05;
      margin: 0 0 14px;
      letter-spacing: -0.01em;
    }
    .editorial-headline-main em {
      font-style: normal;
      color: var(--blue-ll);
    }
    .editorial-sub {
      font-family: var(--ff-mono);
      font-size: 0.75rem;
      color: var(--white-3);
      letter-spacing: 0.08em;
      margin: 0;
    }

    /* Photo centred, large, bleeding off edges naturally */
    .editorial-photo-wrap {
      position: relative;
      display: flex;
      justify-content: center;
      align-items: flex-end;
      margin-top: -20px;
      z-index: 1;
    }
    .editorial-photo-wrap img {
      width: clamp(240px, 34%, 420px);
      height: auto;
      display: block;
      /* Dark bg becomes invisible against the page */
      mix-blend-mode: lighten;
      filter: contrast(1.05) brightness(1.0) saturate(0.95);
      position: relative;
      z-index: 2;
      animation: editFloat 8s ease-in-out infinite;
    }
    @keyframes editFloat {
      0%,100% { transform: translateY(0px); }
      45%      { transform: translateY(-12px); }
    }

    /* Radial glow behind person */

    /* Bottom-of-photo info strip — name left, facts right */
    .editorial-info-strip {
      display: flex;
      justify-content: space-between;
      align-items: flex-end;
      padding: 0 clamp(24px, 5vw, 80px) 60px;
      margin-top: -40px;
      position: relative;
      z-index: 3;
      gap: 40px;
    }
    .editorial-name-block {
      flex: 0 0 auto;
    }
    .editorial-name {
      font-family: var(--ff-display);
      font-size: clamp(1.1rem, 2.5vw, 1.8rem);
      color: var(--white);
      display: block;
      letter-spacing: 0.01em;
      margin-bottom: 5px;
    }
    .editorial-role {
      font-family: var(--ff-mono);
      font-size: 0.72rem;
      color: var(--blue-ll);
      letter-spacing: 0.2em;
      text-transform: uppercase;
      display: flex;
      align-items: center;
      gap: 8px;
    }
    .editorial-role::before {
      content: '';
      display: inline-block;
      width: 6px; height: 6px;
      border-radius: 50%;
      background: #0ACF83;
      box-shadow: 0 0 6px #0ACF83;
      animation: pulse 2s infinite;
    }
    .editorial-facts {
      display: flex;
      gap: clamp(24px, 4vw, 60px);
      align-items: flex-end;
    }
    .editorial-fact {
      text-align: center;
    }
    .editorial-fact-num {
      font-family: var(--ff-display);
      font-size: clamp(1.6rem, 3vw, 2.8rem);
      color: var(--white);
      display: block;
      line-height: 1;
      margin-bottom: 4px;
    }
    .editorial-fact-label {
      font-family: var(--ff-mono);
      font-size: 0.72rem;
      color: var(--white-3);
      letter-spacing: 0.12em;
      text-transform: uppercase;
      display: block;
    }

    /* ── LEVELLED-UP BOTTOM SECTION ─────────────────────── */

    /* Full-width rule with fading ends */
    .editorial-rule {
      border: none;
      height: 1px;
      background: linear-gradient(to right,
        transparent 0%,
        rgba(79,142,247,0.35) 20%,
        rgba(79,142,247,0.35) 80%,
        transparent 100%);
      margin: 0 clamp(24px, 5vw, 80px);
      position: relative;
    }
    /* Tiny glowing dot on the rule */
    .editorial-rule::after {
      content: '';
      position: absolute;
      left: 50%;
      top: 50%;
      transform: translate(-50%, -50%);
      width: 6px; height: 6px;
      border-radius: 50%;
      background: var(--blue-ll);
      box-shadow: 0 0 12px 4px rgba(79,142,247,0.5);
    }

    /* Bio grid — numbered cards with hover lift */
    .editorial-bio-grid {
      display: grid;
      grid-template-columns: 1fr 1fr 1fr;
      gap: 1px;
      margin: 52px clamp(24px, 5vw, 80px) 0;
      background: rgba(79,142,247,0.08);
      border: 1px solid rgba(79,142,247,0.1);
      border-radius: 16px;
      overflow: hidden;
    }
    .editorial-bio-col {
      position: relative;
      padding: 36px 32px 40px;
      background: rgba(5,9,24,0.6);
      backdrop-filter: blur(8px);
      transition: background 0.3s ease;
      overflow: hidden;
    }
    .editorial-bio-col:hover {
      background: rgba(10,15,40,0.9);
    }
    /* Animated gradient top border on hover */
    .editorial-bio-col::before {
      content: '';
      position: absolute;
      top: 0; left: 0; right: 0;
      height: 2px;
      background: linear-gradient(90deg, var(--blue), var(--blue-ll), rgba(147,51,234,0.8));
      transform: scaleX(0);
      transform-origin: left;
      transition: transform 0.4s cubic-bezier(0.23,1,0.32,1);
    }
    .editorial-bio-col:hover::before { transform: scaleX(1); }
    /* Large ghost number */
    .editorial-bio-col::after {
      content: attr(data-num);
      position: absolute;
      bottom: -10px; right: 16px;
      font-family: var(--ff-display);
      font-size: 5.5rem;
      font-weight: 400;
      color: rgba(79,142,247,0.055);
      line-height: 1;
      pointer-events: none;
      transition: color 0.3s ease, transform 0.3s ease;
    }
    .editorial-bio-col:hover::after {
      color: rgba(79,142,247,0.1);
      transform: translateY(-4px);
    }
    .editorial-bio-label {
      font-family: var(--ff-mono);
      font-size: 0.72rem;
      color: rgba(79,142,247,0.7);
      letter-spacing: 0.25em;
      text-transform: uppercase;
      display: block;
      margin-bottom: 16px;
      display: flex;
      align-items: center;
      gap: 8px;
    }
    .editorial-bio-label::before {
      content: '';
      display: inline-block;
      width: 20px; height: 1px;
      background: linear-gradient(to right, var(--blue-ll), transparent);
      flex-shrink: 0;
    }
    .editorial-bio-text {
      font-size: 0.875rem;
      color: rgba(255,255,255,0.55);
      line-height: 1.95;
      margin: 0;
      position: relative;
      z-index: 1;
    }
    .editorial-bio-text strong { color: rgba(255,255,255,0.9); font-weight: 600; }

    /* Meta strip — table-like, sharp */
    .editorial-meta {
      margin: 32px clamp(24px, 5vw, 80px) 0;
      display: grid;
      grid-template-columns: repeat(5, 1fr);
      border: 1px solid rgba(79,142,247,0.1);
      border-radius: 12px;
      overflow: hidden;
    }
    .editorial-meta-item {
      padding: 18px 22px;
      border-right: 1px solid rgba(79,142,247,0.08);
      position: relative;
      transition: background 0.25s ease;
    }
    .editorial-meta-item:last-child { border-right: none; }
    .editorial-meta-item:hover { background: rgba(79,142,247,0.05); }
    .editorial-meta-item strong {
      font-family: var(--ff-mono);
      font-size: 0.72rem;
      color: rgba(79,142,247,0.6);
      letter-spacing: 0.2em;
      text-transform: uppercase;
      display: block;
      margin-bottom: 6px;
      font-weight: 400;
    }
    .editorial-meta-item span,
    .editorial-meta-item a {
      font-size: 0.78rem;
      color: rgba(255,255,255,0.75);
      text-decoration: none;
      display: block;
      transition: color 0.2s;
    }
    .editorial-meta-item a:hover { color: var(--blue-ll); }

    /* CTA — more editorial, asymmetric */
    .editorial-cta {
      display: flex;
      align-items: center;
      gap: 28px;
      margin: 44px clamp(24px, 5vw, 80px) 0;
      padding-bottom: 80px;
    }
    /* Decorative line between CTA and edge */
    .editorial-cta-line {
      flex: 1;
      height: 1px;
      background: linear-gradient(to right, rgba(79,142,247,0.2), transparent);
    }
    .editorial-cta-tagline {
      font-family: var(--ff-mono);
      font-size: 0.72rem;
      color: rgba(255,255,255,0.2);
      letter-spacing: 0.15em;
      text-transform: uppercase;
      white-space: nowrap;
    }

    @media (max-width: 860px) {
      .editorial-bio-grid {
        grid-template-columns: 1fr;
        margin: 36px clamp(16px,4vw,40px) 0;
      }
      .editorial-meta {
        grid-template-columns: 1fr 1fr;
        margin: 24px clamp(16px,4vw,40px) 0;
      }
      .editorial-meta-item { border-right: 1px solid rgba(79,142,247,0.08); }
      .editorial-meta-item:nth-child(2n) { border-right: none; }
      .editorial-meta-item:nth-child(n+3) { border-top: 1px solid rgba(79,142,247,0.08); }
      .editorial-cta {
        flex-wrap: wrap;
        margin: 32px clamp(16px,4vw,40px) 0;
      }
      .editorial-cta-line, .editorial-cta-tagline { display: none; }
    }

    /* Hide old photo col */
    .about-photo-col { display: none !important; }
    .about-page-grid > div:first-child { display: none !important; }

    @media (max-width: 860px) {
      .editorial-bio-grid { grid-template-columns: 1fr; gap: 28px; }
      .editorial-info-strip { flex-direction: column; align-items: flex-start; gap: 24px; margin-top: -40px; }
      .editorial-facts { gap: 28px; }
      .editorial-headline-main { font-size: clamp(2rem, 8vw, 3.2rem); }
    }

    /* SKILLS SECTION */    /* SKILLS SECTION */
    .skills-section-title {
      font-family: var(--ff-display);
      font-size: 1.5rem;
      color: var(--white);
      margin-bottom: 8px;
      padding-bottom: 14px;
      border-bottom: 1px solid var(--border);
    }
    .skills-section-sub {
      font-family: var(--ff-mono);
      font-size: 0.75rem;
      color: var(--white-3);
      letter-spacing: 0.1em;
      text-transform: uppercase;
      margin-bottom: 28px;
      display: block;
    }
    .skill-category-label {
      font-family: var(--ff-mono);
      font-size: 0.72rem;
      color: var(--blue-ll);
      letter-spacing: 0.15em;
      text-transform: uppercase;
      margin-bottom: 14px;
      display: block;
    }
    .skill-uses > div { padding: 14px 0; border-top: 1px solid var(--border); }
    .skill-uses dt { font-size: 1.05rem; font-weight: 600; color: var(--white); }
    .skill-uses dd { margin: 2px 0 0; font-size: 0.95rem; line-height: 1.6; color: var(--white-2); }

    /* CERT HIGHLIGHTS ON ABOUT */
    /* ══════════════════════════════════════
       TIMELINE — coding journey
    ══════════════════════════════════════ */
    .timeline-wrap {
      position: relative;
      margin-top: 56px;
      padding-left: 0;
    }

    /* Vertical spine */
    .timeline-spine {
      position: absolute;
      left: 160px;
      top: 0; bottom: 0;
      width: 1px;
      background: linear-gradient(to bottom,
        transparent 0%,
        rgba(79,142,247,0.4) 8%,
        rgba(79,142,247,0.4) 92%,
        transparent 100%);
    }

    .timeline-item {
      display: grid;
      grid-template-columns: 160px 1fr;
      gap: 0 48px;
      position: relative;
      margin-bottom: 0;
      padding-bottom: 56px;
    }
    .timeline-item:last-child { padding-bottom: 0; }

    /* Year label — left column */
    .timeline-year {
      font-family: var(--ff-mono);
      font-size: 0.72rem;
      color: rgba(255,255,255,0.75);
      letter-spacing: 0.1em;
      text-align: right;
      padding-top: 2px;
      padding-right: 28px;
      user-select: none;
      font-weight: 500;
    }
    .timeline-item.is-now .timeline-year {
      color: rgba(10,207,131,0.9);
    }

    /* Dot on the spine */
    .timeline-dot {
      position: absolute;
      left: 160px;
      top: 5px;
      transform: translateX(-50%);
      width: 11px; height: 11px;
      border-radius: 50%;
      background: var(--black-2, #0d1224);
      border: 2px solid rgba(79,142,247,0.5);
      transition: border-color 0.3s, box-shadow 0.3s;
      z-index: 1;
    }
    .timeline-item:hover .timeline-dot {
      border-color: var(--blue-ll);
      box-shadow: 0 0 10px rgba(79,142,247,0.5);
    }
    /* Active/current dot */
    .timeline-item.is-now .timeline-dot {
      background: var(--blue-ll);
      border-color: var(--blue-ll);
      box-shadow: 0 0 0 4px rgba(79,142,247,0.15), 0 0 14px rgba(79,142,247,0.4);
      animation: nowPulse 2.5s ease-in-out infinite;
    }
    @keyframes nowPulse {
      0%,100% { box-shadow: 0 0 0 4px rgba(79,142,247,0.15), 0 0 14px rgba(79,142,247,0.4); }
      50%      { box-shadow: 0 0 0 8px rgba(79,142,247,0.08), 0 0 22px rgba(79,142,247,0.6); }
    }

    /* Content — right column */
    .timeline-content {
      padding-left: 36px;
      border-left: none;
    }
    .timeline-tag {
      font-family: var(--ff-mono);
      font-size: 0.72rem;
      color: rgba(147,51,234,0.75);
      letter-spacing: 0.2em;
      text-transform: uppercase;
      display: inline-block;
      margin-bottom: 8px;
      background: rgba(147,51,234,0.08);
      padding: 3px 9px;
      border-radius: 20px;
      border: 1px solid rgba(147,51,234,0.2);
    }
    .timeline-item.is-now .timeline-tag {
      color: rgba(10,207,131,0.9);
      background: rgba(10,207,131,0.08);
      border-color: rgba(10,207,131,0.25);
    }
    .timeline-title {
      font-family: var(--ff-display);
      font-size: clamp(1.1rem, 2vw, 1.45rem);
      color: var(--white);
      margin: 0 0 10px;
      line-height: 1.1;
      letter-spacing: 0.02em;
    }
    .timeline-desc {
      font-size: 0.84rem;
      color: rgba(255,255,255,0.45);
      line-height: 1.85;
      margin: 0;
      max-width: 560px;
    }
    .timeline-desc strong { color: rgba(255,255,255,0.75); font-weight: 500; }

    /* Skill pills on each entry */
    .timeline-pills {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
      margin-top: 14px;
    }
    .timeline-pill {
      font-family: var(--ff-mono);
      font-size: 0.72rem;
      color: rgba(79,142,247,0.7);
      background: rgba(79,142,247,0.07);
      border: 1px solid rgba(79,142,247,0.15);
      padding: 3px 10px;
      border-radius: 20px;
      letter-spacing: 0.1em;
      text-transform: uppercase;
    }

    @media (max-width: 640px) {
      .timeline-spine { left: 90px; }
      .timeline-item { grid-template-columns: 90px 1fr; gap: 0 28px; }
      .timeline-dot  { left: 90px; }
      .timeline-year { padding-right: 20px; font-size: 0.75rem; }
      .timeline-content { padding-left: 24px; }
    }

    /* INTERESTS */
    .interests-grid {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 14px;
      margin-top: 20px;
    }
    .interest-card {
      padding: 22px 18px;
      background: var(--black-3);
      border: 1px solid var(--border);
      border-radius: 12px;
      text-align: left;
      transition: border-color 0.25s, transform 0.25s, box-shadow 0.25s;
      position: relative;
      overflow: hidden;
      display: flex;
      flex-direction: column;
    }
    .interest-card::before {
      content: '';
      position: absolute;
      bottom: 0; left: 0; right: 0;
      height: 2px;
      background: linear-gradient(90deg, var(--blue), var(--blue-ll));
      transform: scaleX(0);
      transform-origin: left;
      transition: transform 0.3s;
    }
    .interest-card:hover { border-color: var(--border-hi); transform: translateY(-3px); box-shadow: 0 8px 28px rgba(62,136,255,0.08); }
    .interest-card:hover::before { transform: scaleX(1); }
    .interest-icon { font-size: 1.6rem; display: block; margin-bottom: 14px; }
    .interest-label {
      font-family: var(--ff-mono);
      font-size: 0.72rem;
      color: var(--blue-ll);
      letter-spacing: 0.12em;
      text-transform: uppercase;
      display: block;
      margin-bottom: 5px;
    }
    .interest-name {
      font-size: 0.88rem;
      color: var(--white);
      font-weight: 600;
      display: block;
      margin-bottom: 8px;
    }
    .interest-desc {
      font-size: 0.75rem;
      color: var(--white-3);
      line-height: 1.6;
    }

    @media (max-width: 900px) {
      .about-page-grid { grid-template-columns: 1fr; gap: 48px; }
      .about-floating-badge { top: 8px; right: 8px; }
      .about-float-scene { min-height: 420px; }
      .about-cert-grid { grid-template-columns: repeat(2, 1fr); }
      .interests-grid { grid-template-columns: repeat(2, 1fr); }
    }
    @media (max-width: 540px) {
      .about-cert-grid { grid-template-columns: 1fr; }
      .interests-grid { grid-template-columns: repeat(2, 1fr); }
      .about-page-stats { grid-template-columns: repeat(3, 1fr); }
    }

    /* ── LIGHT THEME ──
       The colours above are fixed for navy, so they do not switch by themselves. */
    [data-theme="light"] .editorial-bio-grid { background: var(--border); border-color: var(--border); }
    [data-theme="light"] .editorial-bio-col { background: rgba(250,252,255,0.75); }
    [data-theme="light"] .editorial-bio-col:hover { background: rgba(255,255,255,0.95); }
    [data-theme="light"] .editorial-meta,
    [data-theme="light"] .editorial-meta-item { border-color: var(--border); }
    [data-theme="light"] .editorial-bio-label,
    [data-theme="light"] .editorial-meta-item strong,
    [data-theme="light"] .timeline-pill { color: var(--blue-ll); }
    [data-theme="light"] .editorial-bio-text,
    [data-theme="light"] .editorial-cta-tagline,
    [data-theme="light"] .timeline-year,
    [data-theme="light"] .timeline-desc { color: var(--white-2); }
    [data-theme="light"] .editorial-bio-text strong,
    [data-theme="light"] .editorial-meta-item span,
    [data-theme="light"] .editorial-meta-item a,
    [data-theme="light"] .timeline-desc strong { color: var(--white); }
    [data-theme="light"] .editorial-meta-item a:hover { color: var(--blue-ll); }
    [data-theme="light"] .timeline-tag { color: #6d28d9; }
    [data-theme="light"] .timeline-item.is-now .timeline-year,
    [data-theme="light"] .timeline-item.is-now .timeline-tag { color: #166534; }
`;
