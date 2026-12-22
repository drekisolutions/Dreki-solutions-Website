import type { StepTime } from "./VideoPlayer";

export const video = {
  headline: "Can customers find you? Would they know you?",
  intro: "We made up a pool company, then built its brand, its marketing and its search code. Watch the whole job in 74 seconds.",
  // PT74S matches the encoded file. Update both when the video changes.
  duration: "PT74S",
  uploadDate: "2026-12-22",
  sources: { large: "/video/dreki-services-1080.mp4", small: "/video/dreki-services-720.mp4" },
  poster: "/video/dreki-services-poster.jpg",
} as const;

export const steps: readonly StepTime[] = [
  { start: 6.6, time: "0:06", title: "Brand", text: "Logo, type, color and guidelines." },
  { start: 27.2, time: "0:27", title: "Marketing", text: "An ad, a video and a week of posts." },
  { start: 44, time: "0:44", title: "SEO and AEO", text: "The code that helps Google and AI assistants understand a business." },
];

export const transcript = [
  "Customers can’t choose you if they don’t recognize you. Or if they can’t find you. So watch us fix both.",
  "This is Little Tern Pool Company. We made it up. First, a mark. Drawn on a grid, so it holds up on a truck door and on a phone. Then the type. Then color, pulled straight from the bird. Then the guidelines, so nobody stretches your logo ever again.",
  "Now we put it to work. One idea becomes an ad. The ad becomes a video. The video becomes a week of posts. You approve the calendar. Nothing goes out without your say.",
  "Then we go under the hood. SEO. Clear titles, real service pages, and schema, so Google knows what you do and where you do it. Then AEO. A straight answer, right next to the question people ask. That’s what an AI assistant can quote.",
  "Brand, marketing, and search. That’s Dreki. Want to see what your customers see? Request your free audit snapshot. One page, no purchase required. Tap the button to get started.",
] as const;
