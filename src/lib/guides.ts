/**
 * Long-form guides (/guides/<slug>). Every price is quoted from the official
 * page in `sources` with the date it was checked; Hammad's own build prices
 * are never published unless he supplies them.
 */
export type GuideBlock =
  | { type: "p"; text: string }
  | { type: "list"; items: string[]; ordered?: boolean }
  | { type: "table"; head: string[]; rows: string[][]; caption?: string }
  | { type: "note"; text: string }
  // A published screenshot (see findScreen in portfolio.ts) with a caption.
  | { type: "image"; src: string; caption: string };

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
            type: "image",
            src: "/projects/real-estate-speed-to-lead/desktop.webp",
            caption:
              "Every lead lands in one pipeline with a timestamp, as in the speed-to-lead dashboard.",
          },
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
    heroImage: "/projects/instant-auto-shopper/thumbnail.webp",
    title: "How Much Does n8n Automation Cost in the UK? (2026)",
    metaTitle: "How Much Does n8n Automation Cost in the UK? (2026)",
    description:
      "n8n Cloud plans vs self-hosting, the running costs around a workflow, and what drives the price of a built automation, with official prices checked in December 2026.",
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
  {
    slug: "missed-call-text-back-for-trades",
    heroImage: "/projects/whatsapp-ai-agent/desktop.webp",
    title: "Missed-Call Text-Back for Trades: How to Set It Up with n8n",
    metaTitle: "Missed-Call Text-Back for Trades (UK): Set It Up with n8n",
    description:
      "How a missed-call text-back works for a UK trade business, what you need to set one up with n8n and Twilio, what to write in the text, and the rules to follow.",
    published: "2026-12-06",
    updated: "2026-12-06",
    summary:
      "A missed-call text-back sends an automatic text to anyone whose call you miss, so the conversation carries on by text instead of the caller ringing a competitor. You need a phone number that can send SMS, a rule that spots unanswered calls, and a workflow tool such as n8n to send the text and log the lead. It is the simplest automation a trade business can add, and it pairs well with an AI receptionist later.",
    sections: [
      {
        heading: "How a missed-call text-back works",
        blocks: [
          {
            type: "list",
            ordered: true,
            items: [
              "A customer rings your business number and you cannot answer.",
              "The phone system marks the call as missed (no answer, busy or voicemail).",
              "Within seconds the customer gets a text from your business: who you are, that you are on a job, and a question about what they need.",
              "Their reply lands in your inbox, WhatsApp or CRM, and you get a notification.",
              "The lead is logged with the time, number and their answer, so nothing is lost.",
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
            type: "list",
            items: [
              "A phone number the system controls, such as a Twilio number, with your existing number forwarding to it or published on your website.",
              "A number that can send SMS. In the UK that usually means a mobile number, because many landline-style numbers are voice-only. Check the number's capabilities before you buy it.",
              "A workflow tool to run the logic. I use n8n; Zapier or Make can do the same job.",
              "Somewhere to keep leads: a CRM, Airtable or a Google Sheet.",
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
            text: "Keep it short, name the business, and ask one question. For example:",
          },
          {
            type: "note",
            text: "Hi, it's Dan from Smith Plumbing. Sorry I missed your call, I'm on a job. What do you need help with, and what's your postcode? I'll get back to you shortly.",
          },
          {
            type: "list",
            items: [
              "Use your name or the business name so it does not look like spam.",
              "Ask for the job type and postcode: the two things you need to decide whether to call back first.",
              "Do not promise an exact callback time you cannot keep.",
            ],
          },
        ],
      },
      {
        heading: "The rules to follow in the UK",
        blocks: [
          {
            type: "p",
            text: "A text that replies to someone's own call about their enquiry is a service message. Marketing texts, such as offers or newsletters, need the person's consent under the UK's electronic marketing rules (PECR). Keep the missed-call text about their enquiry, and store caller details as personal data under UK GDPR: keep only what you need and say so in your privacy notice.",
          },
        ],
      },
      {
        heading: "What it costs to run",
        blocks: [
          {
            type: "p",
            text: "Running costs are the phone number rent, the call minutes and a small charge per text, all billed by the phone provider, plus your n8n plan. On Twilio's official UK prices checked on 6 December 2026, a UK mobile number was $2.50 a month and receiving a call was $0.01 a minute; SMS is priced per message on Twilio's UK SMS page. For n8n plan prices, see my guide on n8n automation costs.",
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
                "What the caller gets",
                "A text after the missed call",
                "A live conversation on the call",
              ],
              [
                "Books the job itself",
                "No, you follow up",
                "Yes, into your calendar",
              ],
              [
                "Setup effort",
                "Small",
                "Larger: script, testing, integrations",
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
    updated: "2026-12-06",
    summary:
      "Automating lead follow-up means four things: collecting every enquiry from the website, portals and social ads into one list; sending a first reply within minutes; running a follow-up sequence that stops when the person replies; and measuring how fast the team responds. It works with the CRM you already use, and the agent who replies first usually keeps the lead.",
    sections: [
      {
        heading: "Why follow-up decides who wins the lead",
        blocks: [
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
            type: "list",
            items: [
              "Website forms: valuation requests, viewing requests and general enquiries.",
              "Portal enquiries, which usually arrive by email or through your CRM's portal integration.",
              "Facebook and Instagram lead ads.",
              "WhatsApp messages and missed calls.",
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
            type: "image",
            src: "/projects/whatsapp-ai-agent/desktop.webp",
            caption:
              "A WhatsApp agent can send the first reply and offer slots straight away.",
          },
          {
            type: "p",
            text: "The first reply goes out automatically by text, email or WhatsApp, chosen by how the person got in touch. It should confirm the property, ask one useful question (are you buying, selling or letting; when do you want to view) and say when a person will follow up. A WhatsApp agent can go further and offer viewing or valuation slots.",
          },
        ],
      },
      {
        heading: "Step 3: a follow-up sequence that knows when to stop",
        blocks: [
          {
            type: "p",
            text: "An example cadence for a valuation lead that has not replied:",
          },
          {
            type: "table",
            head: ["When", "Channel", "Message"],
            rows: [
              [
                "Straight away",
                "Text or WhatsApp",
                "Thanks, here is what happens next",
              ],
              [
                "Same day",
                "Phone task for the agent",
                "Call and book the valuation",
              ],
              [
                "Day 2",
                "Email",
                "What affects your home's value, with a booking link",
              ],
              ["Day 5", "Text", "Short check-in with one question"],
              [
                "Day 10",
                "Email",
                "Last message, with a way to pick it up later",
              ],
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
            type: "list",
            items: [
              "Keep your CRM if it has an API or accepts webhooks; the automation feeds it rather than replacing it.",
              "Use n8n, Zapier or Make to move leads between sources, messaging and the CRM.",
              "Use Twilio for texts and calls, and the WhatsApp Business Platform for WhatsApp.",
              "If you have no CRM yet, a simple pipeline in Airtable or a dashboard is enough to start.",
            ],
          },
        ],
      },
      {
        heading: "Mistakes to avoid",
        blocks: [
          {
            type: "list",
            items: [
              "Replies that read like a robot. Write the messages in your agency's voice and sign them with a name.",
              "Follow-ups that keep going after the person replied.",
              "Marketing messages without consent. Replies about someone's own enquiry are fine; newsletters and offers need opt-in under UK rules.",
              "Automating everything. Calls about valuations and offers still need a person; automation buys you the time to make them.",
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
    updated: "2026-12-07",
    summary:
      "Buy a ready-made tool if your questions are simple and a standard flow covers most enquiries. Build a custom agent if it must book into your own calendar or CRM, hand over cleanly to your team, and follow your own rules. Either way, WhatsApp charges per message, so count your monthly conversations before you choose.",
    heroImage: "/projects/whatsapp-ai-agent/thumbnail.webp",
    sections: [
      {
        heading: "What a WhatsApp AI agent does",
        blocks: [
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
                "Set-up",
                "Quick, using the vendor's templates",
                "Longer: design the flow, connect your tools, test it",
              ],
              [
                "Connections",
                "Only the tools the vendor supports",
                "Your calendar, CRM and team tools, as you need them",
              ],
              [
                "Rules and wording",
                "Limited to the vendor's options",
                "Written around your services, pricing questions and hand-off rules",
              ],
              [
                "Changes later",
                "Depends on the vendor's settings",
                "Changed by whoever maintains the workflow",
              ],
              [
                "Monthly cost",
                "Vendor subscription plus WhatsApp message charges",
                "The tools you choose plus WhatsApp message charges, and a one-off build",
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
            type: "p",
            text: "Meta charges businesses for messages sent through the WhatsApp Business Platform. Its pricing page groups them as marketing, utility, authentication and service messages, and publishes rates per category and country. Meta's page, checked on 7 December 2026, says the rates for these categories update on 1 January 2027, so check the current rate card before you set a budget.",
          },
          {
            type: "note",
            text: "Free-form replies can only be sent inside the 24-hour customer service window that opens when a customer messages you. Outside it, you need a pre-approved template message.",
          },
        ],
      },
      {
        heading: "Questions to answer before you choose",
        blocks: [
          {
            type: "list",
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
            type: "p",
            text: "Buying is usually the right first step when your enquiries are simple, you need a live chat within days, and a standard flow covers most of what customers ask. Keep your questions, lead fields and booking rules written down. That makes any later move to a custom build much easier.",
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
          "Meta: WhatsApp Business Platform pricing (checked 7 December 2026)",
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
    updated: "2026-12-14",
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
            type: "p",
            text: "Families want to know what daily life is like and who will look after their child. Social workers and commissioners want to know whether the home can meet a child's needs and how to refer. Put both routes in the top navigation, so neither has to read the other's page to find theirs.",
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
            type: "list",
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
            type: "list",
            items: [
              "Show rooms, the garden and the building inside, not the children who live there",
              "Label illustrative photos as illustrative",
              "Describe the location in general terms and think carefully before publishing the full address",
              "Ask enquirers not to send a child's personal details through an open web form",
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
    updated: "2026-12-18",
    summary:
      "Choose Wix Studio if you want hosting included and a simple way to change text and photos. Choose WordPress if you want open-source software, a choice of host and are ready to keep it updated. Choose Next.js if you need custom pages or app-like features and have a developer to look after it.",
    heroImage: "/projects/access-denied/thumbnail.webp",
    sections: [
      {
        heading: "The short comparison",
        blocks: [
          {
            type: "table",
            head: ["Question", "Wix Studio", "WordPress", "Next.js"],
            rows: [
              [
                "What it is",
                "A hosted website builder",
                "Open-source publishing software",
                "A React framework for developers",
              ],
              [
                "Hosting",
                "On Wix's servers",
                "You choose a host",
                "You choose a host that suits your features",
              ],
              [
                "Everyday edits",
                "Clients can be given a content-only mode",
                "Through the WordPress admin screens",
                "Plan an editing route with your developer",
              ],
              [
                "Upkeep",
                "Wix maintains the hosting",
                "WordPress, plugins and themes need updates",
                "Your developer maintains the code",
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
            type: "list",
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
    updated: "2026-12-21",
    summary:
      "Use the website to win new students: courses, dates, prices, proof and a clear way to book. Use an app for people who have already joined: video lessons, tools they need on the job and a community. Plan account deletion and in-app purchase rules before you build, because both app stores check them.",
    sections: [
      {
        heading: "Two products, two jobs",
        blocks: [
          {
            type: "p",
            text: "A visitor to the website is deciding whether to train with you. A member opening the app has already decided and wants to get something done. Trying to serve both in one place usually makes both harder to use.",
          },
          {
            type: "table",
            head: ["What people need", "Website", "App"],
            rows: [
              ["Find your academy on Google", "Yes", "No"],
              ["Compare courses, dates and prices", "Yes", "Optional"],
              ["Read reviews and watch student videos", "Yes", "Optional"],
              ["Work through video lessons", "Possible", "Yes"],
              ["Use tools during a job, on a weak signal", "Hard", "Yes"],
              ["Message other members", "Possible", "Yes"],
            ],
          },
        ],
      },
      {
        heading: "What the website should do first",
        blocks: [
          {
            type: "list",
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
            type: "list",
            items: [
              "Video courses that remember where each member stopped",
              "Reference tools members need while working",
              "Job or practice management, if your students go on to run their own work",
              "A community with chat or a feed, with moderation tools for your team",
              "An admin panel, so your team can change courses and content without a developer",
            ],
          },
          {
            type: "p",
            text: "Start from a normal working day for your members. Put the things they do most on the first screen and leave the rest a tap away. If they work in vans, workshops or basements, decide early what must work without a good signal.",
          },
        ],
      },
      {
        heading: "App store rules to plan before you build",
        blocks: [
          {
            type: "list",
            items: [
              "Account deletion: if people can create an account in your app, both Apple and Google require a way to delete it from inside the app. Google Play also requires a web link where people can ask for deletion.",
              "Digital content: Apple generally requires its in-app purchase system to unlock premium content or features inside an app, with exceptions that differ by country.",
              "Physical goods and services used outside the app, such as tools you post to a student, are paid for by other methods, not in-app purchase.",
              "Existing members: plan how they sign in to the new app without losing their account.",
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
            type: "p",
            text: "I built the website and the app for Alter Academy, which trains auto locksmiths in the UK. The website explains the courses and takes people towards booking. The app, live on the App Store and Google Play, holds step-by-step video courses, lock pick search by car make, model and year, a job CRM, community chat and the shop, with an admin panel behind it. The app was built with Flutter and Firebase, went from the first screen to a live App Store release in about a month, and saves work offline so it syncs once the phone is back online.",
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
            type: "p",
            text: "For a home service business a missed call is often a missed job, because the caller moves on to the next number. A dispatcher agent covers the calls you cannot take while you are on a job, driving or closed.",
          },
          {
            type: "list",
            items: [
              "The customer calls your number and the agent answers",
              "It asks what has gone wrong, where, and how to reach them",
              "It checks the request against your services and area",
              "It books a slot in your calendar or takes a message",
              "The job is saved with its details and your team is notified",
            ],
            ordered: true,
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
            type: "p",
            text: "Write these rules down before anyone builds the agent. Examples to decide for your own trade:",
          },
          {
            type: "list",
            items: [
              "Anything that sounds dangerous, such as a gas smell or water near electrics: tell the caller to contact the right emergency service and alert your team",
              "A complaint or a dispute about an earlier job",
              "A caller who asks for a person",
              "A request the agent has failed to understand twice",
            ],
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
            type: "list",
            items: [
              "Send only out-of-hours or unanswered calls to the agent",
              "Read the call notes daily for the first two weeks and fix the questions that confuse people",
              "Add booking once the notes are reliable",
              "Then widen to busy hours if the team wants it",
            ],
            ordered: true,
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
            : block.type === "image"
              ? [block.caption]
              : [block.text],
      ),
    ),
    ...(guide.faqs ?? []).flatMap((faq) => [faq.q, faq.a]),
  ].join(" ");
  return Math.max(1, Math.round(text.split(/\s+/).length / 220));
}
