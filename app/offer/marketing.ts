import type { copy } from "./copy";

type Area = typeof copy.services.items[number]["title"];

type LandingPage = {
  slug: string;
  title: string;
  description: string;
  headline: string;
  answer: string;
  focus: string;
  work: readonly [string, string][];
  example: [string, string];
  questions: readonly [string, string][];
  related: Area[];
};

export const marketing = {
  "SEO & AI Search": {
    slug: "seo-ai-search",
    title: "AI Search Optimization & AEO for Small Business",
    description: "AI search optimization, SEO and AEO for small businesses. We improve your service pages and check how ChatGPT, Gemini and Perplexity describe you.",
    headline: "AI search optimization and SEO for small businesses",
    answer: "Dreki helps customers find accurate answers about your business in search engines and AI tools. We review your website, research customer questions and improve the pages that answer them.",
    focus: "Can customers find the right service in the right place?",
    work: [
      ["Check what search engines can reach", "We look for broken links, missing page titles and indexing issues that could keep customers from finding your service pages."],
      ["Write answers for real searches", "We match search phrases to the services you actually offer. Each page should explain who you help, where you work and how to request a quote."],
      ["Compare AI answers with your facts", "We check how tools such as ChatGPT, Gemini and Perplexity describe your business. We flag gaps and clarify the information on your site."]
    ],
    example: ["“Do you repair commercial doors in my area?”", "A page that says only “door services” leaves the customer guessing. A useful answer names the kinds of doors you repair, lists the areas you actually serve and explains what to include in a repair request."],
    questions: [
      ["What is answer engine optimization (AEO)?", "Answer engine optimization (AEO) makes accurate information easy for people and answer engines to find and interpret. Google, ChatGPT and other AI tools decide whether to cite or name your business. For a small business, that usually means plain pages that say what you do, where you work and how to hire you."],
      ["What does an AEO agency do?", "An AEO agency finds the questions your customers ask, puts direct answers on the right service pages and labels them so search engines can read them. Dreki also checks that your business details match across your website and listings."],
      ["How can I check whether AI tools name my business?", "Track a fixed set of customer questions across ChatGPT, Gemini, Google AI answers and other relevant tools. Record the date, engine, location, links cited and whether the details are right. Separate a failed collection from an answer that actually omits your business. Repeat the checks under comparable conditions."],
      ["How do SEO, AEO and GEO differ?", "Search engine optimization (SEO) helps people discover your pages. Answer engine optimization (AEO) makes specific answers easy to extract. Generative engine optimization (GEO) focuses on how AI systems represent your business when composing a response."],
      ["What is local SEO for a service business?", "Local SEO helps customers find a service offered in their area. Keep your real service areas, contact details, business name and website consistent with your listings. Use specific, useful service information rather than copying the same page for many towns."],
      ["How do you measure AI search visibility?", "We distinguish brand mentions, cited website links and actual visits or inquiries. An AI citation is not a sale, and a failed check is not proof that visibility fell."],
      ["What is included in the free digital presence snapshot?", "The free snapshot is a one-page starting point covering discoverability, trust and contact options. A full SEO and digital presence audit is separate, paid work."],
      ["Do I need a page for every city?", "Only create a location page when you can give customers useful local information. If the service and details are the same across several towns, a clear service area on one page may be enough."],
      ["Can Dreki guarantee an AI citation or a top ranking?", "No. Search engines and AI platforms choose which sources to show. We can improve your pages and check how visibility changes for the questions your customers ask."]
    ],
    related: ["Analytics", "Ads & Creative"]
  },
  "Ads & Creative": {
    slug: "paid-ads-creative",
    title: "Google & Meta Ads and Creative Services",
    description: "Google Search and Meta advertising for small businesses. Dreki reviews search terms, ad budgets, copy and visuals alongside the inquiries they produce.",
    headline: "Google and Meta ads for small businesses",
    answer: "Dreki builds paid campaigns around a specific customer action, such as requesting a quote. We write the ads, develop visuals and review how the budget is spent.",
    focus: "What happens between an ad click and an inquiry?",
    work: [
      ["Match the offer to the audience", "For Google Search, we review the terms people use to find a service. For Meta, we pair a customer need with a visual that makes the offer easy to recognize."],
      ["Test a clear creative choice", "We compare variations in a headline, image or opening video scene. Changing one element at a time makes the difference easier to interpret."],
      ["Review spending alongside inquiries", "We look at budgets, bids and the searches that triggered your ads. When tracking is available, we compare those costs with the requests your business received."]
    ],
    example: ["An ad for installation attracts repair calls.", "Check the search terms first. If repair searches are triggering an installation ad, review which terms to exclude. Then make the installation offer explicit in the headline and link to a page with an installation quote form."],
    questions: [
      ["Should I start with Google Ads or Meta ads?", "Google Search fits an offer people already search for by name. Meta can suit a product or service people understand better after seeing it demonstrated. Start with the channel that matches how your customers decide."],
      ["What is ad creative?", "Ad creative includes the headline, written copy, images or video and the call to action. Together, they should tell the customer what you offer and what to do next."],
      ["Why might clicks go up while inquiries stay flat?", "The ad may attract people outside your service area, or the destination page may leave the next step unclear. Check the audience, the page and the form tracking before increasing spend."]
    ],
    related: ["Video", "Analytics"]
  },
  "Video": {
    slug: "video-marketing",
    title: "Short-Form Video Ads & Social Media Videos",
    description: "Turn customer questions into short video ads and social posts. Dreki helps small businesses plan scripts, edit footage and make the next step clear.",
    headline: "Short videos for ads and social media",
    answer: "Dreki scripts and edits short marketing videos that show how a product or service works. Each video starts with a question your customers ask and gives them a useful next step.",
    focus: "What can you show more clearly than you can explain?",
    work: [
      ["Choose one customer question", "We narrow the idea to a decision a buyer needs to make. A product comparison, a process demonstration or an explanation of what happens after booking can each stand alone."],
      ["Write the script around the visuals", "We plan what the viewer should see during each line, from the opening shot to the detail that answers the question."],
      ["Edit for the intended placement", "We shape the opening, pacing and closing invitation for a paid ad or a social post. You review the video before it goes out."]
    ],
    example: ["“What should I send for a quote?”", "Open on the item a customer wants assessed. Show a wide photo, a close-up of the issue and where to find the model number. Finish by showing where to submit the request."],
    questions: [
      ["Can we use existing footage?", "Yes, if you have permission to use it and it shows the details the script needs. Start with a few representative clips so we can identify any missing shots."],
      ["How long should a marketing video be?", "Allow enough time to show one idea clearly and explain the next step. A quick demonstration may need only a few shots. A detailed comparison may work better as separate videos."],
      ["How does a video ad differ from a regular social post?", "A paid ad should quickly explain the offer to someone who may have never heard of you. Align its destination with the exact advertised offer. A social post can build on a conversation your audience already knows."]
    ],
    related: ["Ads & Creative", "SEO & AI Search"]
  },
  "Outbound & Leads": {
    slug: "outbound-leads",
    title: "B2B Outbound Marketing & Lead Research",
    description: "Identify target accounts, review buying signals and prepare relevant outreach. Dreki helps small businesses plan B2B prospecting and follow-up.",
    headline: "B2B lead research and outbound marketing",
    answer: "Dreki helps you identify businesses that fit your offer, look for a reason to reach out and draft a relevant first message. You review the outreach before anything goes out.",
    focus: "Which businesses are worth contacting now?",
    work: [
      ["Define your target market", "We map the types of businesses you can serve by industry, territory and need. This gives you a starting point for deciding which accounts belong on the list."],
      ["Look for signs of a current need", "We look for events such as a new location or a posted bid opportunity. We check how each event relates to your service before suggesting an approach."],
      ["Prepare a first message and follow-up", "We draft a short introduction tied to the account’s situation and a follow-up with a useful question. You decide whether the message fits."]
    ],
    example: ["A business announces a new location.", "A supplier could check that the location falls inside its delivery area and that the opening is still ahead. An introduction might ask who handles purchasing for the new location, without assuming the business needs a new supplier."],
    questions: [
      ["What is outbound marketing?", "Outbound marketing means starting a conversation with a potential customer. Inbound marketing brings people to you through channels such as search and content."],
      ["What is a buying signal?", "A buying signal is an observed event that suggests a possible need. A public bid request is a stronger sign of immediate interest than a general expansion announcement. Neither guarantees a sale."],
      ["Is a lead list the same as qualified leads?", "No. A lead list identifies possible accounts. A qualified lead has evidence that the business fits your offer and a reason to discuss it. An actual sales conversation is a separate outcome."],
      ["What does TAM mean in prospecting?", "Total addressable market (TAM) describes the full potential demand for an offer. Your practical prospect list is narrower because it accounts for territory, capacity and the customers you can serve."]
    ],
    related: ["Analytics", "SEO & AI Search"]
  },
  "Analytics": {
    slug: "marketing-analytics",
    title: "Marketing Analytics & Conversion Tracking",
    description: "Connect website activity, campaign spend and inquiry data. Dreki helps small businesses review conversion tracking and compare marketing channels.",
    headline: "Marketing analytics and conversion tracking",
    answer: "Dreki connects campaign reports with website activity so you can see which channels lead to inquiries. We check what gets counted and explain where the data leaves gaps.",
    focus: "Which marketing channels bring in inquiries?",
    work: [
      ["Define a meaningful conversion", "We agree on what counts as an inquiry, such as a completed quote request. A button click and a successful submission answer different questions."],
      ["Check the path from visit to request", "We review how campaign sources and website actions are recorded. Missing source information or duplicate events can distort comparisons."],
      ["Compare channels on the same basis", "We bring visits, recorded inquiries and available ad spend into the same reporting period. We flag missing information before drawing conclusions."]
    ],
    example: ["Two campaigns appear to have different costs per inquiry.", "If one campaign counts form opens and the other counts completed requests, the comparison is misleading. Use the same completion event and date range for both before deciding where to spend more."],
    questions: [
      ["How do I calculate cost per inquiry?", "Divide campaign spend by the number of attributable inquiries in the same period. If there were no recorded inquiries, report the spend and zero inquiries separately."],
      ["How is an inquiry different from a sale?", "An inquiry is a request for information or a quote. A sale requires a confirmed purchase. To measure revenue from a campaign, you need sales records that can be connected to those inquiries."],
      ["How do you check whether a conversion is being measured correctly?", "Compare a completed request with the corresponding CRM record and analytics event. Check that incomplete forms and duplicate submissions do not inflate the count. Keep personal contact information out of analytics event payloads."],
      ["Can every lead be traced to one channel?", "No. People may visit on several devices or contact you offline. We separate known sources from unknown ones and explain which comparisons the available data supports."]
    ],
    related: ["Ads & Creative", "Outbound & Leads"]
  }
} as const satisfies Record<Area, LandingPage>;

export const marketingPages = Object.entries(marketing).map(([area, data]) => ({
  ...data, area, path: `/marketing/${data.slug}` as const
}));
