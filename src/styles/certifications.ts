/* Styles that only apply to the certifications page (moved from the <style> block in certifications.html). */
export const css = String.raw`
    /* STATS BAR */
    .cert-stats-bar { display:flex; gap:0; margin-top:40px; border:1px solid var(--border); border-radius:10px; overflow:hidden; max-width:560px; }
    .cert-stat { flex:1; padding:16px 20px; border-right:1px solid var(--border); text-align:center; }
    .cert-stat:last-child { border-right:none; }
    .cert-stat-num { font-family:var(--ff-display); font-size:2rem; color:var(--blue-ll); line-height:1; display:block; }
    .cert-stat-label { font-family:var(--ff-mono); font-size:0.72rem; letter-spacing:0.1em; text-transform:uppercase; color:var(--white-3); display:block; margin-top:4px; }

    /* ISSUER SECTION */
    .cert-issuer-section { margin-bottom:48px; border:1px solid var(--border); border-radius:12px; overflow:hidden; }

    /* ISSUER HEADER */
    .cert-issuer-header {
      display:flex; align-items:center; justify-content:space-between;
      padding:20px 28px;
      border-bottom:1px solid var(--border);
    }
    .cert-issuer-header.fcc-hdr { background:linear-gradient(135deg, rgba(10,207,131,0.06) 0%, rgba(8,14,34,0) 60%); }
    .cert-issuer-header.hub-hdr { background:linear-gradient(135deg, rgba(255,122,89,0.07) 0%, rgba(8,14,34,0) 60%); }
    .cert-issuer-header.sim-hdr { background:linear-gradient(135deg, rgba(14,110,184,0.07) 0%, rgba(8,14,34,0) 60%); }

    .cert-issuer-left { display:flex; align-items:center; gap:14px; }
    .cert-issuer-badge { width:44px; height:44px; border-radius:10px; display:flex; align-items:center; justify-content:center; font-size:1.3rem; flex-shrink:0; }
    .cert-issuer-header.ibm-hdr { background:linear-gradient(135deg, rgba(69,137,255,0.08) 0%, rgba(8,14,34,0) 60%); }
    .badge-ibm { background:linear-gradient(135deg,#0f2f6b,#0f62fe); border:1px solid rgba(69,137,255,0.4); }
    .badge-fcc { background:linear-gradient(135deg,#0a0a23,#1b1b32); border:1px solid rgba(10,207,131,0.4); }
    .badge-hub { background:linear-gradient(135deg,#ff7a59,#c0392b); border:1px solid rgba(255,122,89,0.4); }
    .badge-sim { background:linear-gradient(135deg,#1c3f60,#0e6eb8); border:1px solid rgba(79,179,246,0.4); }
    .cert-issuer-name { font-family:var(--ff-display); font-size:1.1rem; color:var(--white); letter-spacing:0.02em; }
    .cert-issuer-sub { font-family:var(--ff-mono); font-size:0.72rem; color:var(--white-3); letter-spacing:0.1em; text-transform:uppercase; display:block; margin-top:3px; }
    .cert-issuer-right { display:flex; align-items:center; gap:12px; }
    .cert-issuer-count { font-family:var(--ff-mono); font-size:0.72rem; color:var(--blue-ll); letter-spacing:0.1em; text-transform:uppercase; background:rgba(79,142,247,0.1); border:1px solid rgba(79,142,247,0.2); padding:5px 14px; border-radius:20px; }

    /* CARD LIST — horizontal rows, no empty grid cells */
    .cert-card-list { display:flex; flex-direction:column; }

    /* Each row: one or more cards side by side */
    .cert-card-row { display:grid; border-bottom:1px solid rgba(147,197,253,0.07); }
    .cert-card-row:last-child { border-bottom:none; }
    .cert-card-row.cols-2 { grid-template-columns:1fr 1fr; }
    .cert-card-row.cols-3 { grid-template-columns:1fr 1fr 1fr; }
    .cert-card-row.cols-4 { grid-template-columns:1fr 1fr 1fr 1fr; }

    /* Individual card */
    .cert-card-v2 {
      padding:24px 26px 20px;
      display:flex; flex-direction:column;
      text-decoration:none;
      position:relative;
      overflow:hidden;
      transition:background 0.2s;
      border-right:1px solid rgba(147,197,253,0.07);
    }
    .cert-card-v2:last-child { border-right:none; }
    .cert-card-v2::before {
      content:''; position:absolute; top:0; left:0; right:0; height:2px;
      opacity:0; transition:opacity 0.3s;
    }
    .cert-card-v2:hover { background:rgba(79,142,247,0.05); }
    .cert-card-v2:hover::before { opacity:1; }
    .cert-card-v2.fcc::before { background:linear-gradient(90deg,#0ACF83,#00eebb); }
    .cert-card-v2.hub::before { background:linear-gradient(90deg,#ff7a59,#ffb347); }
    .cert-card-v2.ibm::before { background:linear-gradient(90deg,#0f62fe,#78a9ff); }
    .cert-card-v2.sim::before { background:linear-gradient(90deg,#0e6eb8,#4fb3f6); }

    .cert-card-top { display:flex; align-items:flex-start; justify-content:space-between; margin-bottom:14px; }
    .cert-card-icon-v2 { font-size:1.6rem; line-height:1; }
    .cert-card-num { font-family:var(--ff-mono); font-size:0.72rem; color:var(--white-3); letter-spacing:0.12em; opacity:0.4; }

    .cert-card-category { font-family:var(--ff-mono); font-size:0.72rem; letter-spacing:0.14em; text-transform:uppercase; margin-bottom:7px; display:inline-flex; align-items:center; gap:5px; }
    .cert-card-category::before { content:''; display:inline-block; width:4px; height:4px; border-radius:50%; flex-shrink:0; }
    .cat-dev { color:#61DAFB; } .cat-dev::before { background:#61DAFB; }
    .cat-seo { color:#0ACF83; } .cat-seo::before { background:#0ACF83; }
    .cat-des { color:#A259FF; } .cat-des::before { background:#A259FF; }
    .cat-ai  { color:#F7DF1E; } .cat-ai::before  { background:#F7DF1E; }

    .cert-card-title-v2 { font-family:var(--ff-display); font-size:1.25rem; letter-spacing:0.02em; color:var(--white); line-height:1.25; margin-bottom:8px; flex:1; }
    .cert-card-desc { font-size:0.85rem; color:var(--white-3); line-height:1.65; margin-bottom:14px; }
    .cert-card-footer { display:flex; align-items:center; justify-content:space-between; padding-top:12px; border-top:1px solid rgba(147,197,253,0.07); margin-top:auto; }
    .cert-card-year { font-family:var(--ff-mono); font-size:0.72rem; color:var(--white-3); letter-spacing:0.08em; }
    .cert-card-verify { font-family:var(--ff-mono); font-size:0.72rem; letter-spacing:0.06em; display:flex; align-items:center; gap:4px; transition:gap 0.2s; }
    .cert-card-v2.fcc .cert-card-verify { color:#0ACF83; }
    .cert-card-v2.hub .cert-card-verify { color:#ff7a59; }
    .cert-card-v2.ibm .cert-card-verify { color:#78a9ff; }
    .cert-card-v2.sim .cert-card-verify { color:#4fb3f6; }
    .cert-card-v2:hover .cert-card-verify { gap:8px; }

    @media (max-width:900px) {
      .cert-card-row.cols-3, .cert-card-row.cols-4 { grid-template-columns:1fr 1fr; }
      .cert-stats-bar { max-width:100%; }
    }
    @media (max-width:540px) {
      .cert-card-row.cols-2, .cert-card-row.cols-3, .cert-card-row.cols-4 { grid-template-columns:1fr; }
      .cert-issuer-header { flex-direction:column; align-items:flex-start; gap:12px; }
      .cert-stats-bar { display:grid; grid-template-columns:1fr 1fr; }
      .cert-stat { padding:14px 10px; border-bottom:1px solid var(--border); }
      .cert-stat:nth-child(even) { border-right:none; }
      .cert-stat:nth-last-child(-n+2) { border-bottom:none; }
      .cert-stat-num { font-size:1.6rem; }
    }
  
`;
