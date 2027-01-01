/**
 * Service landing pages (/services/<slug>). Copy is written only from facts
 * the case studies and client reviews already support: no prices, timelines,
 * stats or client claims that Hammad has not confirmed.
 */
export type ServicePage = {
  slug: string;
  // Short label for the footer and related-service links.
  navLabel: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  // The direct answer: what it is, who it is for, what proves it.
  lead: string;
  forWho: string[];
  // `image` is the src of a published screenshot (see findScreen).
  builds: { title: string; text: string; image?: string }[];
  // Case-study slugs from portfolio.ts, in the order they should appear.
  projects: string[];
  faqs: { q: string; a: string }[];
  // Date of the last real content change (YYYY-MM-DD); sets the sitemap lastmod.
  updated?: string;
};

/** Same working steps on every service page. */
export const serviceProcess = [
  {
    title: "Free call",
    text: "We talk through the problem, the tools you already use and what a good result looks like. You get a written scope and a quote before any work starts.",
  },
  {
    title: "Build in stages",
    text: "I build in small steps and send you working previews along the way, so feedback happens early and nothing arrives as a surprise at the end.",
  },
  {
    title: "Launch and handover",
    text: "I put it live, test it with real data and walk you through it on a call or in a recorded walkthrough video your team can rewatch.",
  },
  {
    title: "Support after launch",
    text: "I stay on hand for fixes and changes once it is live. When something breaks, you message me directly rather than raising a ticket.",
  },
];

const costFaq = {
  q: "How much does it cost?",
  a: "It depends on the scope. After a free call I send a written scope and a quote, so you know the price before any work starts. There is no charge for the call or the quote.",
};

const ukFaq = {
  q: "Do you work with UK businesses?",
  a: "Yes. Most of my clients are UK small businesses, including Alter Academy, BOVI Access, Transparent Living, Oasis House and Fractional Leaders Group. I work remotely and have a UK number for calls and WhatsApp.",
};

