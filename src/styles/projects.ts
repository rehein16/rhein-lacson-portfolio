/* Styles that only apply to the projects page (moved from the <style> block in projects.html). */
export const css = String.raw`
  .proj-gallery { cursor: default; }
  .gallery-prev, .gallery-next {
    position: absolute; top: 50%; transform: translateY(-50%);
    background: rgba(0,0,0,0.55); color: #fff; border: none;
    width: 28px; height: 28px; border-radius: 50%;
    font-size: 1.1rem; line-height: 1; cursor: pointer; z-index: 4;
    display: flex; align-items: center; justify-content: center;
    opacity: 0; transition: opacity 0.2s;
    backdrop-filter: blur(4px);
  }
  .proj-gallery:hover .gallery-prev,
  .proj-gallery:hover .gallery-next { opacity: 1; }
  .gallery-prev { left: 8px; }
  .gallery-next { right: 8px; }
  .gallery-dots {
    position: absolute; bottom: 8px; left: 50%; transform: translateX(-50%);
    display: flex; gap: 5px; z-index: 4;
  }
  .gdot {
    width: 6px; height: 6px; border-radius: 50%;
    background: rgba(255,255,255,0.4); transition: background 0.2s;
  }
  .gdot.active { background: #fff; }
  .project-full-visual .proj-gallery { height: 260px; padding: 0; overflow: hidden; position: relative; }
  .gallery-track { display: flex; height: 100%; transition: transform 0.4s ease; }
  .gallery-track img { min-width: 100%; height: 100%; object-fit: cover; object-position: top; display: block; }

  .project-type {
    display: inline-block; margin-bottom: 16px; padding: 5px 14px;
    border: 1px solid var(--blue-ll); border-radius: 999px;
    font-size: 0.9rem; font-weight: 600; color: var(--white);
  }
  .project-full-desc { font-size: 1rem; line-height: 1.7; color: var(--white-2); }
  .project-full-info .proj-stack { margin-bottom: 20px; }

  /* the details run under the picture and the summary, across the whole card */
  .project-details {
    grid-column: 1 / -1; display: grid; gap: 36px;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    padding-top: 28px; border-top: 1px solid var(--border);
  }
  .project-details h3 { margin-bottom: 10px; font-size: 1.05rem; font-weight: 600; color: var(--white); }
  .project-details p, .project-details li { font-size: 0.95rem; line-height: 1.65; color: var(--white-2); }
  .project-details p + h3 { margin-top: 22px; }
  .project-details ul { display: grid; gap: 8px; }
  .project-details li { position: relative; padding-left: 18px; }
  .project-details li::before { content: '→'; position: absolute; left: 0; font-size: 0.8rem; color: var(--blue-ll); }
  @media (min-width: 1101px) { .project-full-card { row-gap: 36px; } }
  @media (max-width: 1100px) {
    .project-details { grid-template-columns: minmax(0, 1fr); gap: 24px; }
  }
`;
