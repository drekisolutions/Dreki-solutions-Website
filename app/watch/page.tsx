import Link from "next/link";
import { ArrowRight, ShieldCheck } from "lucide-react";
import { getContentEntry, metadataFromRegistry } from "../content-registry";
import { Schema, Snapshot } from "../offer/Offer";
import ScrollEffects from "../offer/ScrollEffects";
import { copy } from "../offer/copy";
import { absoluteUrl } from "../site-config";
import VideoPlayer from "./VideoPlayer";
import { steps, transcript, video } from "./video";
import styles from "./watch.module.css";

export const metadata = metadataFromRegistry("/watch");

export default function WatchPage() {
  const entry = getContentEntry("/watch");
  return <main className="offer" id="main-content">
    <ScrollEffects />
    <Schema value={{
      "@context": "https://schema.org", "@type": "VideoObject", "@id": absoluteUrl("/watch") + "#video",
      name: entry.title, description: entry.description, url: absoluteUrl("/watch"),
      thumbnailUrl: absoluteUrl(video.poster), contentUrl: absoluteUrl(video.sources.large),
      uploadDate: video.uploadDate, duration: video.duration, transcript: transcript.join(" "),
      publisher: { "@id": absoluteUrl("/#organization") }
    }} />
    <section id="top" className={styles.hero} aria-labelledby="top-title">
      <div className="pitch">
        <p className="kicker">BRAND, MARKETING AND SEARCH</p>
        <h1 id="top-title">{video.headline}</h1>
        <p>{video.intro}</p>
      </div>
      <VideoPlayer sources={video.sources} poster={video.poster} steps={steps} />
      <p className="trust"><ShieldCheck aria-hidden />{copy.hero.trust}</p>
    </section>
    <Snapshot />
    <section aria-label="Video transcript">
      <details>
        <summary>Read the video transcript</summary>
        {transcript.map(text => <p key={text}>{text}</p>)}
      </details>
    </section>
    <nav className="closing" aria-label="Services in this video">
      <Link href="/brand-development">Brand development <ArrowRight aria-hidden /></Link>
      <Link href="/marketing/paid-ads-creative">Ads and creative <ArrowRight aria-hidden /></Link>
      <Link href="/marketing/video-marketing">Video <ArrowRight aria-hidden /></Link>
      <Link href="/marketing/seo-ai-search">SEO and AI search <ArrowRight aria-hidden /></Link>
    </nav>
  </main>;
}
