export const contact = {
  email: "brett@dreki-solutions.ai",
  phoneDisplay: "(517) 215-7573",
  phoneHref: "tel:+15172157573",
} as const;

// Navigation only. New York is on EST (UTC-5) on December 31.
const giveawayNavEnd = Date.parse("2026-12-31T23:59:00-05:00");

export function giveawayNavRemaining(now: number) {
  return Math.max(0, giveawayNavEnd - now);
}

export const navigation = [
  { href: "/#services", label: "Services" },
  { href: "/watch", label: "Watch" },
  { href: "/#how-it-works", label: "How it works" },
  { href: "/#faq", label: "FAQ" },
  { href: "/about", label: "About" },
  { href: "/food-makers-giveaway", label: "Giveaway" },
] as const;

export const consultationMailto =
  "mailto:brett@dreki-solutions.ai?subject=Call%20request&body=Business%20name%3A%0D%0AWebsite%3A%0D%0AWhat%20you%20want%20help%20with%3A%0D%0APreferred%20contact%20method%3A%0D%0A";

export const processSteps = [
  { index: "01", title: "Snapshot", copy: "Take a quick look at how your business shows up online and identify what to improve first." },
  { index: "02", title: "Plan", copy: "Agree on the brand direction or the month's content calendar before any work starts." },
  { index: "03", title: "Produce", copy: "Create the brand assets or the month's posts and videos for your approval." },
  { index: "04", title: "Publish", copy: "Post on schedule once you approve. Nothing goes out without your say." },
] as const;
