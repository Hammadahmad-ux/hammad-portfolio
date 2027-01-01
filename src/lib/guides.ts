/**
 * Long-form guides (/guides/<slug>). Every price is quoted from the official
 * page in `sources` with the date it was checked; Hammad's own build prices
 * are never published unless he supplies them.
 */
export type GuideBlock =
  | { type: "p"; text: string }
  | { type: "list"; items: string[]; ordered?: boolean }
  | { type: "table"; head: string[]; rows: GuideCell[][]; caption?: string }
  | { type: "note"; text: string }
  // A published screenshot (see findScreen in portfolio.ts) with a caption.
  | { type: "image"; src: string; caption: string }
  | { type: "stats"; items: { value: string; label: string }[] }
  // `title` states the takeaway; `from` draws a range instead of a full bar.
  | {
      type: "bars";
      title: string;
      rows: {
        label: string;
        from?: number;
        to: number;
        display: string;
        highlight?: boolean;
      }[];
      note?: string;
    }
  | {
      type: "flow";
      title: string;
      steps: {
        icon: GuideIcon;
        title: string;
        detail?: string;
        tag?: string;
      }[];
    }
  // A made-up conversation; it always renders with an "Example" label.
  | {
      type: "chat";
      channel: "call" | "text" | "whatsapp";
      business: string;
      messages: { from: "customer" | "business"; text: string }[];
      result?: string;
    }
  | { type: "cards"; items: { icon: GuideIcon; title: string; text: string }[] }
  | { type: "checklist"; title: string; items: string[] }
  | { type: "calculator"; tool: "call-cost" | "n8n-plan" };

/** Table text, optionally with a tick, half or cross in front of it. */
export type GuideCell = string | { mark: "yes" | "part" | "no"; text: string };

