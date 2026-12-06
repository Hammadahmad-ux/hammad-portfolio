/**
 * Long-form guides (/guides/<slug>). Every price is quoted from the official
 * page in `sources` with the date it was checked; Hammad's own build prices
 * are never published unless he supplies them.
 */
export type GuideBlock =
  | { type: "p"; text: string }
  | { type: "list"; items: string[]; ordered?: boolean }
  | { type: "table"; head: string[]; rows: string[][]; caption?: string }
  | { type: "note"; text: string };

export type Guide = {
  slug: string;
  title: string;
  metaTitle: string;
  description: string;
  // ISO dates; `updated` drives the byline, schema and sitemap lastmod.
  published: string;
  updated: string;
  // The direct answer, shown first.
  summary: string;
  sections: { heading: string; blocks: GuideBlock[] }[];
  faqs?: { q: string; a: string }[];
  sources?: { label: string; href: string }[];
  // Service and case-study slugs shown in the related rail.
  services: string[];
  projects: string[];
};

export const guides: Guide[] = [
  {
    slug: "ai-receptionist-for-tradesmen-uk",
    title:
      "AI Receptionist for Tradesmen in the UK: How It Works and What It Costs to Run",
    metaTitle: "AI Receptionist for Tradesmen (UK): How It Works & Costs",
    description:
      "What an AI receptionist does for a UK trade business, how calls get answered and booked, what it costs to run each month with real December 2026 prices, and when it is worth it.",
    published: "2026-12-06",
    updated: "2026-12-06",
    summary:
      "An AI receptionist is a voice agent that answers your business calls when you cannot, asks the questions you would ask, books the job into your calendar and sends you the details. Running it costs a phone number plus a per-minute charge: at December 2026 prices, 100 three-minute calls a month comes to roughly $31 to $46. Building it is a one-off job.",
    sections: [
      {
        heading: "What an AI receptionist actually does",
        blocks: [
          {
            type: "p",
            text: "It is not a phone menu. The caller talks normally and the agent replies in a natural voice, following a script you agree in advance. A typical call for a trade business goes like this:",
          },
          {
            type: "list",
            ordered: true,
            items: [
              "Answers with your business name and says it is an assistant.",
              "Asks what the job is: a leak, a lockout, a quote for a new balcony.",
              "Takes the address or postcode and checks it is in your area.",
              "Asks how urgent it is, and passes real emergencies straight to you.",
              "Takes a name and number, then offers a slot from your calendar or books a callback.",
              "Sends you a summary by text, WhatsApp or email, and logs the lead in your CRM or spreadsheet.",
            ],
          },
        ],
      },
      {
        heading: "Why trades miss so many calls",
        blocks: [
          {
            type: "p",
            text: "Most trades run the phone themselves. When you are under a sink, up a ladder or driving, the call goes to voicemail, and many callers simply ring the next business on the list instead of leaving a message. Evenings and weekends are worse. An AI receptionist does not replace you on the phone; it catches the calls you would have missed and gets them booked while the caller is still interested.",
          },
        ],
      },
      {
        heading: "What it connects to",
        blocks: [
          {
            type: "list",
            items: [
              "Your phone number: calls forward to the agent all the time, only when you do not answer, or only out of hours.",
              "Your calendar: Calendly or Google Calendar, so bookings land in real free slots.",
              "Your lead list: a CRM, Airtable or Google Sheets.",
              "Your notifications: a text, WhatsApp or email for every new job, with urgent ones flagged.",
            ],
          },
          {
            type: "p",
            text: "The home-services dispatcher I built runs on Twilio for the phone side and connects to Calendly, Airtable, Google Sheets and Zapier, with a dashboard for calls, leads, jobs and customers.",
          },
        ],
      },
      {
        heading: "What it costs to run each month",
        blocks: [
          {
            type: "p",
            text: "Running costs come from three places: renting a phone number, the phone minutes, and the voice AI platform that listens, thinks and speaks. These are the public prices on the official pricing pages, checked on 6 December 2026, in US dollars:",
          },
          {
            type: "table",
            caption: "Official prices, checked 6 December 2026 (USD)",
            head: ["Item", "Price", "Source"],
            rows: [
              ["UK local phone number", "$3.50 a month", "Twilio"],
              ["UK mobile phone number", "$2.50 a month", "Twilio"],
              ["Receiving a call on a UK number", "$0.01 a minute", "Twilio"],
              [
                "Forwarding a call to a UK mobile",
                "$0.0305 a minute",
                "Twilio",
              ],
              [
                "Voice AI platform, all-in example",
                "$0.08 to $0.13 a minute",
                "Vapi's own example",
              ],
              [
                "Voice AI platform, headline range",
                "$0.07 to $0.31 a minute",
                "Retell AI",
              ],
            ],
          },
          {
            type: "p",
            text: "A worked example: 100 calls a month at 3 minutes each is 300 minutes. At $0.08 to $0.13 a minute for the voice AI plus $0.01 a minute to receive the call, that is $27 to $42, plus $3.50 for the number: roughly $31 to $46 a month. Premium voices, longer calls or a more expensive AI model push the per-minute price up.",
          },
          {
            type: "note",
            text: "Prices change. The platforms bill in dollars, so the pound cost moves with the exchange rate. Check the sources at the end before you budget.",
          },
        ],
      },
      {
        heading: "What it costs to build",
        blocks: [
          {
            type: "p",
            text: "The build is a one-off cost. What moves it up or down is how many kinds of call the agent handles, how many tools it connects to, the rules for urgent calls and hand-offs, and how much testing it needs with real calls. A single-trade business with one calendar is a smaller job than a multi-team dispatcher with a dashboard. I send a written scope and a quote after a free call, so the price is fixed before anything is built.",
          },
        ],
      },
      {
        heading: "AI receptionist vs answering service vs voicemail",
        blocks: [
          {
            type: "table",
            head: [
              "",
              "AI receptionist",
              "Human answering service",
              "Voicemail",
            ],
            rows: [
              [
                "Answers every call",
                "Yes, day and night",
                "During their hours",
                "No",
              ],
              ["Books into your calendar", "Yes", "Sometimes", "No"],
              [
                "Asks your exact questions",
                "Yes, from your script",
                "Usually a short form",
                "No",
              ],
              [
                "How it is priced",
                "Per minute plus number",
                "Usually per call or monthly plan",
                "Free",
              ],
              [
                "Caller experience",
                "Natural, consistent",
                "Personal",
                "Many callers hang up",
              ],
            ],
          },
        ],
      },
      {
        heading: "Should callers be told it is an AI?",
        blocks: [
          {
            type: "p",
            text: 'I recommend yes. A short line such as "you are speaking to the booking assistant for Smith Plumbing" avoids awkward moments and most callers just want the job booked. Call recordings and transcripts count as personal data under UK GDPR, so tell callers if calls are recorded and keep only what you need.',
          },
        ],
      },
    ],
    faqs: [
      {
        q: "Can I keep my existing business number?",
        a: "Usually yes. Your current number forwards calls to the agent, for every call or only when you do not pick up.",
      },
      {
        q: "Can it work only out of hours?",
        a: "Yes. Forwarding rules decide when the agent answers, so it can cover evenings, weekends or only the calls you miss.",
      },
      {
        q: "What if a caller wants a real person?",
        a: "The agent takes their details and flags the call for a callback, or transfers it to you during working hours.",
      },
      {
        q: "Is it worth it for a one-person business?",
        a: "If you regularly miss calls while working, often yes: at the example rates above, one extra booked job a month usually covers the running cost.",
      },
    ],
    sources: [
      {
        label: "Twilio voice pricing, United Kingdom",
        href: "https://www.twilio.com/en-us/voice/pricing/gb",
      },
      { label: "Retell AI pricing", href: "https://www.retellai.com/pricing" },
      { label: "Vapi pricing", href: "https://vapi.ai/pricing" },
    ],
    services: [
      "ai-voice-agents",
      "lead-follow-up-automation",
      "n8n-ai-automation",
    ],
    projects: ["home-services-ai-dispatcher", "whatsapp-ai-agent"],
  },
  {
    slug: "n8n-automation-cost-uk",
    title: "How Much Does n8n Automation Cost in the UK? (2026)",
    metaTitle: "How Much Does n8n Automation Cost in the UK? (2026)",
    description:
      "n8n Cloud plans vs self-hosting, the running costs around a workflow, and what drives the price of having an automation built, with official prices checked in December 2026.",
    published: "2026-12-06",
    updated: "2026-12-06",
    summary:
      "There are two costs: running n8n and building the workflow. Running it means an n8n Cloud plan, from €20 a month billed annually for 2,500 executions, or self-hosting the free Community Edition on a small server for around €6 to €10 a month, plus any paid services the workflow calls. Building it is a one-off cost set by how many steps, systems and edge cases the workflow has.",
    sections: [
      {
        heading: "The two costs: running and building",
        blocks: [
          {
            type: "p",
            text: "Running costs are monthly: the n8n plan or server, and the services your workflow uses, such as AI models, SMS or WhatsApp messages. Building costs are one-off: designing the workflow, connecting your tools, handling errors and testing it with real data. Most people only ask about the second, but the first decides what you pay every month after launch.",
          },
        ],
      },
      {
        heading: "n8n Cloud plans",
        blocks: [
          {
            type: "p",
            text: "n8n charges by executions: one execution is one full run of a workflow, however many steps it has. That is the main difference from Zapier and Make, which count each step. These are the plans on n8n's pricing page, checked on 6 December 2026:",
          },
          {
            type: "table",
            caption:
              "n8n plans, billed annually, checked 6 December 2026 (EUR)",
            head: ["Plan", "Price", "Executions a month", "Notes"],
            rows: [
              [
                "Starter",
                "€20 a month",
                "2,500",
                "Cloud, 5 concurrent executions",
              ],
              ["Pro", "€50 a month", "10,000", "Cloud, up to 50 concurrent"],
              ["Business", "€667 a month", "40,000", "Listed as self-hosted"],
              ["Enterprise", "Contact sales", "Custom", "Cloud or self-hosted"],
            ],
          },
          {
            type: "p",
            text: "Every plan includes unlimited users and workflows. Paying monthly instead of annually costs more; the page says annual billing saves 17%. Starter and Pro have a free trial with no card.",
          },
        ],
      },
      {
        heading: "Self-hosting n8n",
        blocks: [
          {
            type: "p",
            text: "The Community Edition is free to self-host. You pay for the server instead: Hetzner's smallest shared cloud server was €5.49 to €6.49 a month (excluding VAT) on 6 December 2026, but its 1 GB of memory is tight for n8n, so a 2 GB server from €9.99 a month is the safer starting point.",
          },
          {
            type: "list",
            items: [
              "Good when you run many executions, need data to stay on your own server, or want features without plan limits.",
              "The trade-off: someone has to handle updates, backups, security and monitoring.",
              "For a small business with a few workflows, n8n Cloud Starter or Pro is usually simpler.",
            ],
          },
        ],
      },
      {
        heading: "Costs around the workflow",
        blocks: [
          {
            type: "list",
            items: [
              "AI models such as Claude, Gemini or OpenAI, billed per use by the provider.",
              "Messaging: SMS and calls through Twilio, and WhatsApp messages through Meta's WhatsApp Business Platform, which charges its own fees.",
              "Other tools the workflow uses, such as a CRM, Airtable or a scraping service.",
            ],
          },
          {
            type: "p",
            text: "For most small-business workflows these are a few pounds to a few tens of pounds a month, but AI-heavy or high-volume messaging workflows can cost more than the n8n plan itself. A good build estimates them up front.",
          },
        ],
      },
      {
        heading: "What drives the build cost",
        blocks: [
          {
            type: "list",
            items: [
              "The number of steps and branches, and the rules behind each decision.",
              "How many systems it connects, and whether they have proper APIs.",
              "Data clean-up: messy spreadsheets and inconsistent formats take time.",
              "AI steps that need careful prompts and checks so a person stays in control.",
              "Error handling: retries, alerts and what happens when a service is down.",
              "Hand-off to a person, such as a WhatsApp chat a staff member can take over.",
              "Testing with real data, and a handover so your team understands it.",
            ],
          },
        ],
      },
      {
        heading: "Example builds and what made them bigger",
        blocks: [
          {
            type: "p",
            text: "These are automation builds from my case studies. The same cost drivers apply whether a workflow is built in n8n, Zapier or Make.",
          },
          {
            type: "table",
            head: ["Build", "What it does", "What added scope"],
            rows: [
              [
                "WhatsApp AI agent",
                "Replies, qualifies, books and writes the lead to a CRM",
                "Booking slots, reminders, human take-over",
              ],
              [
                "Speed-to-lead dashboard",
                "Pulls leads from several channels and tracks response time",
                "Multiple lead sources, a live dashboard, reporting",
              ],
              [
                "Competitor price tracker",
                "Reads dealer websites daily and flags discount gaps",
                "Scraping many sites, comparisons, daily reports",
              ],
              [
                "AI dispatcher",
                "Answers calls, qualifies and books jobs",
                "Voice agent, scheduling, a dispatch dashboard",
              ],
            ],
          },
        ],
      },
      {
        heading: "How to keep the cost down",
        blocks: [
          {
            type: "list",
            items: [
              "Start with the one workflow that saves the most time, then add more.",
              "Use the tools you already pay for instead of adding new ones.",
              "Batch work where you can: one execution that handles ten records is cheaper than ten executions.",
              "Keep AI steps for the parts that need judgement; plain rules are cheaper and more predictable.",
            ],
          },
        ],
      },
    ],
    faqs: [
      {
        q: "Is n8n free?",
        a: "The self-hosted Community Edition is free; you pay only for the server. n8n Cloud is paid, from €20 a month billed annually.",
      },
      {
        q: "Do I need a developer to use n8n?",
        a: "Simple workflows can be built by anyone comfortable with tools like Zapier. Workflows with AI steps, several systems and error handling are usually faster and safer to have built.",
      },
      {
        q: "Can n8n use AI?",
        a: "Yes. n8n connects to AI models such as Claude, Gemini and OpenAI, so a workflow can classify enquiries, draft replies or extract details from messages.",
      },
      {
        q: "n8n, Zapier or Make: which is cheapest?",
        a: "It depends on volume. Because n8n counts whole workflow runs rather than individual steps, long workflows often cost less on n8n, while very small automations can be cheapest on whatever tool you already pay for.",
      },
    ],
    sources: [
      { label: "n8n pricing", href: "https://n8n.io/pricing/" },
      {
        label: "n8n Community Edition features",
        href: "https://docs.n8n.io/hosting/community-edition-features/",
      },
      {
        label: "Hetzner Cloud servers",
        href: "https://www.hetzner.com/cloud/regular-performance/",
      },
    ],
    services: [
      "n8n-ai-automation",
      "whatsapp-ai-agents",
      "lead-follow-up-automation",
    ],
    projects: [
      "whatsapp-ai-agent",
      "real-estate-speed-to-lead",
      "instant-auto-shopper",
    ],
  },
];

export function getGuide(slug: string): Guide | undefined {
  return guides.find((guide) => guide.slug === slug);
}

/** Guides that point readers to a service page. */
export function getGuidesForService(serviceSlug: string): Guide[] {
  return guides.filter((guide) => guide.services.includes(serviceSlug));
}

export function formatGuideDate(iso: string): string {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}

/** Words in the summary, sections and FAQ at 220 words a minute, at least 1. */
export function readingMinutes(guide: Guide): number {
  const text = [
    guide.summary,
    ...guide.sections.flatMap((section) =>
      section.blocks.flatMap((block) =>
        block.type === "list"
          ? block.items
          : block.type === "table"
            ? [...block.head, ...block.rows.flat()]
            : [block.text],
      ),
    ),
    ...(guide.faqs ?? []).flatMap((faq) => [faq.q, faq.a]),
  ].join(" ");
  return Math.max(1, Math.round(text.split(/\s+/).length / 220));
}
