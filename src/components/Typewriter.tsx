"use client";

import { useEffect, useState } from "react";

const PHRASES = [
  "Front-End Developer.",
  "Junior Web Dev.",
  "UI/UX Designer.",
  "IT Support.",
  "Problem Solver.",
  "Always Building.",
];

/** Hero tagline that types and deletes the phrases above.
    Hidden from screen readers: the fixed role line above it says the same thing once. */
export default function Typewriter() {
  const [text, setText] = useState("");

  useEffect(() => {
    let phraseIdx = 0;
    let charIdx = 0;
    let deleting = false;
    let timer: ReturnType<typeof setTimeout>;

    const tick = () => {
      const phrase = PHRASES[phraseIdx];
      if (!deleting) {
        setText(phrase.slice(0, charIdx + 1));
        charIdx++;
        if (charIdx === phrase.length) {
          deleting = true;
          timer = setTimeout(tick, 1800);
          return;
        }
        timer = setTimeout(tick, 75);
      } else {
        setText(phrase.slice(0, charIdx - 1));
        charIdx--;
        if (charIdx === 0) {
          deleting = false;
          phraseIdx = (phraseIdx + 1) % PHRASES.length;
          timer = setTimeout(tick, 350);
          return;
        }
        timer = setTimeout(tick, 40);
      }
    };

    timer = setTimeout(tick, 800);
    return () => clearTimeout(timer);
  }, []);

  return (
    <p className="hero-tagline" id="heroTagline" aria-hidden="true">
      {text}
    </p>
  );
}