export const servicePages: ServicePage[] = [
  {
    slug: "small-business-websites",
    updated: "2027-01-01",
    navLabel: "Small Business Websites",
    title: "Websites for Small Businesses",
    metaTitle: "Freelance Web Designer for UK Small Businesses",
    metaDescription:
      "Websites that explain what you do and turn visitors into enquiries. Built for UK small businesses by Hammad Ahmad, with live sites and filmed client reviews.",
    lead: "I design and build websites for small businesses that need more enquiries: trades, training providers, care services and professional firms. Every site is built to explain the offer quickly and make the next step obvious. Seven of them are live today, and four of those clients have filmed a review.",
    forWho: [
      "Trades and installers who want a site that turns local searches into quote requests",
      "Training providers and academies selling high-value courses",
      "Care and professional services that have to earn trust before anyone calls",
      "Businesses whose current site looks dated, loads slowly or no longer works",
    ],
    builds: [
      {
        title: "New websites and redesigns",
        text: "Full sites or a single high-stakes page, such as the animated homepage for Fractional Leaders Group.",
        image: "/projects/fractional-leaders-group/gallery/desktop-01.webp",
      },
      {
        title: "Quote and booking flows",
        text: "Clear routes to a quote, a call, WhatsApp or a booking, kept within reach on every page.",
        image: "/projects/transparent-living/gallery/desktop-01.webp",
      },
      {
        title: "Sites you can edit yourself",
        text: "Built in Next.js when speed and flexibility matter, or in Wix Studio when your team wants to edit its own content after handover, as BOVI Access does.",
        image: "/projects/bovi-access/gallery/desktop-03.webp",
      },
      {
        title: "Online shops",
        text: "Product-led storefronts on Shopify or custom builds, like the Lockabea smartwatch store.",
        image: "/projects/lockabea/gallery/desktop-01.webp",
      },
      {
        title: "Emergency fixes",
        text: "When a site stops loading or taking bookings, I find the cause and get it working again. Wiggles Pizza's site was back within 24 hours.",
      },
    ],
    projects: [
      "alter-academy",
      "access-denied",
      "fractional-leaders-group",
      "transparent-living",
      "bovi-access",
      "oasis-house",
      "oakbridge-care-services",
      "lockabea",
    ],
    faqs: [
      costFaq,
      ukFaq,
      {
        q: "Which platform will my site be built on?",
        a: "Usually Next.js for custom sites, Wix Studio when you want to edit pages yourself without a developer, and Shopify for online shops. I recommend one on the call based on who will run the site after launch.",
      },
      {
        q: "Can you fix or improve my existing website?",
        a: "Yes. I take on redesigns of existing sites and urgent repairs. For Wiggles Pizza I fixed a site that had stopped loading and taking bookings within 24 hours.",
      },
    ],
  },
  {
    slug: "n8n-ai-automation",
    navLabel: "n8n & AI Automation",
    title: "n8n & AI Automation",
    metaTitle: "n8n & AI Automation Consultant for Small Businesses",
    metaDescription:
      "Automations that take repetitive work off your team: lead handling, follow-ups, reporting and AI agents. Built in n8n, Zapier or Make by Hammad Ahmad.",
    lead: "I build automations that take repetitive work off a small team: answering and qualifying leads, following up, moving data between tools and producing daily reports. I work in n8n, and in Zapier or Make when your team already uses them, and connect AI models such as Claude and Gemini where a step needs judgement.",
    forWho: [
      "Service businesses losing leads because nobody replies fast enough",
      "Teams copying the same data between a CRM, spreadsheets and email every day",
      "Owners who want a daily report instead of checking five tools",
      "Businesses that tried an off-the-shelf tool and found it did not fit how they work",
    ],
    builds: [
      {
        title: "Lead capture and follow-up",
        text: "Enquiries from forms, ads and messages land in one place, get an instant reply and a follow-up sequence.",
        image: "/projects/real-estate-speed-to-lead/desktop.webp",
      },
      {
        title: "AI agents",
        text: "Assistants that answer questions, qualify a job and book it, on WhatsApp or by phone, with a hand-off to a person.",
        image: "/projects/whatsapp-ai-agent/desktop.webp",
      },
      {
        title: "Monitoring and daily reports",
        text: "Jobs that check websites or systems every day and report what changed, like the competitor price tracker for a car dealership.",
        image: "/projects/instant-auto-shopper/thumbnail.webp",
      },
      {
        title: "Tool integrations",
        text: "Connecting the tools you already pay for, such as CRMs, Airtable, Google Sheets, Calendly and Twilio, so data moves on its own.",
        image: "/projects/home-services-ai-dispatcher/thumbnail.webp",
      },
    ],
    projects: [
      "instant-auto-shopper",
      "whatsapp-ai-agent",
      "home-services-ai-dispatcher",
      "real-estate-speed-to-lead",
    ],
    faqs: [
      costFaq,
      {
        q: "Why n8n rather than Zapier or Make?",
        a: "n8n can be self-hosted and handles branching logic, code steps and AI calls well, which suits workflows with many steps. Zapier and Make are good choices when your team already knows them. I build in whichever fits your setup and budget.",
      },
      {
        q: "Can you add AI to my existing workflows?",
        a: "Yes. I connect models such as Claude and Gemini to classify enquiries, draft replies, extract details from messages or summarise data, with rules that keep a person in control of anything important.",
      },
      ukFaq,
    ],
  },
  {
    slug: "ai-voice-agents",
    navLabel: "AI Voice Agents",
    title: "AI Voice Agents & AI Receptionists",
    metaTitle: "AI Voice Agent & AI Receptionist for Small Businesses",
    metaDescription:
      "An AI receptionist that answers calls, qualifies the job and books it into your schedule. Built for trades and home-service businesses by Hammad Ahmad.",
    lead: "An AI voice agent answers your business calls when you cannot: it greets the caller, asks the questions you would ask, books the job into your schedule and sends the details to your team. I build them for trades and home-service businesses, where a missed call is usually a missed job.",
    forWho: [
      "Plumbers, electricians, cleaners and other trades who are on a job when the phone rings",
      "Home-service businesses that get calls out of hours",
      "Small offices where one person handles calls, scheduling and admin",
    ],
    builds: [
      {
        title: "Call answering and qualification",
        text: "The agent asks for the job type, location, urgency and contact details, the same way your best receptionist would.",
        image: "/projects/home-services-ai-dispatcher/thumbnail.webp",
      },
      {
        title: "Booking into your calendar",
        text: "Jobs go straight into the schedule you already use, such as Calendly, with a confirmation to the customer.",
      },
      {
        title: "Dispatch dashboard",
        text: "Calls, leads, jobs and customers in one dashboard, with notifications pushed to the team as work lands.",
      },
      {
        title: "Hand-off to a person",
        text: "Urgent or unusual calls are passed on or flagged for a call back rather than left with the agent.",
      },
    ],
    projects: ["home-services-ai-dispatcher", "whatsapp-ai-agent"],
    faqs: [
      costFaq,
      {
        q: "Can I keep my existing phone number?",
        a: "Usually yes. Calls to your current number can be forwarded to the agent, for every call or only when you do not answer. The dispatcher I built runs on Twilio.",
      },
      {
        q: "Will callers know they are talking to an AI?",
        a: "I recommend the agent says it is an assistant at the start of the call. Callers mostly care about getting the job booked quickly, and being open about it avoids awkward moments.",
      },
      {
        q: "What happens if the agent cannot help?",
        a: "It takes the caller's details and flags the call for a person to ring back, or transfers it during working hours. You decide the rules.",
      },
    ],
  },
  {
    slug: "whatsapp-ai-agents",
    navLabel: "WhatsApp AI Agents",
    title: "WhatsApp AI Agents",
    metaTitle: "WhatsApp AI Agent & Chatbot Developer for Business",
    metaDescription:
      "A WhatsApp AI agent that replies instantly, qualifies enquiries, books appointments and hands the lead to your team. Built by Hammad Ahmad.",
    lead: "A WhatsApp AI agent replies to every enquiry the moment it arrives, asks the questions needed to qualify the job, offers real appointment slots and writes the lead into your CRM. A customer can ask for a person at any time, and the chat is handed over instead of trapping them with a bot.",
    forWho: [
      "Service businesses whose customers prefer to message rather than call",
      "Teams that lose enquiries the moment the office closes",
      "Businesses running ads that send people to WhatsApp",
    ],
    builds: [
      {
        title: "Instant replies around the clock",
        text: "Every message gets an answer straight away, including evenings and weekends.",
        image: "/projects/whatsapp-ai-agent/desktop.webp",
      },
      {
        title: "Qualification and booking",
        text: "The agent asks your qualifying questions, offers open slots and sends a reminder before the appointment.",
      },
      {
        title: "CRM hand-off",
        text: "Each lead is written into your CRM or spreadsheet, and the team is notified.",
      },
      {
        title: "Human take-over",
        text: "Staff can step into any conversation, and the agent steps back.",
      },
    ],
    projects: ["whatsapp-ai-agent", "real-estate-speed-to-lead"],
    faqs: [
      costFaq,
      {
        q: "Do I need the WhatsApp Business API?",
        a: "Yes. An AI agent runs on Meta's WhatsApp Business Platform rather than the normal WhatsApp Business app. I set up the account and connection with you. Meta charges its own messaging fees, which I explain before you commit.",
      },
      {
        q: "Can my team still reply themselves?",
        a: "Yes. Staff can take over any conversation, and a customer can ask for a person at any point.",
      },
      ukFaq,
    ],
  },
  {
    slug: "lead-follow-up-automation",
    navLabel: "Lead Follow-Up Automation",
    title: "Speed-to-Lead & CRM Automation",
    metaTitle: "Speed-to-Lead & Lead Follow-Up Automation",
    metaDescription:
      "Answer every new lead in minutes and follow up automatically. Lead capture, response tracking and CRM automation built by Hammad Ahmad.",
    lead: "The business that replies first usually wins the lead. I build systems that collect enquiries from every channel into one pipeline, reply straight away, follow up on a schedule and show how fast your team really responds. They suit estate agents, trades and any business that pays for leads.",
    forWho: [
      "Estate agents and property teams handling enquiries from portals and social ads",
      "Businesses paying for leads that are not being followed up",
      "Teams with no clear view of who replied to which lead, and when",
    ],
    builds: [
      {
        title: "One pipeline for every channel",
        text: "Website forms, Facebook and Instagram leads and portal enquiries arrive in a single list, each one timestamped.",
        image: "/projects/real-estate-speed-to-lead/desktop.webp",
      },
      {
        title: "Instant first reply",
        text: "New leads get a reply by text, email or WhatsApp within moments, so they hear from you before a competitor.",
        image: "/projects/whatsapp-ai-agent/desktop.webp",
      },
      {
        title: "Automated follow-ups and tasks",
        text: "Follow-up messages, reminders and tasks run on a schedule until the lead replies or is closed.",
      },
      {
        title: "Response-time reporting",
        text: "A live figure and trend for speed-to-lead, plus conversion and team performance.",
      },
    ],
    projects: [
      "real-estate-speed-to-lead",
      "whatsapp-ai-agent",
      "home-services-ai-dispatcher",
    ],
    faqs: [
      costFaq,
      {
        q: "Which lead sources can you connect?",
        a: "Website forms, Facebook and Instagram lead ads, WhatsApp, email enquiries and most portals that send lead notifications. If a source can send an email or a webhook, it can usually be connected.",
      },
      {
        q: "Do I have to change my CRM?",
        a: "No. I connect to the CRM you use where possible, or set up a simple pipeline if you do not have one yet.",
      },
      ukFaq,
    ],
  },
  {
    slug: "app-development",
    navLabel: "App Development",
    title: "Mobile App & SaaS Development",
    metaTitle: "Freelance Flutter App & SaaS Developer",
    metaDescription:
      "iOS and Android apps and web platforms, from first version to store release. Built by Hammad Ahmad: the Alter Academy app and Tourch are live on both stores.",
    lead: "I build mobile apps for iOS and Android and web platforms with dashboards and data behind them. The Alter Academy app, built from scratch in about a month in Flutter with a Firebase backend and an admin panel, is live on the App Store and Google Play. Tourch, a ride-hailing app, is live on the App Store and Google Play. I also built NutriPak, a Flutter nutrition app with AI meal planning, and analytics platforms for esports and cricket.",
    forWho: [
      "Founders who need a first version of an app to launch and test",
      "Businesses that want a customer app alongside their website",
      "Teams that need a web dashboard or SaaS platform built around their data",
    ],
    builds: [
      {
        title: "iOS and Android apps",
        text: "One codebase for both platforms with Flutter, from onboarding and payments to live tracking.",
        image: "/projects/alter-academy-app/gallery/01-home.webp",
      },
      {
        title: "Backend and admin",
        text: "Firebase or custom backends, admin panels and the data model behind the app.",
      },
      {
        title: "AI features",
        text: "AI built into the product where it helps, such as NutriPak's AI-generated diet plans using the Gemini API.",
        image: "/projects/nutripak/gallery/mobile-08.webp",
      },
      {
        title: "Dashboards and SaaS platforms",
        text: "Web platforms that turn data into something people can act on, like SSP Statify and the cricket analytics product.",
        image: "/projects/cricket-analytics/desktop.webp",
      },
    ],
    projects: [
      "alter-academy-app",
      "instant-auto-shopper",
      "tourch-reliable-rides",
      "nutripak",
      "ssp-statify",
      "cricket-analytics",
    ],
    faqs: [
      costFaq,
      {
        q: "Can you build for both iOS and Android?",
        a: "Yes. I use Flutter, which builds both apps from one codebase. That keeps the build and later changes faster than maintaining two separate apps.",
      },
      {
        q: "Can you add AI to an app?",
        a: "Yes. NutriPak uses the Gemini API to generate diet plans limited to a local food catalogue. I add AI where it does a clear job for the user.",
      },
      ukFaq,
    ],
  },
];

export function getServicePage(slug: string): ServicePage | undefined {
  return servicePages.find((page) => page.slug === slug);
}

/** Service pages that list a project as proof, for the project page's related links. */
export function getServicesForProject(projectSlug: string): ServicePage[] {
  return servicePages.filter((page) => page.projects.includes(projectSlug));
}
