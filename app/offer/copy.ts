export const copy = {
  "hero": {
    "label": "AI MARKETING AGENCY FOR SMALL BUSINESSES",
    "title": "Help customers find you in search and AI answers.",
    "intro": "Dreki is a veteran-owned AI marketing agency for small businesses. We help you show up where customers look, from Google to ChatGPT, then track which channels bring in inquiries.",
    "note": "Get a free one-page digital presence snapshot of how customers find, trust and contact your business online. No purchase required.",
    "trust": "Veteran-owned. SBA-certified Service-Disabled Veteran-Owned Small Business (SDVOSB). Manitou Beach, Michigan."
  },
  "watch": {
    "label": "SEE THE WORK",
    "title": "Watch a brand get built in 74 seconds.",
    "intro": "We made up a pool company, then built its brand, its marketing and its search code."
  },
  "services": {
    "label": "MARKETING SERVICES",
    "title": "Where do you need help?",
    "intro": "Start with the part of your marketing that needs attention. If you’re unsure, the free digital presence snapshot can help you choose.",
    "items": [
      {
        "title": "SEO & AI Search",
        "text": "We research what customers ask, fix technical issues and improve service and location pages. We also check how AI tools describe your business."
      },
      {
        "title": "Ads & Creative",
        "text": "We develop copy and visuals for Google and Meta campaigns, test creative ideas and review budgets and search terms."
      },
      {
        "title": "Video",
        "text": "We script and edit short videos for ads and social posts that show what you do and answer common customer questions."
      },
      {
        "title": "Outbound & Leads",
        "text": "We identify potential customers by market and territory, look for signs they may be ready to buy and draft outreach and follow-ups for your review."
      },
      {
        "title": "Analytics",
        "text": "We connect campaign reporting with website activity so you can compare visits, inquiries and ad spend by channel."
      }
    ]
  },
  "search": {
    "label": "SEO AND AI SEARCH",
    "title": "What do customers see when they ask about you?",
    "intro": "Take a question like “Who offers this service near me?” A customer might open a results page or ask an AI assistant for a shortlist.",
    "items": [
      {
        "title": "SEO helps people find your pages.",
        "text": "Search engine optimization makes it easier for search engines to crawl your site and match a service page to a relevant search."
      },
      {
        "title": "AEO makes answers easy to find.",
        "text": "Answer engine optimization puts a clear answer next to the question. State what you offer, where you work and how to request a quote."
      },
      {
        "title": "GEO checks how AI describes you.",
        "text": "Generative engine optimization includes checking tools like ChatGPT, Gemini and Perplexity for missing or incorrect details and clarifying the source material."
      }
    ]
  },
  "steps": {
    "label": "HOW IT WORKS",
    "title": "Start with a free digital presence snapshot.",
    "items": [
      {
        "label": "Snapshot",
        "title": "See what customers see.",
        "text": "Share your website and what you want us to look at. Brett will follow up by email about your one-page snapshot."
      },
      {
        "label": "Priorities",
        "title": "Choose what to improve first.",
        "text": "Review where people find you, what helps them trust you and how easy it is to get in touch. Decide whether you want help with any of those gaps."
      },
      {
        "label": "Review",
        "title": "Track the work you approve.",
        "text": "If you choose to work with Dreki, we agree on the scope and what to measure. You review the work before it goes out."
      }
    ]
  },
  "about": {
    "label": "ABOUT DREKI",
    "title": "Veteran-owned, based in Manitou Beach, Michigan.",
    "paragraphs": [
      "Dreki Solutions LLC was founded by Brett Moser, a U.S. Army veteran. Dreki Solutions LLC is an SBA-certified Service-Disabled Veteran-Owned Small Business (SDVOSB)."
    ]
  },
  "faq": {
    "label": "QUESTIONS",
    "title": "Common questions.",
    "questions": [
      {
        "question": "What does an AI marketing agency do for a small business?",
        "answer": "An AI marketing agency uses AI tools to help with research and first drafts, such as customer questions, ad copy and video scripts. At Dreki, that work supports your search content, ads, videos and outreach. You review the work before it goes out."
      },
      {
        "question": "What does the free digital presence snapshot include?",
        "answer": "The one-page snapshot looks at how customers find your business online, whether your website and business information build trust, and how easy it is to contact you. It highlights what to improve first. The full business audit is a separate, paid service. No purchase required."
      },
      {
        "question": "Who does Dreki work with?",
        "answer": "Dreki works with small businesses across the United States from Manitou Beach, Michigan."
      },
      {
        "question": "Can you guarantee a Google ranking or AI mention?",
        "answer": "No. Search engines and AI platforms decide which sources to show. We can check visibility, correct errors on your site and track changes."
      },
      {
        "question": "Do I need all five marketing services?",
        "answer": "No. You can start with one area, such as improving a service page or reviewing a Google Ads campaign."
      },
      {
        "question": "Can you help with social media and branding?",
        "answer": "Yes. Dreki offers social media planning, posts and videos, along with brand kits and personal brand development."
      },
      {
        "question": "What does outbound marketing involve?",
        "answer": "We research potential customers, identify signals of interest and prepare outreach for you to review. Nothing goes to your customers without your approval."
      },
      {
        "question": "How do you measure marketing performance?",
        "answer": "We choose measures that fit the work. For example, we can compare ad spend with inquiries from each campaign when conversion tracking is in place."
      },
      {
        "question": "What happens after the free snapshot?",
        "answer": "You decide what to do next. You can use the recommendations yourself or ask Dreki about a project. There is no purchase requirement."
      }
    ]
  },
  "snapshot": {
    "label": "FREE SNAPSHOT",
    "title": "Request your free digital presence snapshot.",
    "intro": "See how customers find your business online, what builds their trust and how easily they can contact you. Brett will follow up by email about your free one-page snapshot. A full business audit is a separate, paid service."
  },
  "closing": "Start with the free snapshot. Decide on the rest after you see it."
} as const;

export const service = {
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": "https://www.dreki-solutions.ai/#marketing",
  "name": "AI Marketing for Small Businesses",
  "serviceType": "Digital marketing",
  "provider": {
    "@id": "https://www.dreki-solutions.ai/#organization"
  },
  "areaServed": {
    "@type": "Country",
    "name": "United States"
  },
  "audience": {
    "@type": "BusinessAudience",
    "audienceType": "Small businesses"
  },
  "description": "Dreki is a veteran-owned AI marketing agency for small businesses. We help you show up where customers look, from Google to ChatGPT, then track which channels bring in inquiries.",
  "hasOfferCatalog": {
    "@type": "OfferCatalog",
    "name": "Marketing services",
    "itemListElement": copy.services.items.map(({title, text}) => ({
      "@type": "Offer",
      itemOffered: { "@type": "Service", name: title, description: text }
    }))
  }
} as const;
