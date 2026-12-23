"use client";

import { ArrowRight, Play } from "lucide-react";
import { useRef, useState } from "react";
import styles from "./watch.module.css";

export type StepTime = { start: number; time: string; title: string; text: string };

export default function VideoPlayer({ sources, poster, steps, preload = "metadata" }: {
  sources: { large: string; small: string };
  poster: string;
  steps: readonly StepTime[];
  preload?: "metadata" | "none";
}) {
  const player = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);

  function play(from?: number) {
    const element = player.current;
    if (!element) return;
    setStarted(true);
    if (from !== undefined) element.currentTime = from;
    // The native controls are visible by now if the browser refuses to play.
    element.play().catch(() => {});
    element.focus({ preventScroll: true });
    if (from !== undefined && element.getBoundingClientRect().top < 0) {
      element.scrollIntoView({ block: "center" });
    }
  }

  return <div className={styles.stage}>
    <div className={styles.screen}>
      <video ref={player} controls={started} playsInline preload={preload} poster={poster}
        width={1920} height={1080} aria-label="Dreki services video, 74 seconds, captions on screen"
        onPlay={() => setStarted(true)}>
        <source src={sources.small} type="video/mp4" media="(max-width: 767px)" />
        <source src={sources.large} type="video/mp4" />
      </video>
      {!started && <button type="button" className={styles.play} aria-label="Play the video" onClick={() => play()}>
        <span><Play aria-hidden /></span>
      </button>}
    </div>
    <noscript><a href={sources.small}>Play the video</a></noscript>
    <div className={styles.action}>
      <a className="request" href="#snapshot">Request a free digital presence snapshot <ArrowRight aria-hidden /></a>
      <p className="fine">One page, no purchase required.</p>
    </div>
    <ol className={styles.steps} aria-label="Jump to a part of the video">
      {steps.map(step => <li key={step.title}>
        <button type="button" onClick={() => play(step.start)}>
          <span className={styles.time}>{step.time}</span>
          <strong>{step.title}</strong>
          <span>{step.text}</span>
        </button>
      </li>)}
    </ol>
  </div>;
}
