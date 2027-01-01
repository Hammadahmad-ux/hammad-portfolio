import type { ServicePage } from "./services";

/**
 * Industry landing pages (/industries/<slug>). Same shape as a service page,
 * where `forWho` holds the problems that industry runs into, plus the service
 * pages that apply. Copy uses only facts the linked case studies support.
 */
export type IndustryPage = ServicePage & { services: string[] };

export const industryPages: IndustryPage[] = [
  {
    slug: "trades-and-home-services",
    navLabel: "Trades & Home Services",
    title: "Websites & AI Automation for Trades and Home Services",
    metaTitle: "Website Design & AI Receptionist for Tradesmen",
    metaDescription:
      "Websites that win quote requests and AI automation that answers calls while you are on the job. For UK trades and home-service businesses, by Hammad Ahmad.",
    lead: "I build websites and automation for trades and home-service businesses: installers, contractors, locksmiths and anyone whose phone rings while their hands are busy. The website turns local searches into quote requests, and an AI receptionist or WhatsApp agent answers the enquiries you would otherwise miss.",
    forWho: [
      "Calls and messages arrive while you are on a job, and many of those callers never try again",
      "Your website does not explain what you do, where you work or how to get a quote",
      "Quotes, bookings and customer details live in your head, your texts and a notebook",
      "Competitors with better websites win the work, even when your workmanship is better",
    ],
    builds: [
      {
        title: "Quote-led websites",
        text: "Clear product or service pages, photos of real jobs, areas covered and a free-quote route on every page, like the Transparent Living and BOVI Access sites.",
        image: "/projects/transparent-living/gallery/desktop-04.webp",
      },
      {
        title: "AI receptionist for calls",
        text: "An AI voice agent that answers, asks your qualifying questions and books the job into your calendar, with urgent calls passed to you.",
        image: "/projects/home-services-ai-dispatcher/thumbnail.webp",
      },
      {
        title: "WhatsApp replies and booking",
        text: "Every WhatsApp enquiry gets an instant reply, the job is qualified and booked, and the lead is written into your CRM.",
        image: "/projects/whatsapp-ai-agent/desktop.webp",
      },
      {
        title: "Job management on your phone",
        text: "Calendars, job cards, signed waivers, invoices and van stock in one app, as built for locksmiths in the Alter Academy app.",
        image: "/projects/alter-academy-app/gallery/05-job-cards.webp",
      },
    ],
    projects: [
      "transparent-living",
      "access-denied",
      "bovi-access",
      "home-services-ai-dispatcher",
      "whatsapp-ai-agent",
      "alter-academy-app",
    ],
    services: [
      "small-business-websites",
      "ai-voice-agents",
      "whatsapp-ai-agents",
      "lead-follow-up-automation",
    ],
    faqs: [
      {
        q: "Can an AI receptionist book jobs into my calendar?",
        a: "Yes. The home-services dispatcher I built qualifies the caller and books the job into the schedule, using tools such as Calendly, then notifies the team.",
      },
      {
        q: "Do I need a new website before adding automation?",
        a: "No. An AI receptionist or WhatsApp agent works alongside the website you already have. Many trades start with automation and update the website later.",
      },
      {
        q: "Can I keep my business phone number?",
        a: "Usually yes. Calls can be forwarded to the agent all the time or only when you do not answer.",
      },
      {
        q: "What should a trades website show?",
        a: "What you install or fix, photos of real jobs, the areas you cover, how the process works and a quick way to ask for a quote or send a WhatsApp. The Transparent Living site adds a before and after slider and a postcode checker.",
      },
    ],
  },
  {
    slug: "care-providers",
    navLabel: "Care Providers",
    title: "Websites for Care Homes and Care Providers",
    metaTitle: "Care Home & Children's Home Website Design",
    metaDescription:
      "Websites for care homes and children's residential services that speak to families and placing professionals at once. Built by Hammad Ahmad.",
    lead: "A care provider's website has to earn trust from two audiences at once: families, and the social workers and commissioners who make placements. I design sites that give each of them a clear route, explain the approach to care in plain words and show where the service stands, as I did for Oasis House.",
    forWho: [
      "Families and professionals need different information, and one page tries to serve both",
      "Referrers cannot quickly find your registration status, vacancies or how to refer",
      "Stock-photo websites feel cold and say nothing about how care actually works",
      "Photos and stories must protect the privacy of the people you support",
    ],
    builds: [
      {
        title: "Separate routes for families and professionals",
        text: "Care information for families, and a referral route for social workers and commissioners, kept in a clear top-level navigation.",
        image: "/projects/oasis-house/gallery/desktop-06.webp",
      },
      {
        title: "Your approach to care, in plain words",
        text: "Sections that explain your model of care, education and safeguarding so a reader understands it before they call.",
        image: "/projects/oasis-house/gallery/desktop-05.webp",
      },
      {
        title: "Status, team and vacancies",
        text: "Registration progress, the team and current vacancies shown where referrers look first.",
        image: "/projects/oasis-house/gallery/desktop-01.webp",
      },
      {
        title: "Privacy-safe imagery",
        text: "Illustrative photos of the home and rooms rather than images of the children or adults in your care.",
        image: "/projects/oasis-house/gallery/desktop-03.webp",
      },
    ],
    projects: ["oasis-house", "oakbridge-care-services"],
    services: ["small-business-websites"],
    faqs: [
      {
        q: "What should a children's home website include?",
        a: "A clear statement of who the home is for, the approach to care, how education and safeguarding work, the team, vacancies, the registration position and a referral route for professionals. Oasis House covers each of these.",
      },
      {
        q: "Can the website show our Ofsted registration status?",
        a: "Yes. The Oasis House site shows its progress through Ofsted registration in the opening section, so referrers see the current position before they enquire.",
      },
      {
        q: "How do you handle photos when we cannot show the people we support?",
        a: "I use photos of the home, rooms and garden, and label them as illustrative where needed. The design does the rest of the work.",
      },
      {
        q: "Can you build the site for care homes for adults as well?",
        a: "Yes. The same structure works for adult care: a route for families, a route for commissioners and a plain explanation of the care.",
      },
    ],
  },
  {
    slug: "estate-agents",
    navLabel: "Estate Agents",
    title: "AI Automation for Estate Agents",
    metaTitle: "AI Automation & Lead Follow-Up for Estate Agents",
    metaDescription:
      "Answer every property enquiry in minutes, follow up automatically and see your team's response times. Lead automation for estate agents by Hammad Ahmad.",
    lead: "In property, the agent who replies first usually keeps the lead. I build automation for estate agents that pulls enquiries from the website, social ads and portals into one pipeline, replies straight away, follows up on a schedule and shows how fast your team really responds.",
    forWho: [
      "Enquiries arrive from the website, portals and social ads, and some get missed",
      "Nobody can say how long the team takes to reply to a new lead",
      "Follow-ups depend on someone remembering to send them",
      "Out-of-hours enquiries wait until the morning, by which time they have called another agent",
    ],
    builds: [
      {
        title: "One pipeline for every lead source",
        text: "Website forms, Facebook and Instagram leads and portal enquiries arrive in one list, each timestamped and assigned.",
        image: "/projects/real-estate-speed-to-lead/desktop.webp",
      },
      {
        title: "Instant first reply",
        text: "Every new enquiry gets a reply by text, email or WhatsApp within moments, day or night.",
        image: "/projects/whatsapp-ai-agent/desktop.webp",
      },
      {
        title: "Automated follow-ups and tasks",
        text: "Follow-up messages, reminders and tasks run on a schedule until the lead replies or is closed.",
      },
      {
        title: "Speed-to-lead reporting",
        text: "A live response-time figure and trend, plus conversion and team performance, as built in the speed-to-lead dashboard.",
      },
    ],
    projects: ["real-estate-speed-to-lead", "whatsapp-ai-agent"],
    services: [
      "lead-follow-up-automation",
      "whatsapp-ai-agents",
      "n8n-ai-automation",
    ],
    faqs: [
      {
        q: "Which lead sources can be connected?",
        a: "Website forms, Facebook and Instagram lead ads, WhatsApp, email enquiries and portals that send lead notifications by email or webhook.",
      },
      {
        q: "Do we have to change our CRM?",
        a: "No. I connect to the CRM you use where it allows it, or set up a simple pipeline if you do not have one.",
      },
      {
        q: "Can enquiries be answered out of hours?",
        a: "Yes. The first reply goes out straight away at any hour, and a WhatsApp agent can answer common questions and offer appointment slots.",
      },
      {
        q: "How do we see if response times improve?",
        a: "Every lead is timestamped, so the dashboard shows speed-to-lead as a live figure and a trend for the whole team.",
      },
    ],
  },
  {
    slug: "training-providers",
    updated: "2027-01-01",
    navLabel: "Training Providers",
    title: "Websites & Apps for Training Providers and Academies",
    metaTitle: "Course Booking Websites & Apps for Training Academies",
    metaDescription:
      "Course websites that fill places and branded course apps for training academies, like the one I built for a UK locksmith academy. By Hammad Ahmad.",
    lead: "Training providers sell high-value courses, so the website has to explain each course clearly and make booking simple. I built both the website and the member app for Alter Academy, a UK auto locksmith training academy: the site sells the courses, and the app delivers video training and tools to members.",
    forWho: [
      "Course information is scattered, so visitors leave before they book",
      "The website feels informal for a course that costs thousands",
      "Students need somewhere to keep learning after the in-person course ends",
      "Video lessons, tools and community sit on different platforms",
    ],
    builds: [
      {
        title: "Course websites built to sell",
        text: "Each course with clear pricing, a next-intake countdown and a direct booking route, plus testimonials, video reviews and a gallery.",
        image: "/projects/alter-academy/gallery/desktop-02.webp",
      },
      {
        title: "Member apps",
        text: "An iPhone and iPad app with step-by-step video courses that pick up where the student stopped, live on the App Store and Google Play.",
        image: "/projects/alter-academy-app/gallery/02-course-modules.webp",
      },
      {
        title: "Tools and community for members",
        text: "Search tools, a community chat and a Feed that keep members coming back between courses.",
        image: "/projects/alter-academy-app/gallery/08-group-chat.webp",
      },
      {
        title: "Shop and starter kits",
        text: "A tools shop and starter bundles sold next to the courses.",
        image: "/projects/alter-academy/gallery/desktop-03.webp",
      },
    ],
    projects: ["alter-academy", "alter-academy-app"],
    services: ["small-business-websites", "app-development"],
    faqs: [
      // Word for word from Search Console: this page ranks about 11th for it.
      {
        q: "What is the best course creation app for a locksmith?",
        a: "For one or two courses, a ready-made course platform is enough and quicker to start. If you want your own brand in the app stores, with tools and a community next to the lessons, a custom app fits better. I built one for Alter Academy, a UK auto locksmith academy: video courses that remember where each student stopped, search tools, job cards and group chat, live on the App Store and Google Play.",
      },
      {
        q: "Should we build an app or just a website?",
        a: "Start with the website, because that is where courses are found and booked. An app makes sense once members need ongoing content or tools, as Alter Academy's members do.",
      },
      {
        q: "Can the app hold our video courses?",
        a: "Yes. The Alter Academy app has video courses with modules, progress and a player that remembers where each member stopped.",
      },
      {
        q: "How long does an app like this take?",
        a: "Alter Academy's app went from the first screen to a live App Store release in about a month. Every project is scoped and quoted before work starts.",
      },
      {
        q: "Can existing members move to a new app?",
        a: "Yes. In the Alter Academy app, existing members sign in with the email they already used.",
      },
    ],
  },
];

export function getIndustryPage(slug: string): IndustryPage | undefined {
  return industryPages.find((page) => page.slug === slug);
}

/** Industry pages that cite a project, for the project page's related links. */
export function getIndustriesForProject(projectSlug: string): IndustryPage[] {
  return industryPages.filter((page) => page.projects.includes(projectSlug));
}
