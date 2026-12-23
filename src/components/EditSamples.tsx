"use client";

import type { SyntheticEvent } from "react";

const EDITS = [
  {
    file: "kyrie-handles",
    title: "Kyrie Irving handles",
    note: "Fast highlight cuts",
    length: "15 sec",
  },
  {
    file: "legendary",
    title: "Legendary moments",
    note: "Highlights with flash transitions",
    length: "27 sec",
  },
  {
    file: "splash-bros",
    title: "The Splash Bros",
    note: "Interview, game clips and captions",
    length: "33 sec",
  },
  {
    file: "kobe-training",
    title: "Kobe on training early",
    note: "A talk with captions and matching clips",
    length: "59 sec",
  },
];

/* only one sample plays at a time */
const pauseOthers = (e: SyntheticEvent<HTMLVideoElement>) => {
  const current = e.currentTarget;
  current
    .closest(".edits")
    ?.querySelectorAll("video")
    .forEach((v) => {
      if (v !== current) v.pause();
    });
};

export default function EditSamples() {
  return (
    <div className="edits">
      <h3>Short videos I edited</h3>
      <ul>
        {EDITS.map((v) => (
          <li key={v.file}>
            <video
              controls
              playsInline
              preload="none"
              width={720}
              height={1280}
              poster={`/assets/videos/${v.file}.webp`}
              src={`/assets/videos/${v.file}.mp4`}
              aria-label={`${v.title}, ${v.length}`}
              onPlay={pauseOthers}
            />
            <b>{v.title}</b>
            <span>
              {v.note} · {v.length.replace(" ", "\u00a0")}
            </span>
          </li>
        ))}
      </ul>
      <p>
        These are NBA fan edits. The game footage, interviews and music belong to
        their owners.
      </p>
      <p>
        I also edited a 20-minute short film, commissioned by a friend. It is not
        shown here, to respect their privacy.
      </p>
    </div>
  );
}