export type GuideIcon =
  | "phone"
  | "chat"
  | "question"
  | "pin"
  | "calendar"
  | "bell"
  | "alert"
  | "person"
  | "clock"
  | "list"
  | "missed"
  | "mail"
  | "chart"
  | "server"
  | "cloud"
  | "spark"
  | "link"
  | "branch"
  | "shield"
  | "pencil"
  | "code"
  | "home"
  | "video"
  | "trash"
  | "card"
  | "box"
  | "stop";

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
  // A published screenshot shown under the title.
  heroImage?: string;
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
    heroImage: "/projects/home-services-ai-dispatcher/thumbnail.webp",
    title:
      "AI Receptionist for Tradesmen in the UK: How It Works and What It Costs to Run",
    metaTitle: "AI Receptionist for Tradesmen (UK): How It Works & Costs",
    description:
      "What an AI receptionist does for a UK trade business, how calls get answered and booked, its monthly running cost at December 2026 prices, and when it is worth it.",
    published: "2026-12-06",
    updated: "2026-12-25",
    summary:
      "An AI receptionist is a voice agent that answers your business calls when you cannot, asks the questions you would ask, books the job into your calendar and sends you the details. Running it costs a phone number plus a per-minute charge: at December 2026 prices, 100 three-minute calls a month comes to roughly $31 to $46. Building it is a one-off job.",
    sections: [
      {
        heading: "What an AI receptionist actually does",
        blocks: [
          {
            type: "stats",
            items: [
              {
                value: "$31 to $46",
                label: "a month for 100 three-minute calls",
              },
              { value: "$3.50", label: "a month for a UK local number" },
              { value: "$0.01", label: "a minute to receive a call" },
            ],
          },
          {
            type: "p",
            text: "It is not a phone menu. The caller talks normally and the agent replies in a natural voice, following a script you agree in advance.",
          },
          {
            type: "chat",
            channel: "call",
            business: "Smith Plumbing",
            messages: [
              {
                from: "business",
                text: "Hi, this is the booking assistant for Smith Plumbing. What do you need help with?",
              },
              {
                from: "customer",
                text: "My kitchen tap is leaking under the sink.",
              },
              {
                from: "business",
                text: "Sorry to hear that. Is water still running, or have you turned it off?",
              },
              { from: "customer", text: "I turned it off." },
              {
                from: "business",
                text: "Good. What is your postcode, so I can check we cover you?",
              },
              { from: "customer", text: "It's CM20." },
              {
                from: "business",
                text: "We do. I have Tuesday at 9:00 or 2:00. Which suits you?",
              },
            ],
            result: "Booked: Tuesday 9:00, details sent to Dan",
          },
          {
            type: "flow",
            title: "What happens on every call",
            steps: [
              {
                icon: "phone",
                title: "Answers",
                detail: "Says it is an assistant",
              },
              {
                icon: "question",
                title: "Asks the job",
                detail: "What and how urgent",
              },
              {
                icon: "pin",
                title: "Checks area",
                detail: "Address or postcode",
              },
              {
                icon: "calendar",
                title: "Books a slot",
                detail: "Or a callback",
              },
              {
                icon: "bell",
                title: "Tells you",
                detail: "Summary and CRM entry",
              },
            ],
          },
          {
            type: "note",
            text: "Real emergencies are passed straight to you.",
          },
        ],
      },
      {
        heading: "Why trades miss so many calls",
        blocks: [
          {
            type: "p",
            text: "When you are under a sink, up a ladder or driving, the call goes to voicemail, and many callers ring the next business instead. An AI receptionist does not replace you on the phone; it catches the calls you would have missed while the caller is still interested.",
          },
        ],
      },
      {
        heading: "What it connects to",
        blocks: [
          {
            type: "cards",
            items: [
              {
                icon: "phone",
                title: "Your number",
                text: "Forward every call, only missed calls, or only out of hours.",
              },
              {
                icon: "calendar",
                title: "Your calendar",
                text: "Calendly or Google Calendar, so bookings land in free slots.",
              },
              {
                icon: "list",
                title: "Your lead list",
                text: "A CRM, Airtable or Google Sheets.",
              },
              {
                icon: "bell",
                title: "Your alerts",
                text: "A text, WhatsApp or email for every job, urgent ones flagged.",
              },
            ],
          },
          {
            type: "image",
            src: "/projects/real-estate-speed-to-lead/desktop.webp",
            caption:
              "Every lead lands in one pipeline with a timestamp, as in the speed-to-lead dashboard.",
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
          { type: "calculator", tool: "call-cost" },
          {
            type: "bars",
            title: "Voice AI is the expensive minute, not the phone line",
            rows: [
              {
                label: "Voice AI, Retell AI's range",
                from: 0.07,
                to: 0.31,
                display: "$0.07 to $0.31",
                highlight: true,
              },
              {
                label: "Voice AI, Vapi's own example",
                from: 0.08,
                to: 0.13,
                display: "$0.08 to $0.13",
                highlight: true,
              },
              {
                label: "Forwarding a call to a UK mobile",
                to: 0.0305,
                display: "$0.0305",
              },
              { label: "Receiving a call", to: 0.01, display: "$0.01" },
            ],
            note: "Price per minute in US dollars, from the official pages, checked 6 December 2026.",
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
            text: "Premium voices, longer calls or a more expensive AI model push the per-minute price up.",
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
            type: "cards",
            items: [
              {
                icon: "chat",
                title: "Kinds of call",
                text: "Each type of enquiry needs its own questions.",
              },
              {
                icon: "link",
                title: "Tools connected",
                text: "Every calendar, CRM or sheet adds work.",
              },
              {
                icon: "alert",
                title: "Urgent-call rules",
                text: "Who gets called, when, and how.",
              },
              {
                icon: "phone",
                title: "Testing",
                text: "Real calls, before customers use it.",
              },
            ],
          },
          {
            type: "p",
            text: "The build is a one-off cost. A single-trade business with one calendar is a smaller job than a multi-team dispatcher with a dashboard. I send a written scope and a quote after a free call, so the price is fixed before anything is built.",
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
                { mark: "yes", text: "Day and night" },
                { mark: "part", text: "During their hours" },
                { mark: "no", text: "No" },
              ],
              [
                "Books into your calendar",
                { mark: "yes", text: "Yes" },
                { mark: "part", text: "Sometimes" },
                { mark: "no", text: "No" },
              ],
              [
                "Asks your exact questions",
                { mark: "yes", text: "From your script" },
                { mark: "part", text: "Usually a short form" },
                { mark: "no", text: "No" },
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
    heroImage: "/projects/instant-auto-shopper/thumbnail.webp",
    title: "How Much Does n8n Automation Cost in the UK? (2027)",
    metaTitle: "How Much Does n8n Automation Cost in the UK? (2027)",
    description:
      "n8n Cloud plans vs self-hosting, the running costs around a workflow, and what drives the price of a built automation, with n8n's prices checked in January 2027.",
    published: "2026-12-06",
    updated: "2027-01-01",
    summary:
      "There are two costs: running n8n and building the workflow. Running it means an n8n Cloud plan, from €20 a month billed annually for 2,500 executions, or self-hosting the free Community Edition on a small server for around €6 to €10 a month, plus any paid services the workflow calls. Building it is a one-off cost set by how many steps, systems and edge cases the workflow has.",
    sections: [
      {
        heading: "The two costs: running and building",
        blocks: [
          {
            type: "stats",
            items: [
              {
                value: "€20",
                label: "a month, n8n Cloud Starter, billed annually",
              },
              { value: "€0", label: "for the self-hosted Community Edition" },
              { value: "€9.99", label: "a month for a safer 2 GB server" },
            ],
          },
          {
            type: "cards",
            items: [
              {
                icon: "clock",
                title: "Running, every month",
                text: "The n8n plan or server, plus AI models, texts and WhatsApp messages.",
              },
              {
                icon: "code",
                title: "Building, once",
                text: "Designing the workflow, connecting tools, handling errors and testing.",
              },
            ],
          },
          {
            type: "p",
            text: "Most people only ask about the build, but the running side decides what you pay every month after launch.",
          },
        ],
      },
      {
        heading: "How much is n8n?",
        blocks: [
          {
            type: "p",
            text: "n8n Cloud costs €20 a month for Starter or €50 a month for Pro, billed annually. The self-hosted Community Edition is free, so you pay only for the server.",
          },
          { type: "calculator", tool: "n8n-plan" },
          {
            type: "p",
            text: "One execution is one full run of a workflow, however many steps it has. That is the main difference from Zapier and Make, which count each step.",
          },
          {
            type: "bars",
            title: "Pro is the cheapest per run, if you use it fully",
            rows: [
              { label: "Starter, €20 for 2,500 runs", to: 8, display: "€8.00" },
              {
                label: "Pro, €50 for 10,000 runs",
                to: 5,
                display: "€5.00",
                highlight: true,
              },
              {
                label: "Business, €667 for 40,000 runs",
                to: 16.68,
                display: "€16.68",
              },
            ],
            note: "Price per 1,000 runs with the full monthly allowance used. Worked out from n8n's pricing page, checked 1 January 2027.",
          },
          {
            type: "table",
            caption: "n8n plans, billed annually, checked 1 January 2027 (EUR)",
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
            type: "table",
            head: ["", "n8n Cloud", "Self-hosted"],
            rows: [
              [
                "Monthly cost",
                "From €20, billed annually",
                "Server from €9.99",
              ],
              [
                "Updates and backups",
                { mark: "yes", text: "Handled for you" },
                { mark: "no", text: "Someone has to do them" },
              ],
              [
                "No limit on runs",
                { mark: "no", text: "Set by your plan" },
                { mark: "yes", text: "Set by your server" },
              ],
              [
                "Data on your own server",
                { mark: "no", text: "No" },
                { mark: "yes", text: "Yes" },
              ],
              [
                "Best for",
                "A few workflows",
                "Many runs, or strict data needs",
              ],
            ],
          },
          {
            type: "p",
            text: "The Community Edition is free to self-host. You pay for the server instead: Hetzner's smallest shared cloud server was €5.49 to €6.49 a month (excluding VAT) on 6 December 2026, but its 1 GB of memory is tight for n8n, so a 2 GB server from €9.99 a month is the safer starting point.",
          },
        ],
      },
      {
        heading: "Costs around the workflow",
        blocks: [
          {
            type: "cards",
            items: [
              {
                icon: "spark",
                title: "AI models",
                text: "Claude, Gemini or OpenAI, billed per use.",
              },
              {
                icon: "chat",
                title: "Messages",
                text: "SMS and calls through Twilio, WhatsApp through Meta.",
              },
              {
                icon: "box",
                title: "Other tools",
                text: "A CRM, Airtable or a scraping service.",
              },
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
            type: "cards",
            items: [
              {
                icon: "branch",
                title: "Steps and branches",
                text: "The rules behind each decision.",
              },
              {
                icon: "link",
                title: "Systems connected",
                text: "And whether they have proper APIs.",
              },
              {
                icon: "list",
                title: "Data clean-up",
                text: "Messy spreadsheets take time.",
              },
              {
                icon: "spark",
                title: "AI steps",
                text: "Careful prompts, and checks by a person.",
              },
              {
                icon: "alert",
                title: "Error handling",
                text: "Retries, alerts, and a plan for downtime.",
              },
              {
                icon: "person",
                title: "Hand-off",
                text: "A chat your staff can take over.",
              },
              {
                icon: "shield",
                title: "Testing and handover",
                text: "Real data, and a team that understands it.",
              },
            ],
          },
        ],
      },
      {
        heading: "Example builds and what made them bigger",
        blocks: [
          {
            type: "image",
            src: "/projects/whatsapp-ai-agent/desktop.webp",
            caption:
              "The WhatsApp AI agent: replies, qualifies, books and hands the lead to the CRM.",
          },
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
            type: "cards",
            items: [
              {
                icon: "clock",
                title: "Start with one",
                text: "Pick the workflow that saves the most time.",
              },
              {
                icon: "box",
                title: "Use what you have",
                text: "Keep the tools you already pay for.",
              },
              {
                icon: "list",
                title: "Batch the work",
                text: "One run for ten records beats ten runs.",
              },
              {
                icon: "spark",
                title: "Limit the AI",
                text: "Plain rules are cheaper and more predictable.",
              },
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
  {
    slug: "missed-call-text-back-for-trades",
    heroImage: "/projects/whatsapp-ai-agent/desktop.webp",
    title: "Missed-Call Text-Back for Trades: How to Set It Up with n8n",
    metaTitle: "Missed-Call Text-Back for Trades (UK): Set It Up with n8n",
    description:
      "How a missed-call text-back works for a UK trade business, what you need to set one up with n8n and Twilio, what to write in the text, and the rules to follow.",
    published: "2026-12-06",
    updated: "2026-12-25",
    summary:
      "A missed-call text-back sends an automatic text to anyone whose call you miss, so the conversation carries on by text instead of the caller ringing a competitor. You need a phone number that can send SMS, a rule that spots unanswered calls, and a workflow tool such as n8n to send the text and log the lead. It is the simplest automation a trade business can add, and it pairs well with an AI receptionist later.",
    sections: [
      {
        heading: "How a missed-call text-back works",
        blocks: [
          {
            type: "chat",
            channel: "text",
            business: "Smith Plumbing",
            messages: [
              {
                from: "business",
                text: "Hi, it's Dan from Smith Plumbing. Sorry I missed your call, I'm on a job. What do you need help with, and what's your postcode?",
              },
              { from: "customer", text: "Hi, boiler has no hot water. CM20." },
              {
                from: "business",
                text: "Thanks. I'll call you back when I finish this job.",
              },
            ],
            result: "Lead saved, Dan notified",
          },
          {
            type: "flow",
            title: "From missed call to saved lead",
            steps: [
              {
                icon: "missed",
                title: "Call missed",
                detail: "No answer, busy or voicemail",
              },
              {
                icon: "chat",
                title: "Text goes out",
                detail: "Within seconds",
              },
              {
                icon: "person",
                title: "Customer replies",
                detail: "To your inbox or CRM",
              },
              {
                icon: "bell",
                title: "You are told",
                detail: "Notification on your phone",
              },
              {
                icon: "list",
                title: "Lead is logged",
                detail: "Time, number, answer",
              },
            ],
          },
          {
            type: "p",
            text: "The point is speed. A caller who gets a reply straight away usually waits for you; one who hears nothing usually tries the next number.",
          },
        ],
      },
      {
        heading: "What you need",
        blocks: [
          {
            type: "cards",
            items: [
              {
                icon: "phone",
                title: "A number you control",
                text: "Such as a Twilio number your existing number forwards to.",
              },
              {
                icon: "chat",
                title: "One that can send SMS",
                text: "In the UK that usually means a mobile number. Check before you buy.",
              },
              {
                icon: "branch",
                title: "A workflow tool",
                text: "I use n8n. Zapier or Make can do the same job.",
              },
              {
                icon: "list",
                title: "Somewhere for leads",
                text: "A CRM, Airtable or a Google Sheet.",
              },
            ],
          },
        ],
      },
      {
        heading: "Building it in n8n, step by step",
        blocks: [
          {
            type: "list",
            ordered: true,
            items: [
              "Point your Twilio number's call status updates to an n8n webhook, so n8n hears how each call ended.",
              "Add a check: only continue when the call status is no-answer, busy or failed, and ignore numbers you have already texted in the last few hours.",
              "Send the text through Twilio's SMS node with a short, personal message.",
              "Write a row to your CRM or sheet: caller number, time, status and that a text was sent.",
              "Notify yourself by WhatsApp, text or email so you can call back between jobs.",
              "Optional: when the customer replies, pass the reply to an AI step that asks the next question, or hand it straight to you.",
            ],
          },
          {
            type: "note",
            text: "Test it with real calls from a few different phones, including a withheld number, before you rely on it.",
          },
        ],
      },
      {
        heading: "What to write in the text",
        blocks: [
          {
            type: "p",
            text: "Keep it short, name the business, and ask one question, like the example at the top of this guide.",
          },
          {
            type: "table",
            head: ["In the text", "Why"],
            rows: [
              [
                { mark: "yes", text: "Your name or business name" },
                "It does not look like spam",
              ],
              [
                { mark: "yes", text: "Job type and postcode" },
                "The two things you need to decide who to call first",
              ],
              [
                { mark: "no", text: "An exact callback time" },
                "You may not be able to keep it",
              ],
            ],
          },
        ],
      },
      {
        heading: "The rules to follow in the UK",
        blocks: [
          {
            type: "table",
            head: ["Type of text", "Consent under PECR"],
            rows: [
              [
                "A reply about the person's own call",
                {
                  mark: "yes",
                  text: "A service message, no marketing consent needed",
                },
              ],
              [
                "Offers and newsletters",
                { mark: "no", text: "Usually need the person's consent first" },
              ],
            ],
          },
          {
            type: "p",
            text: "Store caller details as personal data under UK GDPR: keep only what you need and say so in your privacy notice.",
          },
        ],
      },
      {
        heading: "What it costs to run",
        blocks: [
          {
            type: "stats",
            items: [
              { value: "$2.50", label: "a month for a UK mobile number" },
              { value: "$0.01", label: "a minute to receive a call" },
              {
                value: "Per text",
                label: "a small charge, on Twilio's UK SMS page",
              },
            ],
          },
          {
            type: "p",
            text: "These are Twilio's official UK prices, checked on 6 December 2026. Your n8n plan is on top: see my guide on n8n automation costs.",
          },
        ],
      },
      {
        heading: "Text-back, AI receptionist or both?",
        blocks: [
          {
            type: "image",
            src: "/projects/home-services-ai-dispatcher/thumbnail.webp",
            caption:
              "The home-services AI dispatcher: calls answered, qualified and booked.",
          },
          {
            type: "table",
            head: ["", "Missed-call text-back", "AI receptionist"],
            rows: [
              [
                "Reaches the caller",
                { mark: "part", text: "By text, after the missed call" },
                { mark: "yes", text: "Live, on the call" },
              ],
              [
                "Books the job itself",
                { mark: "no", text: "You follow up" },
                { mark: "yes", text: "Into your calendar" },
              ],
              [
                "Quick to set up",
                { mark: "yes", text: "Small job" },
                { mark: "part", text: "Script, testing, integrations" },
              ],
              [
                "Running cost",
                "Number, minutes and texts",
                "Number plus per-minute voice AI",
              ],
            ],
          },
          {
            type: "p",
            text: "Many trades start with the text-back because it is quick to set up, then add an AI receptionist once they see how many calls they were missing.",
          },
        ],
      },
    ],
    faqs: [
      {
        q: "Can I use my existing mobile number?",
        a: "Not directly, because the system needs to see the call. Most people forward their existing number to a Twilio number when they do not answer, so the customer still dials the number they know.",
      },
      {
        q: "Will it text people I already know?",
        a: "Only if you let it. The workflow can skip numbers in your contacts list or anyone texted in the last few hours.",
      },
      {
        q: "Can the text be sent from WhatsApp instead?",
        a: "Yes, if the customer's number is on WhatsApp and you use the WhatsApp Business Platform, which has its own rules and fees for starting conversations.",
      },
      {
        q: "Do I need n8n, or can I use Zapier?",
        a: "Either works. n8n counts a whole run as one execution, which suits workflows with several steps; Zapier is fine if you already pay for it.",
      },
    ],
    sources: [
      {
        label: "Twilio voice pricing, United Kingdom",
        href: "https://www.twilio.com/en-us/voice/pricing/gb",
      },
      {
        label: "Twilio SMS pricing, United Kingdom",
        href: "https://www.twilio.com/en-us/sms/pricing/gb",
      },
      { label: "n8n pricing", href: "https://n8n.io/pricing/" },
    ],
    services: [
      "lead-follow-up-automation",
      "ai-voice-agents",
      "n8n-ai-automation",
    ],
    projects: ["home-services-ai-dispatcher", "whatsapp-ai-agent"],
  },
  {
    slug: "estate-agency-lead-follow-up-automation",
    heroImage: "/projects/real-estate-speed-to-lead/desktop.webp",
    title: "How to Automate Lead Follow-Up for an Estate Agency",
    metaTitle: "Estate Agency Lead Follow-Up Automation: A Practical Guide",
    description:
      "How an estate agency can capture every enquiry, reply in minutes, follow up automatically and track response times, based on a real speed-to-lead build.",
    published: "2026-12-06",
    updated: "2026-12-25",
    summary:
      "Automating lead follow-up means four things: collecting every enquiry from the website, portals and social ads into one list; sending a first reply within minutes; running a follow-up sequence that stops when the person replies; and measuring how fast the team responds. It works with the CRM you already use, and the agent who replies first usually keeps the lead.",
    sections: [
      {
        heading: "Why follow-up decides who wins the lead",
        blocks: [
          {
            type: "flow",
            title: "Four steps, one pipeline",
            steps: [
              {
                icon: "list",
                title: "Collect",
                detail: "Every enquiry in one place",
              },
              {
                icon: "chat",
                title: "Reply",
                detail: "Within minutes, day or night",
              },
              {
                icon: "mail",
                title: "Follow up",
                detail: "Stops when they answer",
              },
              {
                icon: "chart",
                title: "Measure",
                detail: "Response time by agent",
              },
            ],
          },
          {
            type: "p",
            text: "A buyer or landlord who enquires usually contacts several agents at once. The first useful reply sets the relationship. Enquiries that arrive at 9pm or during a busy viewing day are the ones most often answered late, and those are the ones automation catches.",
          },
        ],
      },
      {
        heading: "Step 1: get every enquiry into one place",
        blocks: [
          {
            type: "cards",
            items: [
              {
                icon: "code",
                title: "Website forms",
                text: "Valuations, viewings and general enquiries.",
              },
              {
                icon: "home",
                title: "Property portals",
                text: "By email or your CRM's integration.",
              },
              {
                icon: "person",
                title: "Social lead ads",
                text: "Facebook and Instagram.",
              },
              {
                icon: "phone",
                title: "WhatsApp and calls",
                text: "Including the ones you missed.",
              },
            ],
          },
          {
            type: "p",
            text: "Each enquiry is timestamped, tagged with its source and given an owner. In the speed-to-lead dashboard I built, leads from the website, Facebook, Instagram and a property portal land in a single pipeline this way.",
          },
        ],
      },
      {
        heading: "Step 2: reply within minutes, day or night",
        blocks: [
          {
            type: "chat",
            channel: "whatsapp",
            business: "Your agency",
            messages: [
              {
                from: "customer",
                text: "Hi, is the two-bed on Mill Road still available?",
              },
              {
                from: "business",
                text: "Hi, thanks for asking about Mill Road. Are you looking to buy or let, and when would you like to view?",
              },
              { from: "customer", text: "To buy. Saturday if possible." },
              {
                from: "business",
                text: "Thank you. Sarah from our team will confirm a Saturday time with you.",
              },
            ],
            result: "Viewing request passed to the agent",
          },
          {
            type: "p",
            text: "The first reply goes out automatically on the channel the person used. It confirms the property, asks one useful question and says when a person will follow up. A WhatsApp agent can go further and offer viewing or valuation slots.",
          },
        ],
      },
      {
        heading: "Step 3: a follow-up sequence that knows when to stop",
        blocks: [
          {
            type: "flow",
            title: "Example: a valuation lead that has not replied",
            steps: [
              {
                icon: "chat",
                title: "Text",
                detail: "What happens next",
                tag: "Now",
              },
              {
                icon: "phone",
                title: "Call",
                detail: "Agent books the valuation",
                tag: "Same day",
              },
              {
                icon: "mail",
                title: "Email",
                detail: "What affects your home's value",
                tag: "Day 2",
              },
              {
                icon: "chat",
                title: "Text",
                detail: "One short question",
                tag: "Day 5",
              },
              {
                icon: "stop",
                title: "Last email",
                detail: "A way to pick it up later",
                tag: "Day 10",
              },
            ],
          },
          {
            type: "p",
            text: "The sequence stops the moment the lead replies or the agent marks it as booked or lost, so nobody gets chased after they have answered.",
          },
        ],
      },
      {
        heading: "Step 4: measure response time",
        blocks: [
          {
            type: "p",
            text: "Because every lead is timestamped, response time becomes a number instead of a feeling: the time from enquiry to first human reply, by agent and by source. Add conversion by source and you can see which portals and ads actually produce instructions.",
          },
        ],
      },
      {
        heading: "Tools: use what you have",
        blocks: [
          {
            type: "cards",
            items: [
              {
                icon: "box",
                title: "Your CRM",
                text: "Keep it if it has an API or accepts webhooks.",
              },
              {
                icon: "branch",
                title: "n8n, Zapier or Make",
                text: "Moves leads between sources, messages and CRM.",
              },
              {
                icon: "chat",
                title: "Twilio and WhatsApp",
                text: "For texts, calls and WhatsApp messages.",
              },
              {
                icon: "list",
                title: "No CRM yet?",
                text: "A simple pipeline in Airtable is enough to start.",
              },
            ],
          },
        ],
      },
      {
        heading: "Mistakes to avoid",
        blocks: [
          {
            type: "table",
            head: ["Do", "Avoid"],
            rows: [
              [
                {
                  mark: "yes",
                  text: "Write in your agency's voice and sign with a name",
                },
                { mark: "no", text: "Replies that read like a robot" },
              ],
              [
                {
                  mark: "yes",
                  text: "Stop the sequence when the person replies",
                },
                { mark: "no", text: "Chasing people who already answered" },
              ],
              [
                { mark: "yes", text: "Reply about the person's own enquiry" },
                { mark: "no", text: "Newsletters and offers without opt-in" },
              ],
              [
                {
                  mark: "yes",
                  text: "Keep a person on valuation and offer calls",
                },
                { mark: "no", text: "Automating everything" },
              ],
            ],
          },
        ],
      },
    ],
    faqs: [
      {
        q: "Will this work with our CRM?",
        a: "Usually yes, if the CRM has an API or accepts webhooks. If it does not, leads can still be collected and followed up in a separate pipeline.",
      },
      {
        q: "Can portal enquiries be included?",
        a: "Yes. Portal enquiries normally arrive by email or through a CRM integration, and either route can feed the automation.",
      },
      {
        q: "Should the first reply be by text, email or WhatsApp?",
        a: "Reply on the channel the person used, and use text or WhatsApp for the first message where you have their mobile number, because it is read fastest.",
      },
      {
        q: "How do we know it is working?",
        a: "Track the response time and the conversion rate by source for a month before and after. The dashboard shows both as live figures.",
      },
    ],
    sources: [{ label: "n8n pricing", href: "https://n8n.io/pricing/" }],
    services: [
      "lead-follow-up-automation",
      "whatsapp-ai-agents",
      "n8n-ai-automation",
    ],
    projects: ["real-estate-speed-to-lead", "whatsapp-ai-agent"],
  },
  {
    slug: "whatsapp-ai-agent-build-vs-buy",
    title: "WhatsApp AI Agent: Build or Buy?",
    metaTitle: "WhatsApp AI Agent: Build or Buy? (UK Guide)",
    description:
      "How to choose between a ready-made WhatsApp chatbot and a custom WhatsApp AI agent for a UK service business, what each option gets you, and what to check first.",
    published: "2026-12-07",
    updated: "2027-01-01",
    summary:
      "Buy a ready-made tool if your questions are simple and a standard flow covers most enquiries. Build a custom agent if it must book into your own calendar or CRM, hand over cleanly to your team, and follow your own rules. Either way, WhatsApp charges per message, so count your monthly conversations before you choose.",
    heroImage: "/projects/whatsapp-ai-agent/thumbnail.webp",
    sections: [
      {
        heading: "What a WhatsApp AI agent does",
        blocks: [
          {
            type: "chat",
            channel: "whatsapp",
            business: "Garden services",
            messages: [
              { from: "customer", text: "Hi, how much to cut a hedge?" },
              {
                from: "business",
                text: "Hi, I'm the booking assistant. Roughly how long is the hedge, and what is your postcode?",
              },
              { from: "customer", text: "About 10 metres, CM17." },
              {
                from: "business",
                text: "Thanks. We can visit to quote on Wednesday at 10:00 or Friday at 2:00. Which suits you?",
              },
              { from: "customer", text: "Wednesday please." },
              {
                from: "business",
                text: "Done, Wednesday at 10:00. Reply PERSON at any time to talk to the team.",
              },
            ],
            result: "Booked, and the lead is in the CRM",
          },
          {
            type: "p",
            text: "It replies to a WhatsApp enquiry straight away, asks the questions needed to qualify the job, offers real appointment slots and passes the lead to your team. A customer can ask for a person at any point, and the conversation is handed over rather than left with a bot.",
          },
        ],
      },
      {
        heading: "Build or buy: the short comparison",
        blocks: [
          {
            type: "table",
            head: ["Question", "Buy a ready-made tool", "Build a custom agent"],
            rows: [
              [
                "Live quickly",
                { mark: "yes", text: "Vendor's templates" },
                { mark: "part", text: "Design, connect, test first" },
              ],
              [
                "Works with your calendar and CRM",
                { mark: "part", text: "Only the tools the vendor supports" },
                { mark: "yes", text: "Connected as you need" },
              ],
              [
                "Your own rules and wording",
                { mark: "part", text: "Within the vendor's options" },
                { mark: "yes", text: "Written around your services" },
              ],
              [
                "Changes later",
                "Depends on the vendor's settings",
                "Whoever maintains the workflow",
              ],
              [
                "Monthly cost",
                "Subscription plus WhatsApp charges",
                "Your tools plus WhatsApp charges, and a one-off build",
              ],
            ],
            caption:
              "A rough guide. Check each vendor's current terms and prices before you sign up.",
          },
        ],
      },
      {
        heading: "What WhatsApp charges",
        blocks: [
          {
            type: "flow",
            title: "The 24-hour window",
            steps: [
              {
                icon: "chat",
                title: "Customer writes",
                detail: "The window opens",
                tag: "Hour 0",
              },
              {
                icon: "clock",
                title: "Reply freely",
                detail: "Any wording you like",
                tag: "Up to 24 hours",
              },
              {
                icon: "mail",
                title: "Template only",
                detail: "Pre-approved by WhatsApp",
                tag: "After 24 hours",
              },
            ],
          },
          {
            type: "p",
            text: "Meta charges businesses for messages sent through the WhatsApp Business Platform. Its pricing page groups them as marketing, utility, authentication and service messages, and publishes rates per category and country. New rates took effect on 1 January 2027, and Meta can change them on the first day of each quarter. For each number, the first 1,000 service messages a month are free. Check the current rate card before you set a budget.",
          },
        ],
      },
      {
        heading: "Questions to answer before you choose",
        blocks: [
          {
            type: "checklist",
            title: "Answer these before you choose",
            items: [
              "Which calendar or CRM must the agent write to?",
              "What should happen when a customer asks for a person?",
              "Who can see the chat history, and where is it stored?",
              "How many conversations do you expect each month, and what would those cost at the current WhatsApp rates?",
              "Who fixes the flow when a question changes or a step breaks?",
            ],
          },
        ],
      },
      {
        heading: "When buying makes sense",
        blocks: [
          {
            type: "cards",
            items: [
              {
                icon: "chat",
                title: "Simple enquiries",
                text: "A standard flow covers most questions.",
              },
              {
                icon: "clock",
                title: "You need it in days",
                text: "Not weeks of design and testing.",
              },
            ],
          },
          {
            type: "p",
            text: "Keep your questions, lead fields and booking rules written down. That makes any later move to a custom build much easier.",
          },
        ],
      },
      {
        heading: "When building makes sense",
        blocks: [
          {
            type: "p",
            text: "Building is worth it when the agent must book into your own calendar, pass qualified leads into your CRM, or follow rules a standard tool cannot express. The WhatsApp AI agent I built for a service business does this: it answers the first message, qualifies the job, offers real appointment slots, confirms the booking with a reminder and writes the lead to the CRM. The team is notified, and a person takes over when the customer asks.",
          },
          {
            type: "image",
            src: "/projects/whatsapp-ai-agent/desktop.webp",
            caption:
              "The assistant conversation beside its automation workflow in the WhatsApp AI agent project.",
          },
        ],
      },
    ],
    faqs: [
      {
        q: "Can I start with a ready-made tool and move to a custom build later?",
        a: "Yes. Keep your questions, lead fields and booking rules written down. A later build starts from those notes, so it is quicker to set up and easier to check.",
      },
      {
        q: "Do I need a WhatsApp Business account?",
        a: "Yes. The agent runs on a WhatsApp Business account, so you need one before anything is connected. Meta's developer documentation covers the set-up steps.",
      },
      {
        q: "Should customers be told they are talking to an AI?",
        a: "I recommend saying so in the first message. A short, clear line avoids confusion later, and most customers just want a quick, accurate answer.",
      },
      {
        q: "Who handles messages outside working hours?",
        a: "The agent replies at any time, qualifies the enquiry and offers a slot. Your team follows up in working hours, so no lead waits until Monday.",
      },
    ],
    sources: [
      {
        label:
          "Meta: WhatsApp Business Platform pricing (checked 1 January 2027)",
        href: "https://developers.facebook.com/docs/whatsapp/pricing",
      },
    ],
    services: ["whatsapp-ai-agents", "n8n-ai-automation"],
    projects: ["whatsapp-ai-agent", "home-services-ai-dispatcher"],
  },
  {
    slug: "childrens-home-website-checklist",
    title: "What Should a Children's Home Website Include? A Checklist",
    metaTitle: "Children's Home Website Checklist (England)",
    description:
      "What to put on a children's home website in England: the statement of purpose rule, what families and placing authorities look for, a referral route and privacy checks.",
    published: "2026-12-14",
    updated: "2026-12-25",
    summary:
      "Include your statement of purpose, a plain account of your care, a referral route for placing authorities, your registration position, the team, vacancies, a complaints contact and safeguarding information. In England, a home with a website must publish the statement of purpose on it, unless the registered person considers that doing so would harm the welfare of the children.",
    heroImage: "/projects/oasis-house/thumbnail.webp",
    sections: [
      {
        heading: "Start with the statement of purpose",
        blocks: [
          {
            type: "p",
            text: "Regulation 16 of the Children's Homes (England) Regulations 2015 says that if a home has a website, the registered person must ensure a copy of the statement of purpose is published on it, unless they consider that publication would prejudice the welfare of children in the home. Schedule 1 lists what the statement covers, so it is also a good outline for your pages.",
          },
          {
            type: "table",
            head: ["The statement covers", "Where it helps on the website"],
            rows: [
              [
                "The range of needs, ages, number and sex of children",
                "A short panel near the top of the home page",
              ],
              [
                "The home's ethos, outcomes and approach",
                "An 'Our care' page in plain words",
              ],
              [
                "The accommodation and a description of the location",
                "A 'The home' page with rooms and garden",
              ],
              ["Education arrangements", "An education section"],
              [
                "Complaints contact and access to child protection policies",
                "The footer and a safeguarding page",
              ],
              [
                "Provider, responsible individual, manager and staff experience",
                "The team page",
              ],
              [
                "Admission criteria, including emergency admissions",
                "The referral page for professionals",
              ],
            ],
            caption:
              "A summary of part of Schedule 1, not the full list. Check the regulations for the exact wording.",
          },
          {
            type: "note",
            text: "This applies to England. Wales, Scotland and Northern Ireland have their own rules. This guide is about websites and is not legal advice.",
          },
        ],
      },
      {
        heading: "Give two audiences two clear routes",
        blocks: [
          {
            type: "cards",
            items: [
              {
                icon: "home",
                title: "Families",
                text: "What is daily life like, and who will look after my child?",
              },
              {
                icon: "person",
                title: "Social workers and commissioners",
                text: "Can this home meet the child's needs, and how do I refer?",
              },
            ],
          },
          {
            type: "p",
            text: "Put both routes in the top navigation, so neither has to read the other's page to find theirs.",
          },
          {
            type: "image",
            src: "/projects/oasis-house/gallery/desktop-06.webp",
            caption:
              "Oasis House keeps care information for families and a referral route for professionals apart.",
          },
        ],
      },
      {
        heading: "The checklist",
        blocks: [
          {
            type: "checklist",
            title: "Tick off your website",
            items: [
              "The statement of purpose, as a page or a clearly linked document",
              "Who the home is for: needs, age range and number of places",
              "Your approach to care, in words a parent can follow",
              "Education and daily activities",
              "A referral route for professionals: who to contact, how, and what to send",
              "Your registration position, stated honestly, including if registration is still in progress",
              "The team, with names, roles and experience",
              "Current vacancies and how to apply",
              "How to complain, and how to get the child protection and behaviour policies",
              "A privacy notice that explains what your contact forms collect",
            ],
          },
        ],
      },
      {
        heading: "Protect the children's privacy",
        blocks: [
          {
            type: "table",
            head: ["Do", "Avoid"],
            rows: [
              [
                {
                  mark: "yes",
                  text: "Show rooms, the garden and the building inside",
                },
                { mark: "no", text: "Photos of the children who live there" },
              ],
              [
                {
                  mark: "yes",
                  text: "Label illustrative photos as illustrative",
                },
                { mark: "no", text: "Stock photos that look like residents" },
              ],
              [
                { mark: "yes", text: "Describe the location in general terms" },
                {
                  mark: "no",
                  text: "The full address, without thinking it through",
                },
              ],
              [
                { mark: "yes", text: "Tell enquirers what not to send" },
                { mark: "no", text: "A child's details in an open web form" },
              ],
            ],
          },
          {
            type: "image",
            src: "/projects/oasis-house/gallery/desktop-03.webp",
            caption:
              "The Oasis House site shows the home itself, so no child needs to appear.",
          },
        ],
      },
      {
        heading: "An example",
        blocks: [
          {
            type: "p",
            text: "I built the website for Oasis House, a small children's residential home for up to two young people aged five to seventeen. It separates information for families from a referral route for professionals, keeps team, vacancies and contact in the main navigation, and shows the home's progress through Ofsted registration in the opening section.",
          },
        ],
      },
    ],
    faqs: [
      {
        q: "Does a children's home need a website?",
        a: "Regulation 16 deals with homes that have one: it says what must be published if a website exists. A website is still a practical way for families and placing authorities to check who you are before they call.",
      },
      {
        q: "Can we leave the statement of purpose off the website?",
        a: "Only where the registered person considers that publishing it would prejudice the welfare of children in the home. Make that decision deliberately and keep a note of the reason.",
      },
      {
        q: "Should the address be on the website?",
        a: "The statement of purpose includes a description of the location. I recommend describing the area rather than publishing the full street address, and agreeing this with your registered manager.",
      },
      {
        q: "How often should the website be updated?",
        a: "Update it whenever the statement of purpose is revised, and check vacancies, team names and the registration position at the same time.",
      },
    ],
    sources: [
      {
        label:
          "The Children's Homes (England) Regulations 2015, regulation 16 (checked 14 December 2026)",
        href: "https://www.legislation.gov.uk/uksi/2015/541/regulation/16",
      },
      {
        label:
          "The same regulations, Schedule 1: statement of purpose (original version, checked 14 December 2026)",
        href: "https://www.legislation.gov.uk/uksi/2015/541/schedule/1/made",
      },
    ],
    services: ["small-business-websites"],
    projects: ["oasis-house"],
  },
  {
    slug: "nextjs-vs-wordpress-vs-wix-studio",
    title: "Next.js vs WordPress vs Wix Studio for UK Small Businesses",
    metaTitle: "Next.js vs WordPress vs Wix Studio (UK)",
    description:
      "How Next.js, WordPress and Wix Studio differ for a UK small business: who edits the site, hosting, upkeep and moving away, with a real project for each.",
    published: "2026-12-18",
    updated: "2026-12-25",
    summary:
      "Choose Wix Studio if you want hosting included and a simple way to change text and photos. Choose WordPress if you want open-source software, a choice of host and are ready to keep it updated. Choose Next.js if you need custom pages or app-like features and have a developer to look after it.",
    heroImage: "/projects/access-denied/thumbnail.webp",
    sections: [
      {
        heading: "The short comparison",
        blocks: [
          {
            type: "cards",
            items: [
              {
                icon: "pencil",
                title: "You will edit it yourself",
                text: "Wix Studio: hosting included, simple text and photo changes.",
              },
              {
                icon: "server",
                title: "You want your own choice of host",
                text: "WordPress: open source, if you keep it updated.",
              },
              {
                icon: "code",
                title: "You need custom features",
                text: "Next.js: with a developer to look after it.",
              },
            ],
          },
          {
            type: "table",
            head: ["Question", "Wix Studio", "WordPress", "Next.js"],
            rows: [
              [
                "Hosting included",
                { mark: "yes", text: "On Wix's servers" },
                { mark: "no", text: "You choose a host" },
                { mark: "no", text: "You choose a host" },
              ],
              [
                "Edit without a developer",
                { mark: "yes", text: "Content-only mode" },
                { mark: "yes", text: "Admin screens" },
                { mark: "part", text: "Plan a route first" },
              ],
              [
                "Upkeep done for you",
                { mark: "yes", text: "Wix maintains hosting" },
                { mark: "part", text: "Some updates are automatic" },
                { mark: "no", text: "Your developer" },
              ],
              [
                "Move to another host",
                { mark: "part", text: "Beta export, Studio Two only" },
                { mark: "yes", text: "Yes" },
                { mark: "yes", text: "Yes" },
              ],
            ],
            caption:
              "A simple summary. The right choice depends on who will look after the site.",
          },
        ],
      },
      {
        heading: "Wix Studio: hosting included, simple editing",
        blocks: [
          {
            type: "p",
            text: "Wix says a Wix site is hosted and operated on its own servers, and lists security monitoring, HTTPS and automatic updates among the benefits. In the Studio Editor, a client can be given content mode, which allows changes such as text and photos without changing the design.",
          },
          {
            type: "p",
            text: "The trade-off is moving away. The newer Studio Two editor can export a site as React code, but Wix labels this a beta, and an exported site still loads fonts and media from Wix. Check which editor your site uses before you rely on it.",
          },
          {
            type: "image",
            src: "/projects/bovi-access/gallery/desktop-01.webp",
            caption:
              "I built the BOVI Access website on Wix Studio so the team can edit their own content.",
          },
        ],
      },
      {
        heading: "WordPress: your choice of host, with upkeep",
        blocks: [
          {
            type: "p",
            text: "WordPress is open-source software under the GPL, so you are free to run it, change it and move it to another host. The host should support PHP, a MariaDB or MySQL database and HTTPS. Open source does not mean the whole website is free: hosting, a domain and any design or development work are separate.",
          },
          {
            type: "p",
            text: "Plan for updates. WordPress can apply most minor and security updates automatically, but its documentation also advises backing up first and checking that plugins and themes are compatible.",
          },
          {
            type: "image",
            src: "/projects/access-denied/gallery/desktop-05.webp",
            caption:
              "I built the Access Denied Car Keys site, which runs on WordPress through a custom plugin, with a page for each vehicle brand.",
          },
        ],
      },
      {
        heading: "Next.js: custom builds with a developer",
        blocks: [
          {
            type: "p",
            text: "Next.js is a framework for building web applications with React. It suits sites that need their own design and behaviour, such as a product flow, a customer area or links to other systems. It is not a drag-and-drop builder, so agree early how text and images will be changed and who will do it.",
          },
          {
            type: "p",
            text: "It can run on a Node.js server or in a Docker container with all features, or be exported as static files with limited features. That gives you a choice of host, but someone technical has to set it up.",
          },
          {
            type: "image",
            src: "/projects/lockabea/gallery/desktop-01.webp",
            caption:
              "I built the Lockabea storefront with Next.js to explain a new product and take visitors to a pre-order.",
          },
        ],
      },
      {
        heading: "Questions to answer before you choose",
        blocks: [
          {
            type: "checklist",
            title: "Answer these before you choose",
            items: [
              "Who will change text, photos and prices, and how often?",
              "Who will handle updates, backups and faults after launch?",
              "Do you need anything beyond pages and an enquiry form, such as accounts, payments or a custom process?",
              "If you change supplier, what can you take with you: the domain, the content and the code?",
              "What are the yearly costs for hosting, plans, plugins and support? Check current prices on each official site, as they can change and vary by region.",
            ],
          },
          {
            type: "note",
            text: "None of the three gets you found on Google by itself. Clear pages, useful content and working contact routes matter on every platform.",
          },
        ],
      },
    ],
    faqs: [
      {
        q: "Which is best for a small local business?",
        a: "Start with who will look after it. If that is you and the site is a few pages, a hosted builder such as Wix Studio is a sensible choice. WordPress or Next.js make more sense when you have someone to maintain the site.",
      },
      {
        q: "Can I move a Wix site to another host?",
        a: "Wix's help centre says a Wix site has to be hosted on Wix's servers. Studio Two has a beta code export, but the exported site still depends on Wix for fonts, media and business features.",
      },
      {
        q: "Is WordPress free?",
        a: "The software is open source and free to use. You still pay for hosting and a domain, and possibly for themes, plugins or a developer.",
      },
      {
        q: "Is Next.js better for SEO?",
        a: "Not automatically. It gives a developer control over how pages are built, but rankings depend on much more than the framework.",
      },
    ],
    sources: [
      {
        label: "Next.js documentation (checked 18 December 2026)",
        href: "https://nextjs.org/docs",
      },
      {
        label: "Next.js: Deploying (checked 18 December 2026)",
        href: "https://nextjs.org/docs/app/getting-started/deploying",
      },
      {
        label: "WordPress: About (checked 18 December 2026)",
        href: "https://wordpress.org/about/",
      },
      {
        label: "WordPress: Requirements (checked 18 December 2026)",
        href: "https://wordpress.org/about/requirements/",
      },
      {
        label: "WordPress: Updating WordPress (checked 18 December 2026)",
        href: "https://wordpress.org/documentation/article/updating-wordpress/",
      },
      {
        label:
          "Wix Help Center: exporting or embedding your site (checked 18 December 2026)",
        href: "https://support.wix.com/en/article/exporting-or-embedding-your-wix-site-elsewhere",
      },
      {
        label:
          "Wix Help Center: how clients edit their site (checked 18 December 2026)",
        href: "https://support.wix.com/en/article/studio-editor-understanding-how-clients-edit-their-site",
      },
      {
        label:
          "Wix developer docs: exporting a Studio Two site (checked 18 December 2026)",
        href: "https://dev.wix.com/docs/studio-two/code-your-site/export-your-site/about-exporting-your-site-to-code",
      },
    ],
    services: ["small-business-websites"],
    projects: ["access-denied", "bovi-access", "lockabea"],
  },
  {
    slug: "training-academy-website-and-app",
    heroImage: "/projects/alter-academy-app/thumbnail.webp",
    title: "Building a Website and App for a Training Academy: What Goes Where",
    metaTitle: "Training Academy Website and App: What Goes Where",
    description:
      "How to split work between a training academy's website and its app: course booking, video lessons, member tools, community, and the app store rules to plan for.",
    published: "2026-12-21",
    updated: "2026-12-25",
    summary:
      "Use the website to win new students: courses, dates, prices, proof and a clear way to book. Use an app for people who have already joined: video lessons, tools they need on the job and a community. Plan account deletion and in-app purchase rules before you build, because both app stores check them.",
    sections: [
      {
        heading: "Two products, two jobs",
        blocks: [
          {
            type: "flow",
            title: "One student, two products",
            steps: [
              {
                icon: "question",
                title: "Finds you",
                detail: "On Google",
                tag: "Website",
              },
              {
                icon: "list",
                title: "Compares",
                detail: "Courses, dates, prices",
                tag: "Website",
              },
              {
                icon: "calendar",
                title: "Books",
                detail: "A clear button",
                tag: "Website",
              },
              {
                icon: "video",
                title: "Learns",
                detail: "Video lessons",
                tag: "App",
              },
              {
                icon: "chat",
                title: "Stays",
                detail: "Tools and community",
                tag: "App",
              },
            ],
          },
          {
            type: "p",
            text: "A visitor to the website is deciding whether to train with you. A member opening the app has already decided and wants to get something done. Trying to serve both in one place usually makes both harder to use.",
          },
          {
            type: "table",
            head: ["What people need", "Website", "App"],
            rows: [
              [
                "Find your academy on Google",
                { mark: "yes", text: "Yes" },
                { mark: "no", text: "No" },
              ],
              [
                "Compare courses, dates and prices",
                { mark: "yes", text: "Yes" },
                { mark: "part", text: "Optional" },
              ],
              [
                "Read reviews and watch student videos",
                { mark: "yes", text: "Yes" },
                { mark: "part", text: "Optional" },
              ],
              [
                "Work through video lessons",
                { mark: "part", text: "Possible" },
                { mark: "yes", text: "Yes" },
              ],
              [
                "Use tools during a job, on a weak signal",
                { mark: "no", text: "Hard" },
                { mark: "yes", text: "Yes" },
              ],
              [
                "Message other members",
                { mark: "part", text: "Possible" },
                { mark: "yes", text: "Yes" },
              ],
            ],
          },
        ],
      },
      {
        heading: "What the website should do first",
        blocks: [
          {
            type: "checklist",
            title: "Check your academy's website",
            items: [
              "Lead with your main course and the next intake date",
              "Give every course its own clear length, price and booking button",
              "Show proof: student reviews, video reviews and photos of the real workshop",
              "Answer the practical questions, such as class size and what support comes afterwards",
              "Make it easy to reach on a phone",
            ],
          },
          {
            type: "image",
            src: "/projects/alter-academy/gallery/desktop-02.webp",
            caption:
              "Alter Academy lays out each course with its price and a booking button.",
          },
        ],
      },
      {
        heading: "What belongs in the app",
        blocks: [
          {
            type: "cards",
            items: [
              {
                icon: "video",
                title: "Video courses",
                text: "They remember where each member stopped.",
              },
              {
                icon: "pin",
                title: "Reference tools",
                text: "What members look up while working.",
              },
              {
                icon: "list",
                title: "Job management",
                text: "If students go on to run their own work.",
              },
              {
                icon: "chat",
                title: "Community",
                text: "Chat or a feed, with moderation.",
              },
              {
                icon: "pencil",
                title: "Admin panel",
                text: "Your team changes content without a developer.",
              },
            ],
          },
          {
            type: "p",
            text: "Start from a normal working day for your members. If they work in vans, workshops or basements, decide early what must work without a good signal.",
          },
        ],
      },
      {
        heading: "App store rules to plan before you build",
        blocks: [
          {
            type: "cards",
            items: [
              {
                icon: "trash",
                title: "Account deletion",
                text: "Both stores require it inside the app. Google Play also needs a web link.",
              },
              {
                icon: "card",
                title: "Digital content",
                text: "Apple generally requires in-app purchase, with exceptions by country.",
              },
              {
                icon: "box",
                title: "Physical goods",
                text: "Tools you post to a student are paid for by other methods.",
              },
              {
                icon: "person",
                title: "Existing members",
                text: "Plan how they sign in without losing their account.",
              },
            ],
          },
          {
            type: "note",
            text: "These rules change. Read the current store pages before you decide how to charge, especially for online classes and course access.",
          },
        ],
      },
      {
        heading: "An example",
        blocks: [
          {
            type: "stats",
            items: [
              {
                value: "About 1 month",
                label: "from the first screen to a live App Store release",
              },
              { value: "2 stores", label: "App Store and Google Play" },
              { value: "1 codebase", label: "built with Flutter" },
            ],
          },
          {
            type: "p",
            text: "I built the website and the app for Alter Academy, which trains auto locksmiths in the UK. The website explains the courses and takes people towards booking. The app holds step-by-step video courses, lock pick search by car make, model and year, a job CRM, community chat and the shop, with an admin panel behind it. It saves work offline and syncs once the phone is back online.",
          },
          {
            type: "image",
            src: "/projects/alter-academy-app/gallery/02-course-modules.webp",
            caption: "Video courses in the Alter Academy app, step by step.",
          },
        ],
      },
    ],
    faqs: [
      {
        q: "Does a training academy need an app as well as a website?",
        a: "Not at the start. A clear website with booking comes first. An app is worth it when members keep coming back for lessons, tools or each other after they have joined.",
      },
      {
        q: "Should we build for iPhone and Android separately?",
        a: "You do not have to. A cross-platform framework such as Flutter uses one codebase for both, which is how the Alter Academy app is built.",
      },
      {
        q: "Who updates the courses?",
        a: "Your own team should, through an admin panel. Ask for one in the first scope, along with tools to manage members and moderate posts.",
      },
      {
        q: "Can members delete their account?",
        a: "They must be able to. Apple and Google both require it for apps that let people create accounts, so include it from the first version.",
      },
    ],
    sources: [
      {
        label:
          "Apple App Review Guidelines, 3.1 (payments) and 5.1.1(v) (account deletion), checked 21 December 2026",
        href: "https://developer.apple.com/app-store/review/guidelines/",
      },
      {
        label:
          "Google Play account deletion requirements (checked 21 December 2026)",
        href: "https://support.google.com/googleplay/android-developer/answer/13327111",
      },
    ],
    services: ["app-development", "small-business-websites"],
    projects: ["alter-academy-app", "alter-academy"],
  },
  {
    slug: "ai-voice-dispatcher-for-home-services",
    title: "How an AI Voice Dispatcher Works for Home Service Businesses",
    metaTitle: "AI Voice Dispatcher for Home Services: How It Works",
    description:
      "What happens between a customer's call and a booked job: call answering, qualifying questions, scheduling, dispatch tracking, team alerts and the handover to a person.",
    published: "2026-12-25",
    updated: "2026-12-25",
    summary:
      "An AI voice dispatcher answers an inbound call, asks what the job is, records the customer's details, books a slot in your calendar and tells your team. It does not replace your dispatcher's judgement. Urgent, unclear or unusual calls should go to a person, with the notes already taken.",
    sections: [
      {
        heading: "From ringing phone to booked job",
        blocks: [
          {
            type: "flow",
            title: "One call, five steps",
            steps: [
              {
                icon: "phone",
                title: "Call answered",
                detail: "When you cannot pick up",
              },
              {
                icon: "question",
                title: "Job qualified",
                detail: "What, where, how urgent",
              },
              {
                icon: "pin",
                title: "Area checked",
                detail: "Services and postcode",
              },
              {
                icon: "calendar",
                title: "Slot booked",
                detail: "Or a message taken",
              },
              {
                icon: "bell",
                title: "Team notified",
                detail: "Job saved with details",
              },
            ],
          },
          {
            type: "p",
            text: "For a home service business a missed call is often a missed job, because the caller moves on to the next number. A dispatcher agent covers the calls you cannot take while you are on a job, driving or closed.",
          },
          {
            type: "chat",
            channel: "call",
            business: "Your business",
            messages: [
              {
                from: "business",
                text: "Hello, you are speaking to the booking assistant. What has gone wrong?",
              },
              {
                from: "customer",
                text: "The heating is off and we have a baby at home.",
              },
              {
                from: "business",
                text: "I will treat that as urgent. What is your postcode and the best number to reach you?",
              },
              { from: "customer", text: "SS14, and this number is fine." },
              {
                from: "business",
                text: "Thank you. I am passing this to the on-call engineer now, with your details.",
              },
            ],
            result: "Job saved, team notified",
          },
        ],
      },
      {
        heading: "The questions it should ask",
        blocks: [
          {
            type: "p",
            text: "Keep the call short. Ask only what your team needs to decide who goes, when and with what.",
          },
          {
            type: "table",
            head: ["Question", "Why it matters"],
            rows: [
              ["What is the problem?", "Job type, skills and parts needed"],
              [
                "What is the address or postcode?",
                "Whether you cover it and travel time",
              ],
              [
                "How urgent is it?",
                "Today, this week, or a person straight away",
              ],
              ["Name and best phone number", "So you can confirm or call back"],
              [
                "When can someone be there?",
                "Picks a slot that will actually work",
              ],
            ],
          },
        ],
      },
      {
        heading: "What sits behind the voice",
        blocks: [
          {
            type: "p",
            text: "The voice is the small part. The value is in what happens to the details afterwards. In the Home Services AI Dispatcher project, the workflow uses these tools:",
          },
          {
            type: "table",
            head: ["Step", "Tool in this project"],
            rows: [
              ["Inbound calls", "Twilio"],
              ["Booking the job", "Calendly"],
              [
                "Calls, leads, jobs and customers",
                "Airtable and Google Sheets",
              ],
              ["Notifying the team", "Zapier"],
            ],
          },
          {
            type: "p",
            text: "A web dashboard brings calls, leads, jobs, customers, team and analytics into one place, so the office does not have to search through several apps. If you already run your work in another system, the agent should write to that rather than add a second list.",
          },
        ],
      },
      {
        heading: "When a person must take over",
        blocks: [
          {
            type: "cards",
            items: [
              {
                icon: "alert",
                title: "It sounds dangerous",
                text: "A gas smell, or water near electrics. Give the right emergency contact and alert your team.",
              },
              {
                icon: "chat",
                title: "A complaint",
                text: "Or a dispute about an earlier job.",
              },
              {
                icon: "person",
                title: "They ask for a person",
                text: "Transfer the call or take a message.",
              },
              {
                icon: "question",
                title: "Two failed attempts",
                text: "The agent has not understood the request twice.",
              },
            ],
          },
          {
            type: "p",
            text: "Write these rules down before anyone builds the agent.",
          },
          {
            type: "note",
            text: "Tell callers they are speaking to an automated assistant, and say so if the call is recorded. Data protection rules apply to the names, numbers and addresses you collect; in the UK check the ICO's guidance.",
          },
        ],
      },
      {
        heading: "How to start small",
        blocks: [
          {
            type: "flow",
            title: "Four steps, in this order",
            steps: [
              {
                icon: "clock",
                title: "Out of hours only",
                detail: "Or unanswered calls",
                tag: "First",
              },
              {
                icon: "list",
                title: "Read the notes",
                detail: "Daily, fix confusing questions",
                tag: "Two weeks",
              },
              {
                icon: "calendar",
                title: "Add booking",
                detail: "Once notes are reliable",
                tag: "Next",
              },
              {
                icon: "phone",
                title: "Busy hours",
                detail: "If the team wants it",
                tag: "Later",
              },
            ],
          },
        ],
      },
    ],
    faqs: [
      {
        q: "Does an AI dispatcher replace office staff?",
        a: "No. It covers calls that would be missed and does the first round of questions. People still handle urgent, complex and sensitive calls.",
      },
      {
        q: "Can it book straight into my calendar?",
        a: "Yes, if your calendar or job system can be connected. Limit it to the job types and time slots you are happy to have booked without checking.",
      },
      {
        q: "What if the caller does not want to talk to a machine?",
        a: "Offer a way out early: transfer to a person when one is free, or take a message and call back.",
      },
      {
        q: "Can I keep my current phone number?",
        a: "Usually you can forward calls from your current number when you do not answer. Check the options with your phone provider.",
      },
    ],
    services: ["ai-voice-agents", "lead-follow-up-automation"],
    projects: ["home-services-ai-dispatcher"],
    heroImage: "/projects/home-services-ai-dispatcher/thumbnail.webp",
  },
  {
    slug: "website-down-what-to-do-first",
    heroImage: "/guide-covers/website-down.webp",
    title: "My Website Broke: What a Small Business Should Do First",
    metaTitle: "Website Down? What a Small Business Should Do First",
    description:
      "A calm order of steps when your business website stops loading or taking bookings: how to check, who to call, what to tell customers and how to stop it happening again.",
    published: "2026-12-29",
    updated: "2026-12-29",
    summary:
      "First check the site on your phone with Wi-Fi off, so you know whether it is down for everyone. Take a screenshot of the exact error. Then give customers another way to book, check that your domain and hosting are paid, and contact your host or developer with the error, the time it started and what changed last.",
    sections: [
      {
        heading: "The first 15 minutes",
        blocks: [
          {
            type: "flow",
            title: "Five steps, in this order",
            steps: [
              {
                icon: "phone",
                title: "Check on mobile data",
                detail: "Is it down for everyone?",
              },
              {
                icon: "pencil",
                title: "Save the error",
                detail: "Screenshot and time",
              },
              {
                icon: "chat",
                title: "Tell customers",
                detail: "Give them a phone number",
              },
              {
                icon: "card",
                title: "Check the bills",
                detail: "Domain and hosting",
              },
              {
                icon: "person",
                title: "Call for help",
                detail: "Host or developer",
              },
            ],
          },
          {
            type: "p",
            text: "If the site opens on mobile data but not on your office Wi-Fi, the website is probably fine and the problem is your connection or browser. If it fails on both, treat it as down.",
          },
          {
            type: "p",
            text: "Do not start deleting things or reinstalling. A site that is broken but complete is usually much easier to repair than one with files missing.",
          },
        ],
      },
      {
        heading: "What the error message is telling you",
        blocks: [
          {
            type: "table",
            head: ["What you see", "Likely area", "Who to contact first"],
            rows: [
              [
                "The browser cannot find the site",
                "Domain expired or its settings changed",
                "The company you bought the domain from",
              ],
              [
                "“Your connection is not private”",
                "The security certificate has expired or does not match",
                "Your hosting company",
              ],
              [
                "500, 502 or 503 error",
                "The server or the site's code",
                "Your hosting company, then a developer",
              ],
              [
                "“There has been a critical error on this website”",
                "WordPress: often a plugin, theme or PHP version",
                "Whoever looks after your WordPress site",
              ],
              [
                "“Briefly unavailable for scheduled maintenance”",
                "WordPress: an update that may not have finished",
                "Whoever looks after your WordPress site",
              ],
              [
                "A red “Dangerous” warning, or pages you did not write",
                "The site may have been hacked",
                "A developer, the same day",
              ],
              [
                "The site loads but bookings do not arrive",
                "The form, the booking tool or email delivery",
                "A developer or the booking tool's support",
              ],
            ],
          },
          {
            type: "note",
            text: "On WordPress, check the site admin's email inbox. When there is a critical error, WordPress may have sent details about it there.",
          },
        ],
      },
      {
        heading: "Keep taking bookings while it is down",
        blocks: [
          {
            type: "p",
            text: "Customers mostly want to know that you are open and how to reach you. You can tell them without touching the website.",
          },
          {
            type: "cards",
            items: [
              {
                icon: "pin",
                title: "Google Business Profile",
                text: "Check that your phone number and hours are right, and post a short update.",
              },
              {
                icon: "chat",
                title: "Social pages",
                text: "Pin one post: we are open, the website is being fixed, call or message us here.",
              },
              {
                icon: "mail",
                title: "Recent customers",
                text: "Bookings may have failed quietly. Contact anyone you were expecting to hear from.",
              },
              {
                icon: "stop",
                title: "Paid ads",
                text: "Pause ads that send people to the broken pages.",
              },
            ],
          },
          {
            type: "chat",
            channel: "text",
            business: "Your business",
            messages: [
              {
                from: "customer",
                text: "Hi, your website is not loading. Are you open tonight?",
              },
              {
                from: "business",
                text: "Yes, we are open until 10. The website is being fixed. What time and how many people? I can book you in here.",
              },
              { from: "customer", text: "7:30, table for four please." },
              {
                from: "business",
                text: "Booked for 7:30, four people. See you tonight.",
              },
            ],
            result: "Booking kept, no website needed",
          },
        ],
      },
      {
        heading: "What to send the person who will fix it",
        blocks: [
          {
            type: "checklist",
            title: "Have this ready before you call",
            items: [
              "The web address and a screenshot of the error",
              "When it last worked, and when you noticed the problem",
              "What changed recently: an update, a new plugin, a new form, a domain move",
              "The names of your domain company and hosting company",
              "Whether you have a backup, and its date",
              "Which part matters most, such as bookings, the menu or the phone number",
            ],
          },
          {
            type: "p",
            text: "Give a helper their own login where you can, and remove it when the work is finished. Avoid sending your main password in a message.",
          },
        ],
      },
      {
        heading: "How long can it stay down?",
        blocks: [
          {
            type: "p",
            text: "For customers, every hour counts. Google is more patient, but not forever: it slows its crawling when a server returns errors and keeps pages already in its index at first, then drops pages that keep failing.",
          },
          {
            type: "p",
            text: "If you must take the whole site offline, Google's advice is to return a temporary 503 status for one or two days at most, not an empty page or a “not found” error.",
          },
          {
            type: "bars",
            title: "An expired .com gives you a short window to recover it",
            rows: [
              {
                label: "Redemption period: you can still restore it",
                to: 30,
                display: "30 days",
                highlight: true,
              },
              {
                label: "Pending delete: it can no longer be restored",
                to: 5,
                display: "5 days",
              },
            ],
            note: "ICANN's rules for domains such as .com, counted from when the registrar deletes the name. After that anyone can register it. Domains ending in .uk follow separate rules, so ask your domain company.",
          },
        ],
      },
      {
        heading: "If it was hacked",
        blocks: [
          {
            type: "flow",
            title: "Clean first, then ask Google to look again",
            steps: [
              {
                icon: "shield",
                title: "Change passwords",
                detail: "Hosting, site, email",
              },
              {
                icon: "server",
                title: "Clean or restore",
                detail: "From a good backup",
              },
              {
                icon: "code",
                title: "Close the gap",
                detail: "Update what let them in",
              },
              {
                icon: "chart",
                title: "Request a review",
                detail: "In Search Console",
                tag: "Days to weeks",
              },
            ],
          },
          {
            type: "p",
            text: "Google says a security review can take from a few days to a few weeks, so fix every affected page before you ask for one.",
          },
          {
            type: "note",
            text: "If customer details may have been exposed, UK data protection law may require you to tell the data protection regulator within 72 hours of becoming aware of it. Check the regulator's guidance straight away.",
          },
        ],
      },
      {
        heading: "A real example: Wiggles Pizza",
        blocks: [
          {
            type: "p",
            text: "Wiggles Pizza came to me when their website was having trouble loading and receiving bookings. I worked on it with them over 24 hours and got it running again. Stephanie Cameron from Wiggles Pizza talks about it in a video review on the home page of this site.",
          },
          {
            type: "stats",
            items: [
              { value: "2", label: "problems: loading and bookings" },
              { value: "24 hours", label: "to get the site running again" },
            ],
          },
        ],
      },
      {
        heading: "Stop it happening again",
        blocks: [
          {
            type: "checklist",
            title: "Set these up once the site is back",
            items: [
              "Turn on auto-renew for the domain and hosting, and check the card on file",
              "Use an email address you read for renewal notices",
              "Keep the domain in the business's own account",
              "Set up automatic backups and test restoring one",
              "Add a free uptime monitor that emails you when the site stops responding",
              "Send yourself a test booking every week",
              "Write down who to call, and keep it somewhere other than the website",
            ],
          },
        ],
      },
    ],
    faqs: [
      {
        q: "How do I know if my website is down for everyone?",
        a: "Open it on your phone with Wi-Fi turned off, and ask someone in another place to try. If it fails for both of you, it is down.",
      },
      {
        q: "Should I call my hosting company or a developer?",
        a: "Call the host first if the whole site is unreachable or shows a server error, because they can see whether the server or the account is the problem. Call a developer if the host says the server is fine, or if one part such as a booking form has stopped working.",
      },
      {
        q: "Will I lose my Google rankings?",
        a: "A short outage is unlikely to do lasting harm. Google keeps pages in its index at first when a server returns errors, but removes pages that keep failing, so do not leave it for weeks.",
      },
      {
        q: "Can I just restore a backup?",
        a: "Often yes, but save a copy of the broken site first. A restore can lose orders or bookings made since the backup, and if an old plugin caused the problem it may come back.",
      },
    ],
    sources: [
      {
        label: "Google: how HTTP status codes affect its crawlers",
        href: "https://developers.google.com/crawling/docs/troubleshooting/http-status-codes",
      },
      {
        label: "Google: temporarily pause or disable a website",
        href: "https://developers.google.com/search/docs/crawling-indexing/pause-online-business",
      },
      {
        label: "Google: Security Issues report",
        href: "https://support.google.com/webmasters/answer/9044101",
      },
      {
        label: "WordPress: common errors",
        href: "https://developer.wordpress.org/advanced-administration/wordpress/common-errors/",
      },
      {
        label: "ICANN: domain name renewals and expiration",
        href: "https://www.icann.org/resources/pages/domain-name-renewal-expiration-faqs-2018-12-07-en",
      },
      {
        label: "UK GDPR, Article 33: reporting a personal data breach",
        href: "https://www.legislation.gov.uk/eur/2016/679/article/33",
      },
    ],
    services: ["small-business-websites"],
    projects: ["access-denied", "oakbridge-care-services"],
  },
  {
    slug: "whatsapp-ai-agent-with-n8n",
    title: "WhatsApp AI Agent with n8n: What to Get Right Before You Go Live",
    metaTitle: "WhatsApp AI Agent with n8n: Go-Live Checklist",
    description:
      "How to run a WhatsApp AI agent on n8n for real customers: moving your number safely, handing chats to a person, duplicate messages, the 24-hour window and error alerts.",
    published: "2026-12-31",
    updated: "2027-01-01",
    summary:
      "The AI reply is the easy part. Before a WhatsApp agent on n8n talks to real customers, settle five things: how your number moves to Meta's platform, how a person takes over a chat, how duplicate messages are ignored, what happens after the 24-hour window closes, and who gets an alert when the workflow fails.",
    heroImage: "/projects/whatsapp-ai-agent/desktop.webp",
    sections: [
      {
        heading: "How the pieces fit together",
        blocks: [
          {
            type: "flow",
            title: "One message through the workflow",
            steps: [
              {
                icon: "chat",
                title: "Message arrives",
                detail: "Meta calls your n8n webhook",
              },
              {
                icon: "shield",
                title: "Safety checks",
                detail: "Seen before? Person in charge?",
              },
              {
                icon: "spark",
                title: "AI agent replies",
                detail: "Your questions, your rules",
              },
              {
                icon: "calendar",
                title: "Booking or CRM",
                detail: "Slot offered, lead saved",
              },
              {
                icon: "bell",
                title: "Team told",
                detail: "With the full conversation",
              },
            ],
          },
          {
            type: "p",
            text: "The second step is easy to skip in a demo. It is the one that stops customers getting the same answer twice, or a bot talking over your staff.",
          },
        ],
      },
      {
        heading: "Move your number without losing chats",
        blocks: [
          {
            type: "table",
            head: [
              "",
              "Delete and register again",
              "Onboard through a partner",
            ],
            rows: [
              [
                "Chat history",
                { mark: "no", text: "Lost" },
                { mark: "yes", text: "Kept" },
              ],
              [
                "WhatsApp Business app on your phone",
                { mark: "no", text: "Stops working for that number" },
                { mark: "yes", text: "Works alongside the agent" },
              ],
              [
                "Broadcast lists in the app",
                { mark: "no", text: "Gone with the app" },
                { mark: "part", text: "Become read-only" },
              ],
              [
                "Good for",
                "A new or spare number",
                "A number your customers already use",
              ],
            ],
            caption:
              "From Meta's migration and onboarding pages, checked 31 December 2026.",
          },
          {
            type: "note",
            text: "Back up your chats before you touch the number. Meta says deleting the account loses your message history. Testing on a spare number first is the safest start.",
          },
        ],
      },
      {
        heading: "Let a person take over, and make the bot go quiet",
        blocks: [
          {
            type: "chat",
            channel: "whatsapp",
            business: "Your business",
            messages: [
              {
                from: "customer",
                text: "The engineer left and it is still leaking. I want to speak to someone.",
              },
              {
                from: "business",
                text: "I'm sorry about that. I am passing you to the team now, with this conversation. Someone will reply here.",
              },
              { from: "customer", text: "Thank you." },
              {
                from: "business",
                text: "Hi, this is Sam from the office. I have your job open. Can you send me a photo of the leak?",
              },
            ],
            result: "Bot paused for this customer, team in charge",
          },
          {
            type: "p",
            text: "WhatsApp's business policy allows automation, but says customers must have a prompt, clear and direct way to reach a person. In the workflow that means one saved setting per customer: bot on, or person in charge. Check it before every reply.",
          },
          {
            type: "cards",
            items: [
              {
                icon: "person",
                title: "They ask for a person",
                text: "Any wording, in any message, not only a keyword.",
              },
              {
                icon: "alert",
                title: "A complaint or a risk",
                text: "Hand over at once and alert the team.",
              },
              {
                icon: "question",
                title: "Two failed tries",
                text: "If the agent has misunderstood twice, stop guessing.",
              },
              {
                icon: "clock",
                title: "Switch it back on",
                text: "Decide who does it, or after how many quiet hours.",
              },
            ],
          },
        ],
      },
      {
        heading: "Five faults that only appear with real customers",
        blocks: [
          {
            type: "table",
            head: ["What you see", "Why it happens", "The fix"],
            rows: [
              [
                "The same answer sent twice",
                "Meta resends a message for up to 7 days if delivery fails, so copies can arrive",
                "Save each message ID and skip any you have already handled",
              ],
              [
                "It works in testing, then goes silent live",
                "WhatsApp allows one webhook per app, so the test address replaces the live one",
                "Use a separate Meta app and number for testing",
              ],
              [
                "Messages never start the workflow, and n8n shows no error",
                "The Meta app is not subscribed to your WhatsApp Business account",
                "Check the subscription using the steps in n8n's documentation",
              ],
              [
                "The agent forgets what was said",
                "Chat memory is missing, or not saved for each customer",
                "Store memory in a database, with the phone number as the key",
              ],
              [
                "Replies stop next month",
                "The free message allowance is used up and no payment method is set",
                "Add a payment method in Meta's Billing Hub before launch",
              ],
            ],
            caption:
              "Causes in rows 1, 2, 3 and 5 come from the Meta and n8n documentation listed below.",
          },
        ],
      },
      {
        heading: "Plan for the 24-hour window and the bill",
        blocks: [
          {
            type: "stats",
            items: [
              {
                value: "24 hours",
                label: "to reply freely, restarted by each customer message",
              },
              {
                value: "1,000",
                label: "free service messages a month for each number",
              },
              {
                value: "7 days",
                label: "Meta keeps retrying a failed delivery",
              },
            ],
          },
          {
            type: "bars",
            title: "Only messages after the first 1,000 replies are charged",
            rows: [
              {
                label: "Quiet month: 800 replies",
                to: 0,
                display: "0 charged",
              },
              {
                label: "Busy month: 1,500 replies",
                to: 500,
                display: "500 charged",
              },
              {
                label: "Very busy month: 3,000 replies",
                to: 2000,
                display: "2,000 charged",
                highlight: true,
              },
            ],
            note: "Examples of service messages, which are ordinary replies inside the 24-hour window. Templates are charged separately. Meta's latest rates took effect on 1 January 2027, so check the current UK rate.",
          },
          {
            type: "p",
            text: "Appointment reminders usually go out after the window has closed, so they need a template approved by WhatsApp. Write those templates early. And because every reply counts, one clear message is better than three short ones.",
          },
        ],
      },
      {
        heading: "Know when it breaks",
        blocks: [
          {
            type: "flow",
            title: "An error workflow in n8n",
            steps: [
              {
                icon: "alert",
                title: "A step fails",
                detail: "Calendar, CRM or AI model",
              },
              {
                icon: "branch",
                title: "Error workflow runs",
                detail: "Set in workflow settings",
              },
              {
                icon: "bell",
                title: "You get an alert",
                detail: "Email or Slack",
              },
              {
                icon: "person",
                title: "Someone replies",
                detail: "The customer is not left waiting",
              },
            ],
          },
          {
            type: "p",
            text: "An error workflow cannot warn you about a message that never arrived. Send a test message from another phone every day, or have a second workflow warn you when no messages have come in for an unusual length of time.",
          },
        ],
      },
      {
        heading: "Go-live checklist",
        blocks: [
          {
            type: "checklist",
            title: "Tick these before real customers use it",
            items: [
              "Chats are backed up and the number has been moved",
              "Asking for a person works, and the bot stays quiet afterwards",
              "Sending the same message twice gets one answer",
              "Booking offers only slots that are really free",
              "Reminder templates are approved by WhatsApp",
              "A payment method is set in Meta's Billing Hub",
              "A failed step sends an alert to a named person",
              "The first message says it is an automated assistant",
              "You know where chats are stored and who can read them",
            ],
          },
          {
            type: "p",
            text: "The WhatsApp AI agent in my portfolio follows the same path: it replies straight away, qualifies the job, offers real slots, sends a reminder and writes the lead to the CRM. A customer can ask for a person at any point.",
          },
        ],
      },
    ],
    faqs: [
      {
        q: "Can I keep using the WhatsApp Business app on my phone?",
        a: "Yes, if you connect through a partner that supports business app number onboarding. Meta says the app and the partner's tool can then be used at the same time and your history is kept. If you delete the account and register the number yourself, the app stops working for that number.",
      },
      {
        q: "Do I need to host n8n myself?",
        a: "No. n8n Cloud and a self-hosted server can both run a WhatsApp agent. What matters is that it is always on, because Meta sends messages to it at any hour.",
      },
      {
        q: "Can the agent message customers first?",
        a: "Only with a template approved by WhatsApp, and only people who have agreed to hear from you. WhatsApp's policy also requires you to respect anyone who asks to stop.",
      },
      {
        q: "Which AI model should it use?",
        a: "Start with the rules and questions, not the model. n8n can connect to several, including Claude and Gemini, so you can test the same conversations on each and change later.",
      },
    ],
    sources: [
      {
        label:
          "Meta: migrate an existing WhatsApp number (checked 31 December 2026)",
        href: "https://developers.facebook.com/documentation/business-messaging/whatsapp/solution-providers/migrate-existing-whatsapp-number-to-a-business-account",
      },
      {
        label:
          "Meta: onboarding WhatsApp Business app users (checked 31 December 2026)",
        href: "https://developers.facebook.com/documentation/business-messaging/whatsapp/embedded-signup/onboarding-business-app-users",
      },
      {
        label: "Meta: WhatsApp webhooks (checked 31 December 2026)",
        href: "https://developers.facebook.com/documentation/business-messaging/whatsapp/webhooks/overview",
      },
      {
        label: "Meta: WhatsApp pricing (checked 1 January 2027)",
        href: "https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing",
      },
      {
        label: "WhatsApp Business Messaging Policy (checked 31 December 2026)",
        href: "https://business.whatsapp.com/policy",
      },
      {
        label:
          "n8n: WhatsApp Trigger, common issues (checked 31 December 2026)",
        href: "https://docs.n8n.io/integrations/builtin/trigger-nodes/n8n-nodes-base.whatsapptrigger/",
      },
      {
        label: "n8n: error workflows (checked 31 December 2026)",
        href: "https://docs.n8n.io/flow-logic/error-handling/",
      },
    ],
    services: ["whatsapp-ai-agents", "n8n-ai-automation"],
    projects: ["whatsapp-ai-agent", "real-estate-speed-to-lead"],
  },
];

export function getGuide(slug: string): Guide | undefined {
  return guides.find((guide) => guide.slug === slug);
}

/** Guides that point readers to a service page. */
export function getGuidesForService(serviceSlug: string): Guide[] {
  return guides.filter((guide) => guide.services.includes(serviceSlug));
}

/** Up to three guides that share a service with this one, newest first. */
export function getRelatedGuides(guide: Guide): Guide[] {
  return guides
    .filter(
      (other) =>
        other.slug !== guide.slug &&
        other.services.some((slug) => guide.services.includes(slug)),
    )
    .sort((a, b) => b.published.localeCompare(a.published))
    .slice(0, 3);
}

export function formatGuideDate(iso: string): string {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}

const cellText = (cell: GuideCell) =>
  typeof cell === "string" ? cell : cell.text;

/** The words a reader sees in one block. */
function blockText(block: GuideBlock): string[] {
  switch (block.type) {
    case "p":
    case "note":
      return [block.text];
    case "image":
      return [block.caption];
    case "list":
      return block.items;
    case "checklist":
      return [block.title, ...block.items];
    case "table":
      return [...block.head, ...block.rows.flat().map(cellText)];
    case "stats":
      return block.items.map((item) => item.value + " " + item.label);
    case "bars":
      return [
        block.title,
        ...block.rows.map((row) => row.label),
        block.note ?? "",
      ];
    case "flow":
      return [
        block.title,
        ...block.steps.map((step) => step.title + " " + (step.detail ?? "")),
      ];
    case "chat":
      return block.messages.map((message) => message.text);
    case "cards":
      return block.items.map((item) => item.title + " " + item.text);
    case "calculator":
      return [];
  }
}

/** Words in the summary, sections and FAQ at 220 words a minute, at least 1. */
export function readingMinutes(guide: Guide): number {
  const text = [
    guide.summary,
    ...guide.sections.flatMap((section) => section.blocks.flatMap(blockText)),
    ...(guide.faqs ?? []).flatMap((faq) => [faq.q, faq.a]),
  ].join(" ");
  return Math.max(1, Math.round(text.split(/\s+/).length / 220));
}
