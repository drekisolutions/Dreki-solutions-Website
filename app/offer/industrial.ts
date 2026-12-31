export const industrial = {
  hero: {
    label: "INDUSTRIAL BUSINESS AUTOMATION",
    title: "Keep your industrial business moving.",
    intro: "Dreki helps Michigan manufacturers and equipment service businesses reduce sales and service delays, simplify repetitive work and give people a clearer next step.",
    note: "Secure Systems. Measurable Results. Start with one workflow, not a software overhaul.",
    trust: "Veteran-owned. SBA-certified Service-Disabled Veteran-Owned Small Business (SDVOSB). Manitou Beach, Michigan."
  },
  watch: {
    label: "THE PROBLEM",
    title: "Good work should not sit waiting.",
    intro: "When a request sits in an inbox, an employee hunts for a document or someone enters the same information twice, time is lost. We start by finding where that happens in your business."
  },
  services: {
    label: "WORKFLOWS WE HELP IMPROVE",
    title: "Start where delays cost you the most.",
    intro: "We work with the systems and people you already have. Choose one repeatable problem and agree on how to measure improvement.",
    items: [
      { title: "Quote and sales workflow", text: "Keep requests, revisions, pending information and next actions visible. Reduce the back-and-forth before an approved quote can go out.", id: "quote-flow" },
      { title: "Customer and product support", text: "Make approved manuals and product information easier to find. Route unclear questions to a person instead of guessing.", id: "customer-support" },
      { title: "Day-to-day operations", text: "Simplify repetitive handoffs, document collection, status updates and routine reporting. Keep important decisions with your team.", id: "operations" }
    ]
  },
  search: {
    label: "WHY DREKI",
    title: "Practical automation. People in control.",
    intro: "Technology is useful when it solves the problem. We start with dependable automation and introduce AI only where interpretation or conversation genuinely helps.",
    items: [
      { title: "Find the real bottleneck.", text: "Walk through a recent job or request and identify what waits, who owns the next step and what happens when information is missing." },
      { title: "Use the systems you have.", text: "Review current tools before proposing changes. Prefer a focused connection or workflow improvement over a costly replacement." },
      { title: "Measure the outcome.", text: "Agree on a baseline such as quote turnaround, repeated data entry or support response time, then compare the result against it." }
    ]
  },
  steps: {
    label: "HOW IT WORKS",
    title: "One workflow. Three clear steps.",
    items: [
      { label: "Discover", title: "Show us where work stalls.", text: "Talk through a recent example, the people involved and the impact. We will tell you if it is worth fixing." },
      { label: "Design", title: "Agree on a focused improvement.", text: "Define scope, approval points, data handling, cost and the measure of success before any paid work begins." },
      { label: "Verify", title: "Implement and measure.", text: "Test the agreed workflow with your team, review exceptions and compare the results with the starting point." }
    ]
  },
  about: {
    label: "ABOUT DREKI",
    title: "Straightforward. Local. Accountable.",
    paragraphs: ["Dreki Solutions LLC was founded in Manitou Beach, Michigan, by U.S. Army veteran Brett Moser. We bring practical software and automation to the business problem, not the other way around.", "Our mission is to use technology, knowledge and business success to positively influence and enhance the lives of veterans."]
  },
  faq: {
    label: "QUESTIONS",
    title: "Common questions.",
    questions: [
      { question: "What does Dreki Solutions do?", answer: "Dreki helps Michigan manufacturers and equipment sales and service businesses reduce delays in quoting, customer support and routine business operations through secure, practical workflows." },
      { question: "Do we need to replace our current systems?", answer: "Not necessarily. We review your existing process and tools first. A focused integration or workflow improvement may be all that is needed." },
      { question: "Does every project use AI?", answer: "No. Predictable tasks usually need dependable automation. We consider AI only when it adds value, and agree on safeguards and human review before using it." },
      { question: "How do you measure results?", answer: "We agree on the current workflow, the outcome to improve and a baseline before implementation. Examples include quote turnaround, time spent on repeated tasks and support response time. We do not promise a result before examining your process." },
      { question: "How much does it cost?", answer: "Pricing depends on the problem, systems, scope and ongoing support. After a consultation, any paid work is separately scoped and quoted. You decide whether to proceed." },
      { question: "Can you also review our digital presence?", answer: "Yes. Dreki offers a free one-page digital presence snapshot covering discoverability, trust and contact options. A full audit is a separate paid service." }
    ]
  },
  closing: "Let’s find the part of your business that is waiting, and decide whether it is worth fixing."
} as const;

export const industrialService = {
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": "https://www.dreki-solutions.ai/#industrial-automation",
  name: "Industrial Business Workflow Automation",
  serviceType: "Business process automation",
  provider: {"@id": "https://www.dreki-solutions.ai/#organization"},
  areaServed: {"@type": "State", name: "Michigan"},
  audience: {"@type": "BusinessAudience", audienceType: "Manufacturers and industrial equipment sales and service businesses"},
  description: industrial.hero.intro,
  hasOfferCatalog: {"@type": "OfferCatalog", name: "Industrial workflow services", itemListElement: industrial.services.items.map(({title,text})=>({"@type":"Offer",itemOffered:{"@type":"Service",name:title,description:text}}))}
} as const;
