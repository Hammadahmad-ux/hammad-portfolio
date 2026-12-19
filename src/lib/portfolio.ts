export const projectCategories = [
  {
    id: "web",
    label: "Web Design & Development",
    shortLabel: "Web Design & Development",
  },
  { id: "apps", label: "Apps", shortLabel: "Apps" },
  { id: "automation", label: "AI & Automation", shortLabel: "AI & Automation" },
] as const;

export type ProjectCategory = (typeof projectCategories)[number]["id"];

/** Images live under `public/projects/<slug>/`. Alt text is authored, never generated. */
export type ProjectImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
  fit?: "cover" | "contain";
  preserveColors?: boolean;
};

/** One real screen of the delivered work, shown in the detail page's Visuals section. */
export type GalleryImage = ProjectImage & {
  device: "desktop" | "mobile";
  caption: string;
};

/**
 * Only `slug`, `title`, `category` and `shortDescription` are required.
 * Every optional field drives one block of the detail page: when the field is
 * absent that block is not rendered, so a project is never padded out.
 */
export type Project = {
  slug: string;
  title: string;
  category: ProjectCategory;

  shortDescription: string;
  // Two-to-three lines for the detail page's snapshot panel.
  summary?: string;
  overview?: string;

  role?: string;
  client?: string;
  year?: string;
  // "Live", "In development", "Client project" — only when genuinely known.
  status?: string;

  // Where the product actually runs, e.g. ["iOS", "Android"].
  platform?: string[];
  services?: string[];
  techStack?: string[];
  // Short functional statements for the snapshot panel, never tech names.
  capabilities?: string[];

  challenge?: string;
  solution?: string;
  features?: string[];

  liveUrl?: string;
  githubUrl?: string;
  links?: { label: string; href: string; type: "app-store" | "google-play" }[];

  thumbnail?: ProjectImage;

  // Verbatim excerpt from the client's filmed review (sadaworks.com/testimonials).
  clientReview?: { name: string; company: string; quote: string };

  // Real captures of a live site: the desktop view is the card's default and
  // the mobile view is revealed on hover. Both must exist to pair up.
  desktopImage?: ProjectImage;
  mobileImage?: ProjectImage;

  // Real screenshots of the shipped product, under /projects/<slug>/gallery/.
  gallery?: GalleryImage[];

  // The automation's steps, drawn as a diagram. Only steps and tools the case study states.
  workflow?: WorkflowStep[];
};

export type WorkflowStep = {
  kind: "trigger" | "step" | "branch" | "result";
  title: string;
  detail: string;
  tools?: string[];
};

// Array order drives the homepage gallery. Do not invent metadata.
// Each project supplies one cover at /projects/<slug>/thumbnail.webp.
export const projects: Project[] = [
  {
    slug: "alter-academy-app",
    title: "Alter Academy App",
    category: "apps",
    shortDescription:
      "An iPhone, iPad and Android app for auto locksmiths: video training, lock pick search, a job CRM, community and a tools shop.",
    summary:
      "A new app for Alter Academy's auto locksmith members, built from scratch in about a month and live on the App Store and Google Play. Training, lock pick search, a full job CRM, community chat and the shop sit in one app.",
    platform: ["iOS", "iPadOS", "Android", "Web admin"],
    role: "Design implementation, app, backend and admin panel",
    services: [
      "Mobile App Development",
      "Backend & Cloud Setup",
      "Admin Panel",
      "App Store & Google Play Release",
    ],
    techStack: ["Flutter", "Dart", "Firebase", "React"],
    capabilities: [
      "Video Courses",
      "Lock Pick Search",
      "Job CRM & Invoicing",
      "Community Chat & Feed",
      "Tools Shop",
    ],
    client: "Alter Academy",
    year: "2026",
    status: "Live on the App Store & Google Play",
    overview:
      "Alter Academy trains auto locksmiths in the UK and has members worldwide. The app replaces an older one. It was built from scratch around how a working locksmith spends the day, and went from the first screen to a live App Store release in about a month. Members learn from step-by-step video courses that pick up where they stopped, find the right lock pick by choosing a car's make, model and year, and run their business from a job CRM with a calendar, job cards, signed waivers on the phone, invoices they can email or save as a PDF, a finance view and van stock counts. A community chat with photos, clips and voice notes and an open Feed connect members, and the shop sits one tap away. Existing members sign in with the email they already used. Behind the app, an admin panel lets the academy team manage courses, content, members and moderation.",
    challenge:
      "One app had to serve two very different jobs: teaching the trade through video, and running a locksmith's day-to-day work, from booking a job to invoicing it. It also had to work on a van with a weak signal, keep each member's job data private, move existing members across without losing their accounts, and meet App Store review rules.",
    solution:
      "A Flutter app on a Firebase backend, with offline-first saving so work made on a weak signal syncs once the phone is back online, Face ID unlock, in-app account deletion and private per-member job data. A React admin panel gives the academy team control of courses, the lock pick data, the Feed and member moderation. The release went through App Store review and is live for iPhone and iPad, and the same Flutter codebase is now live on Google Play for Android.",
    features: [
      "Video Courses with Resume & Progress",
      "Lock Pick Search by Make, Model & Year",
      "Job CRM: Calendar, Job Cards & Signed Waivers",
      "Invoices by Email or PDF, Finance & Van Stock",
      "Community Chat, Feed & Moderation",
      "Shop, Face ID, Offline Saving & Dark Mode",
    ],
    links: [
      {
        label: "App Store",
        href: "https://apps.apple.com/us/app/alter-academy/id6760417940",
        type: "app-store",
      },
      {
        label: "Google Play",
        href: "https://play.google.com/store/apps/details?id=com.alteracademy.app",
        type: "google-play",
      },
    ],
    clientReview: {
      name: "Tyler Steadman",
      company: "Alter Academy",
      quote:
        "I've generally worked with a lot of website developers in the past. Hammad is now taking on various projects that we are giving to him and he's doing exceptionally well.",
    },
    thumbnail: {
      src: "/projects/alter-academy-app/thumbnail.webp",
      alt: "Alter Academy app shown on three iPhones: lock pick search, home screen and job cards.",
      width: 1440,
      height: 810,
    },
    gallery: [
      {
        device: "mobile",
        src: "/projects/alter-academy-app/gallery/01-home.webp",
        alt: "Alter Academy app home screen with the next course countdown, feature tiles and the next job.",
        caption: "Home: next course countdown, tools and today's jobs",
        width: 600,
        height: 1304,
      },
      {
        device: "mobile",
        src: "/projects/alter-academy-app/gallery/02-course-modules.webp",
        alt: "Alter Academy app course page showing progress and the list of video modules.",
        caption: "Video courses, step by step",
        width: 600,
        height: 1304,
      },
      {
        device: "mobile",
        src: "/projects/alter-academy-app/gallery/03-video.webp",
        alt: "Alter Academy app video lesson on reading a transponder, with up-next lessons.",
        caption: "Video player that remembers where you stopped",
        width: 600,
        height: 1304,
      },
      {
        device: "mobile",
        src: "/projects/alter-academy-app/gallery/04-lock-pick-result.webp",
        alt: "Alter Academy app lock pick search result for a Ford Fiesta 2018 with pick details and how-to steps.",
        caption: "Lock pick search by make, model and year",
        width: 600,
        height: 1304,
      },
      {
        device: "mobile",
        src: "/projects/alter-academy-app/gallery/05-job-cards.webp",
        alt: "Alter Academy app job cards with booking status, customer, vehicle and quick actions.",
        caption: "Job CRM: calendar and job cards",
        width: 600,
        height: 1304,
      },
      {
        device: "mobile",
        src: "/projects/alter-academy-app/gallery/06-invoice.webp",
        alt: "Alter Academy app invoice screen with line items and email and PDF buttons.",
        caption: "Invoices you can email or save as PDF",
        width: 600,
        height: 1304,
      },
      {
        device: "mobile",
        src: "/projects/alter-academy-app/gallery/07-feed.webp",
        alt: "Alter Academy app feed post with likes, comments and replies.",
        caption: "Feed where members share jobs and tips",
        width: 600,
        height: 1304,
      },
      {
        device: "mobile",
        src: "/projects/alter-academy-app/gallery/08-group-chat.webp",
        alt: "Alter Academy app job support chat with photos, video clips and replies.",
        caption: "Community chat with photos and video clips",
        width: 600,
        height: 1304,
      },
      {
        device: "mobile",
        src: "/projects/alter-academy-app/gallery/09-finance.webp",
        alt: "Alter Academy app finance view with weekly revenue, expenses, net profit and a revenue trend.",
        caption: "Finance: revenue, costs and profit",
        width: 600,
        height: 1304,
      },
      {
        device: "mobile",
        src: "/projects/alter-academy-app/gallery/10-shop-products.webp",
        alt: "Alter Academy app shop showing recently added and popular products.",
        caption: "Tools and equipment shop",
        width: 600,
        height: 1304,
      },
    ],
  },
  {
    slug: "alter-academy",
    title: "Alter Academy",
    category: "web",
    shortDescription:
      "A course and booking website for an auto locksmith training academy.",
    summary:
      "A training platform for a UK auto locksmith academy, built to explain each course clearly and turn visitors into booked students.",
    services: ["Website Design", "Web Development"],
    capabilities: [
      "Course Platform",
      "Course Booking",
      "Responsive Design",
      "Shop & Starter Bundle",
    ],
    status: "Live",
    overview:
      "Alter Academy runs hands-on auto locksmith training from its workshop in Buntingford, Hertfordshire. The website leads with the flagship 5 Day Auto Locksmith Course and a live countdown to the next intake, then lays out every course — the 5 day course, a 1 day taster and a 3 day one-to-one — with clear pricing and a direct “Book your place” route. Around the courses sit the academy's companion app, a tools shop and starter equipment bundle, student testimonials and video reviews, a workshop gallery, a blog, and student login and sign-up.",
    features: [
      "Course Pages & Booking Flow",
      "Next-Course Countdown",
      "Starter Bundle & Tools Shop",
      "Companion App Showcase",
      "Testimonials, Video Reviews & Gallery",
      "Student Login & Sign-Up",
    ],
    liveUrl: "https://alteracademy.co/",
    clientReview: {
      name: "Tyler Steadman",
      company: "Alter Academy · Access Denied",
      quote:
        "Hammad has done an exceptional job laying out this website, so honestly guys, I've generally worked with a lot of website developers in the past, Hammad is now taking on various projects that we are giving to him and he's doing exceptionally well.",
    },
    thumbnail: {
      src: "/projects/alter-academy/thumbnail.webp",
      alt: "Alter Academy auto locksmith training website shown on laptop and mobile.",
      width: 1440,
      height: 810,
    },
    gallery: [
      {
        device: "desktop",
        src: "/projects/alter-academy/gallery/desktop-01.webp",
        alt: "Alter Academy homepage hero with the companion app, course countdown banner and course videos.",
        caption: "Homepage hero promoting the Alter Academy app",
        width: 1440,
        height: 900,
      },
      {
        device: "desktop",
        src: "/projects/alter-academy/gallery/desktop-02.webp",
        alt: "Alter Academy course cards for the 5 day course, 1 day taster and 3 day one-to-one with prices.",
        caption: "Course cards with pricing and booking buttons",
        width: 1440,
        height: 900,
      },
      {
        device: "desktop",
        src: "/projects/alter-academy/gallery/desktop-03.webp",
        alt: "Alter Academy shop section listing locksmith tools by category and by brand.",
        caption: "Tools shop browsable by category and brand",
        width: 1440,
        height: 900,
      },
      {
        device: "desktop",
        src: "/projects/alter-academy/gallery/desktop-04.webp",
        alt: "Alter Academy explore grid linking to the team, student reviews, video reviews and blog.",
        caption: "Explore section: team, reviews, videos and blog",
        width: 1440,
        height: 900,
      },
      {
        device: "desktop",
        src: "/projects/alter-academy/gallery/desktop-05.webp",
        alt: "Alter Academy workshop section with class photo and facts about course length, class size and app support.",
        caption: "Workshop facts: course length, class size, app support",
        width: 1440,
        height: 900,
      },
      {
        device: "desktop",
        src: "/projects/alter-academy/gallery/desktop-06.webp",
        alt: "Alter Academy video testimonial section with students talking about their training.",
        caption: "Video testimonials from trained students",
        width: 1440,
        height: 900,
      },
      {
        device: "mobile",
        src: "/projects/alter-academy/gallery/mobile-01.webp",
        alt: "Alter Academy homepage hero on mobile.",
        caption: "Mobile hero",
        width: 600,
        height: 1298,
      },
      {
        device: "mobile",
        src: "/projects/alter-academy/gallery/mobile-02.webp",
        alt: "Alter Academy course cards on mobile with price and booking button.",
        caption: "Mobile course cards",
        width: 600,
        height: 1298,
      },
      {
        device: "mobile",
        src: "/projects/alter-academy/gallery/mobile-03.webp",
        alt: "Alter Academy tools shop by brand on mobile.",
        caption: "Mobile shop by brand",
        width: 600,
        height: 1298,
      },
      {
        device: "mobile",
        src: "/projects/alter-academy/gallery/mobile-04.webp",
        alt: "Alter Academy explore grid on mobile.",
        caption: "Mobile explore grid",
        width: 600,
        height: 1298,
      },
    ],
  },
  {
    slug: "oakbridge-care-services",
    title: "Oakbridge Care Services",
    category: "web",
    shortDescription:
      "A complete website redesign for a new children's residential care provider in Berkshire.",
    summary:
      "A full redesign of the website for a new children's home provider with two small homes in Berkshire, built for placing authorities and families alike.",
    services: [
      "Website Redesign",
      "Information Architecture",
      "Referral Journey Design",
    ],
    capabilities: ["Our Homes", "Referral Journey", "Care Approach", "Careers"],
    year: "2026",
    status: "Client project, live",
    overview:
      "Oakbridge Care Services is a new provider of therapeutic residential care for children and young people aged 6 to 18, with two small homes in Berkshire, Sable House and Antelope House. The website was redesigned from the ground up in a warm, friendly style, with real photos of both homes. A notice that the homes are opening soon and going through Ofsted registration sits in the hero, so referrers see the current position at once. Separate pages cover the homes, the provider, its therapeutic approach, referrals and careers, and the referral page asks for initials and age only, never a full name.",
    features: [
      "Complete Website Redesign",
      "Real Photos of Both Homes",
      "Opening-Soon & Ofsted Registration Notice",
      "Referral Page: Initials & Age Only",
      "Careers Page for New Staff",
      "Responsive Mobile Layout",
    ],
    liveUrl: "https://oakbridgecareservices.co.uk/",
    thumbnail: {
      src: "/projects/oakbridge-care-services/thumbnail.webp",
      alt: "Oakbridge Care Services project cover showing the children's home website on desktop and mobile.",
      width: 1440,
      height: 810,
    },
    gallery: [
      {
        device: "desktop",
        src: "/projects/oakbridge-care-services/gallery/desktop-01.webp",
        alt: "Oakbridge Care Services homepage hero reading A safe home to grow up in, with photos of the two homes.",
        caption:
          "Homepage hero with the opening-soon notice and referral button",
        width: 1440,
        height: 900,
      },
      {
        device: "desktop",
        src: "/projects/oakbridge-care-services/gallery/desktop-02.webp",
        alt: "Oakbridge Care Services Our homes page introducing two small homes in Berkshire.",
        caption: "Our homes: two small homes, one big welcome",
        width: 1440,
        height: 900,
      },
      {
        device: "desktop",
        src: "/projects/oakbridge-care-services/gallery/desktop-03.webp",
        alt: "Oakbridge Care Services About page introducing the provider.",
        caption: "About Oakbridge",
        width: 1440,
        height: 900,
      },
      {
        device: "desktop",
        src: "/projects/oakbridge-care-services/gallery/desktop-04.webp",
        alt: "Oakbridge Care Services How we care page describing the therapeutic approach.",
        caption: "How we care: therapeutic, trauma-informed approach",
        width: 1440,
        height: 900,
      },
      {
        device: "desktop",
        src: "/projects/oakbridge-care-services/gallery/desktop-05.webp",
        alt: "Oakbridge Care Services Make a referral page asking for initials and age only.",
        caption: "Referral page for placing authorities",
        width: 1440,
        height: 900,
      },
      {
        device: "mobile",
        src: "/projects/oakbridge-care-services/gallery/mobile-01.webp",
        alt: "Oakbridge Care Services homepage on mobile.",
        caption: "Mobile homepage",
        width: 600,
        height: 1298,
      },
      {
        device: "mobile",
        src: "/projects/oakbridge-care-services/gallery/mobile-02.webp",
        alt: "Oakbridge Care Services Our homes page on mobile.",
        caption: "Mobile homes page",
        width: 600,
        height: 1298,
      },
      {
        device: "mobile",
        src: "/projects/oakbridge-care-services/gallery/mobile-03.webp",
        alt: "Oakbridge Care Services About page on mobile.",
        caption: "Mobile About page",
        width: 600,
        height: 1298,
      },
      {
        device: "mobile",
        src: "/projects/oakbridge-care-services/gallery/mobile-04.webp",
        alt: "Oakbridge Care Services referral page on mobile.",
        caption: "Mobile referral page",
        width: 600,
        height: 1298,
      },
    ],
  },
  {
    slug: "access-denied",
    title: "Access Denied Car Keys",
    category: "web",
    shortDescription:
      "A 77-page website for a mobile auto locksmith in Hertfordshire and Essex, built to turn searches into calls.",
    summary:
      "A new website for Tyler's mobile auto locksmith business, covering every service, vehicle brand and town it works in, with a call button and quote form on every page. Live on WordPress through a custom plugin.",
    services: [
      "Website Design",
      "Web Development",
      "WordPress Plugin",
      "SEO Setup",
    ],
    techStack: ["WordPress"],
    capabilities: [
      "Town Pages",
      "Vehicle Brand Pages",
      "Quote Form",
      "Call Tracking",
    ],
    client: "Access Denied Car Keys",
    year: "2026",
    status: "Live",
    overview:
      "Access Denied Car Keys is Tyler's mobile auto locksmith business in Hertfordshire and Essex, the same Tyler behind Alter Academy, with a large following for its filmed jobs. The new website is built around the way people search when they are locked out or have lost a key: a page for each service, each vehicle brand and each town covered, plus common problems and guides. Every page leads with a call button and a quick quote form, shows Tyler's real job photos and videos, and introduces Tyler in his own words. The site went live on WordPress in November 2026 through a custom plugin, with every old address kept and broken links redirected.",
    challenge:
      "The old site did not match the size of the business or how customers search. People look for a specific problem, car and place, often on a phone at the roadside, so the site needed a clear page for each of those searches and a call button that is never more than a tap away, without losing the pages that already ranked.",
    solution:
      "The site was designed and built as a generated prototype, from content written for each service, vehicle brand and town, and then moved into WordPress through a custom plugin. The plugin adds the page template, a quote form that emails each request, and a count of calls and enquiries by where the visitor came from. Real job photos are captioned with a town only when they were taken nearby, with location data stripped.",
    features: [
      "Town Pages Across Herts, Essex & North London",
      "A Page for Each Vehicle Brand",
      "Common Problems & Guides",
      "Call Button & Quote Form on Every Page",
      "Calls and Enquiries Counted by Source",
      "Old Addresses Kept, Broken Links Redirected",
    ],
    liveUrl: "https://www.accessdeniedlocksmith.co.uk/",
    thumbnail: {
      src: "/projects/access-denied/thumbnail.webp",
      alt: "Access Denied Car Keys locksmith website shown on laptop and mobile.",
      width: 1440,
      height: 810,
    },
    gallery: [
      {
        device: "desktop",
        src: "/projects/access-denied/gallery/desktop-01.webp",
        alt: "Access Denied homepage hero reading Locked out or lost your keys? We come to you, with a call button and quote form link.",
        caption: "Homepage hero with call and quote actions",
        width: 1440,
        height: 900,
      },
      {
        device: "desktop",
        src: "/projects/access-denied/gallery/desktop-02.webp",
        alt: "Access Denied section showing TikTok job videos and social follower counts.",
        caption: "Real job videos from Tyler's social channels",
        width: 1440,
        height: 900,
      },
      {
        device: "desktop",
        src: "/projects/access-denied/gallery/desktop-03.webp",
        alt: "Access Denied section introducing Tyler, the auto locksmith, with a photo at work.",
        caption: "Meet your auto locksmith, in Tyler's own words",
        width: 1440,
        height: 900,
      },
      {
        device: "desktop",
        src: "/projects/access-denied/gallery/desktop-04.webp",
        alt: "Access Denied services section with lost key replacement details and a call button.",
        caption: "Services explained for Hertfordshire and Essex",
        width: 1440,
        height: 900,
      },
      {
        device: "desktop",
        src: "/projects/access-denied/gallery/desktop-05.webp",
        alt: "Access Denied brand grid linking to pages for Range Rover, Land Rover, Jaguar, Mercedes, BMW and more.",
        caption: "Vehicle brands, each with its own page",
        width: 1440,
        height: 900,
      },
      {
        device: "desktop",
        src: "/projects/access-denied/gallery/desktop-06.webp",
        alt: "Access Denied Land Rover key replacement page with call and quote buttons and service facts.",
        caption: "A vehicle page: Land Rover key replacement",
        width: 1440,
        height: 900,
      },
      {
        device: "desktop",
        src: "/projects/access-denied/gallery/desktop-07.webp",
        alt: "Access Denied car key replacement and programming page for Herts, Essex and north London.",
        caption: "The car key replacement hub",
        width: 1440,
        height: 900,
      },
      {
        device: "mobile",
        src: "/projects/access-denied/gallery/mobile-01.webp",
        alt: "Access Denied homepage hero on mobile with a large call button.",
        caption: "Mobile hero with a large call button",
        width: 600,
        height: 1298,
      },
      {
        device: "mobile",
        src: "/projects/access-denied/gallery/mobile-02.webp",
        alt: "Access Denied job videos section on mobile.",
        caption: "Mobile job videos",
        width: 600,
        height: 1298,
      },
      {
        device: "mobile",
        src: "/projects/access-denied/gallery/mobile-03.webp",
        alt: "Access Denied social follower counts on mobile.",
        caption: "Mobile social proof",
        width: 600,
        height: 1298,
      },
      {
        device: "mobile",
        src: "/projects/access-denied/gallery/mobile-04.webp",
        alt: "Access Denied meet Tyler section on mobile.",
        caption: "Mobile: meet Tyler",
        width: 600,
        height: 1298,
      },
    ],
  },
  {
    slug: "fractional-leaders-group",
    title: "Fractional Leaders Group",
    category: "web",
    shortDescription:
      "An animated homepage redesign for a UK fractional leadership firm.",
    summary:
      "A new homepage for a UK firm that places part-time finance, marketing, people and technology directors, built to explain the offer to business owners more clearly.",
    services: ["Homepage Design", "Web Development", "Animation"],
    capabilities: [
      "Clear Service Overview",
      "Animated Sections",
      "Client Results",
      "Enquiry CTAs",
    ],
    status: "Live",
    overview:
      "Fractional Leaders Group connects growing UK businesses with experienced finance, marketing, people and technology directors who work part-time inside the business. The team wanted a homepage that explained what they do to business owners more clearly than the old one, with more motion and polish. The new page leads with a direct promise and a single “Talk to us about your business” action, then walks through the four expertise areas, the goals and problems owners bring, how the Regional Director model works, client results with before-and-after figures, what to expect from a first call, and an FAQ. Alongside the design, Hammad recorded a walkthrough video of the page and helped fix a cookie issue on the site.",
    features: [
      "Four Expertise Cards (CFO, CMO, CTO, HR Director)",
      "Goals & Challenges Section",
      "How We Work & Regional Director Model",
      "Client Results with Before & After Figures",
      "First-Call Walkthrough & FAQ",
      "Scroll Animations Across the Page",
    ],
    liveUrl: "https://www.fractionalleadersgroup.com/",
    clientReview: {
      name: "Beth",
      company: "Fractional Leaders Group",
      quote:
        "Hammad has been an absolute joy to work with. From the get-go his whole proposal was brilliant and he has been really patient with us going back and forth, going through various different designs. Our page is now slick, professional looking and really easy to work with.",
    },
    thumbnail: {
      src: "/projects/fractional-leaders-group/thumbnail.webp",
      alt: "Fractional Leaders Group homepage shown on laptop and mobile.",
      width: 1440,
      height: 810,
    },
    gallery: [
      {
        device: "desktop",
        src: "/projects/fractional-leaders-group/gallery/desktop-01.webp",
        alt: "Fractional Leaders Group homepage hero reading You've built the business. We help you take it further.",
        caption: "Homepage hero with a single call to action",
        width: 1440,
        height: 900,
      },
      {
        device: "desktop",
        src: "/projects/fractional-leaders-group/gallery/desktop-02.webp",
        alt: "Fractional Leaders Group expertise cards for finance, marketing, people and technology, above the goals section.",
        caption: "Four expertise cards and the goals section",
        width: 1440,
        height: 900,
      },
      {
        device: "desktop",
        src: "/projects/fractional-leaders-group/gallery/desktop-03.webp",
        alt: "Fractional Leaders Group how-we-work section with a quote from the Executive Chairman.",
        caption: "How we work, with the Executive Chairman's quote",
        width: 1440,
        height: 900,
      },
      {
        device: "desktop",
        src: "/projects/fractional-leaders-group/gallery/desktop-04.webp",
        alt: "Fractional Leaders Group client results section with a CFO story and before and after figures.",
        caption: "Client results with before and after figures",
        width: 1440,
        height: 900,
      },
      {
        device: "desktop",
        src: "/projects/fractional-leaders-group/gallery/desktop-05.webp",
        alt: "Fractional Leaders Group four-step first call section.",
        caption: "What to expect from your first call, in four steps",
        width: 1440,
        height: 900,
      },
      {
        device: "desktop",
        src: "/projects/fractional-leaders-group/gallery/desktop-06.webp",
        alt: "Fractional Leaders Group FAQ accordion and closing get-started section.",
        caption: "FAQ and closing call to action",
        width: 1440,
        height: 900,
      },
      {
        device: "mobile",
        src: "/projects/fractional-leaders-group/gallery/mobile-01.webp",
        alt: "Fractional Leaders Group homepage hero on mobile.",
        caption: "Mobile hero",
        width: 600,
        height: 1298,
      },
      {
        device: "mobile",
        src: "/projects/fractional-leaders-group/gallery/mobile-02.webp",
        alt: "Fractional Leaders Group expertise cards on mobile.",
        caption: "Mobile expertise cards",
        width: 600,
        height: 1298,
      },
      {
        device: "mobile",
        src: "/projects/fractional-leaders-group/gallery/mobile-03.webp",
        alt: "Fractional Leaders Group goals section on mobile.",
        caption: "Mobile goals section",
        width: 600,
        height: 1298,
      },
      {
        device: "mobile",
        src: "/projects/fractional-leaders-group/gallery/mobile-04.webp",
        alt: "Fractional Leaders Group challenges list on mobile.",
        caption: "Mobile challenges list",
        width: 600,
        height: 1298,
      },
    ],
  },
  {
    slug: "transparent-living",
    title: "Transparent Living",
    category: "web",
    shortDescription:
      "A quote-led website for an Essex glass balcony and balustrade installer.",
    summary:
      "A website for an Essex company that makes and fits frameless glass balconies, balustrades and Juliet balconies, built to turn local searches into free site-visit enquiries.",
    services: ["Website Design", "Web Development"],
    capabilities: [
      "Product Pages",
      "Project Gallery",
      "Before & After Slider",
      "Free Quote Enquiries",
    ],
    status: "Live",
    overview:
      "Transparent Living designs, makes and fits glass balconies, balustrades and Juliet balconies across Essex, the South East and up to Cambridge. The website leads with a clear offer and a free site visit, then lays out the range: frameless and post-and-rail glass balconies, balustrades, Juliet balconies and staircases. Recent projects and a drag-to-compare before and after slider show real jobs, while a postcode checker, a list of areas covered, a how-it-works sequence and common questions on cost, planning permission and Building Regulations answer buyers before they call. Every page keeps phone, WhatsApp and quote enquiries within reach.",
    features: [
      "Product Pages for Each Balcony & Balustrade Type",
      "Recent Projects & Photo Gallery",
      "Before & After Comparison Slider",
      "Postcode & Areas-Covered Checker",
      "Free Site Visit Quote Enquiries",
      "Planning & Building Regulations FAQs",
    ],
    liveUrl: "https://transparentliving.co.uk/",
    thumbnail: {
      src: "/projects/transparent-living/thumbnail.webp",
      alt: "Transparent Living project cover showing the glass balcony website on laptop and mobile.",
      width: 1440,
      height: 810,
    },
    gallery: [
      {
        device: "desktop",
        src: "/projects/transparent-living/gallery/desktop-01.webp",
        alt: "Transparent Living homepage hero reading Glass balconies and balustrades in Essex, with quote and WhatsApp buttons.",
        caption: "Homepage hero with free quote and WhatsApp actions",
        width: 1440,
        height: 900,
      },
      {
        device: "desktop",
        src: "/projects/transparent-living/gallery/desktop-02.webp",
        alt: "Transparent Living product cards for frameless balconies, bespoke frame balconies, balustrades and Juliet balconies.",
        caption: "Product cards for each balcony and balustrade type",
        width: 1440,
        height: 900,
      },
      {
        device: "desktop",
        src: "/projects/transparent-living/gallery/desktop-03.webp",
        alt: "Transparent Living recent projects gallery with photos of finished glass installations.",
        caption: "Recent projects gallery",
        width: 1440,
        height: 900,
      },
      {
        device: "desktop",
        src: "/projects/transparent-living/gallery/desktop-04.webp",
        alt: "Transparent Living before and after comparison slider showing real jobs.",
        caption: "Drag-to-compare before and after slider",
        width: 1440,
        height: 900,
      },
      {
        device: "desktop",
        src: "/projects/transparent-living/gallery/desktop-05.webp",
        alt: "Transparent Living four-step how it works section and areas covered panel with a postcode checker.",
        caption: "How it works and the areas covered with a postcode checker",
        width: 1440,
        height: 900,
      },
      {
        device: "desktop",
        src: "/projects/transparent-living/gallery/desktop-06.webp",
        alt: "Transparent Living FAQ section covering cost, planning permission and Building Regulations.",
        caption: "Common questions on cost, planning and Building Regulations",
        width: 1440,
        height: 900,
      },
      {
        device: "mobile",
        src: "/projects/transparent-living/gallery/mobile-01.webp",
        alt: "Transparent Living homepage hero on mobile.",
        caption: "Mobile hero",
        width: 600,
        height: 1298,
      },
      {
        device: "mobile",
        src: "/projects/transparent-living/gallery/mobile-02.webp",
        alt: "Transparent Living introduction section on mobile.",
        caption: "Mobile intro",
        width: 600,
        height: 1298,
      },
      {
        device: "mobile",
        src: "/projects/transparent-living/gallery/mobile-03.webp",
        alt: "Transparent Living product cards on mobile.",
        caption: "Mobile product cards",
        width: 600,
        height: 1298,
      },
      {
        device: "mobile",
        src: "/projects/transparent-living/gallery/mobile-04.webp",
        alt: "Transparent Living recent projects on mobile.",
        caption: "Mobile recent projects",
        width: 600,
        height: 1298,
      },
    ],
  },
  {
    slug: "bovi-access",
    title: "BOVI Access",
    category: "web",
    shortDescription:
      "A business website for rope access and external property maintenance.",
    summary:
      "A conversion-focused website for a commercial rope-access and external-maintenance contractor working across London and the South East.",
    services: [
      "Website Design",
      "Responsive Build",
      "SEO Setup",
      "CMS Handover",
    ],
    techStack: ["Wix Studio"],
    capabilities: [
      "Service Showcase",
      "Project Portfolio",
      "Service Areas",
      "Quote Enquiries",
    ],
    status: "Client project",
    overview:
      "BOVI Access is a commercial rope-access and external-maintenance contractor working on buildings across London and the South East, where winning work depends on reading as credible and being easy to reach. The website sets out the services, completed projects and covered service areas in a clear structure, and keeps a phone number and a Request a Quote action in the header at every scroll position. It was built on Wix Studio so the team can edit their own content after handover, with mobile optimisation and SEO setup included.",
    features: [
      "Rope Access Service Showcase",
      "Projects & Work Presentation",
      "Service Area Coverage",
      "Persistent Quote & Call CTAs",
      "Mobile-Optimised Responsive Build",
      "Client-Editable Content & SEO Setup",
    ],
    liveUrl: "https://boviaccess.co.uk/",
    clientReview: {
      name: "Renan Borges Vieira",
      company: "BOVI Access",
      quote:
        "Hammad Ahmed did a great job on my new website. I'm very happy with the result. It was always helpful and easy to work with. I really recommend him.",
    },
    thumbnail: {
      src: "/projects/bovi-access/thumbnail.webp",
      alt: "BOVI Access project cover showing the rope-access website on desktop and mobile.",
      width: 1440,
      height: 810,
    },
    gallery: [
      {
        device: "desktop",
        src: "/projects/bovi-access/gallery/desktop-01.webp",
        alt: "BOVI Access homepage hero reading Specialist Rope Access and Building Maintenance, with an animated rope access figure.",
        caption: "Homepage hero with the rope access animation",
        width: 1440,
        height: 900,
      },
      {
        device: "desktop",
        src: "/projects/bovi-access/gallery/desktop-02.webp",
        alt: "BOVI Access introduction for property managers and facilities teams across London with a Request a Quote button.",
        caption: "Introduction with a Request a Quote action",
        width: 1440,
        height: 900,
      },
      {
        device: "desktop",
        src: "/projects/bovi-access/gallery/desktop-03.webp",
        alt: "BOVI Access Our Services section introducing four specialist services.",
        caption: "Services section: four specialist services",
        width: 1440,
        height: 900,
      },
      {
        device: "desktop",
        src: "/projects/bovi-access/gallery/desktop-04.webp",
        alt: "BOVI Access featured project card for an external waste stack replacement in Victoria, London.",
        caption: "Featured case study card",
        width: 1440,
        height: 900,
      },
      {
        device: "desktop",
        src: "/projects/bovi-access/gallery/desktop-05.webp",
        alt: "BOVI Access why-choose-us cards, insurance note and client review.",
        caption: "Why BOVI Access, insurance note and client reviews",
        width: 1440,
        height: 900,
      },
      {
        device: "desktop",
        src: "/projects/bovi-access/gallery/desktop-06.webp",
        alt: "BOVI Access closing section asking Need a specialist rope access contractor.",
        caption: "Closing call to action for new enquiries",
        width: 1440,
        height: 900,
      },
      {
        device: "mobile",
        src: "/projects/bovi-access/gallery/mobile-01.webp",
        alt: "BOVI Access homepage hero on mobile.",
        caption: "Mobile hero",
        width: 600,
        height: 1298,
      },
      {
        device: "mobile",
        src: "/projects/bovi-access/gallery/mobile-02.webp",
        alt: "BOVI Access introduction and quote button on mobile.",
        caption: "Mobile introduction",
        width: 600,
        height: 1298,
      },
      {
        device: "mobile",
        src: "/projects/bovi-access/gallery/mobile-03.webp",
        alt: "BOVI Access service cards on mobile.",
        caption: "Mobile service cards",
        width: 600,
        height: 1298,
      },
      {
        device: "mobile",
        src: "/projects/bovi-access/gallery/mobile-04.webp",
        alt: "BOVI Access service list on mobile.",
        caption: "Mobile service list",
        width: 600,
        height: 1298,
      },
    ],
  },
  {
    slug: "lockabea",
    title: "Lockabea",
    category: "web",
    shortDescription:
      "A product-led storefront for a personal-security smartwatch.",
    summary:
      "A storefront for a lockable personal-security smartwatch, built to explain an unfamiliar product and carry visitors through to a pre-order.",
    services: [
      "Product Website Design",
      "Frontend Development",
      "Pre-Order & Lead Capture",
    ],
    techStack: ["Next.js", "React", "Vercel"],
    capabilities: [
      "Product Storytelling",
      "Spec Comparison",
      "Pre-Order Flow",
      "Lead Capture",
    ],
    status: "Live",
    overview:
      "Lockabea sells a lockable personal-security smartwatch aimed at children, students, adults and seniors, and the storefront has to explain an unfamiliar product before anyone will commit to a pre-order. The site works through that argument in order: the physical lock-and-key clasp, standalone 4G calling, live location sharing and silent SOS, followed by the full hardware specification, the CE, FCC and RoHS certifications and an FAQ for buyers who want the fine print. Everything funnels into the pre-order page and an early-access email capture.",
    features: [
      "Product-Focused Landing Experience",
      "Lock-and-Key Security Explainer",
      "Hardware Specification Tables",
      "Certification & Compliance Section",
      "Pre-Order & Early-Access Capture",
      "Expandable FAQ",
    ],
    liveUrl: "https://www.lockabea.com/",
    // Observed on the live site; nothing here is inferred.
    thumbnail: {
      src: "/projects/lockabea/thumbnail.webp",
      alt: "Lockabea project cover showing the storefront on desktop and mobile.",
      width: 1440,
      height: 810,
    },
    gallery: [
      {
        device: "desktop",
        src: "/projects/lockabea/gallery/desktop-01.webp",
        alt: "Lockabea homepage hero reading Locked for Security, Designed for real life, with the smartwatch and a pre-order button.",
        caption: "Homepage hero with the pre-order offer",
        width: 1440,
        height: 900,
      },
      {
        device: "desktop",
        src: "/projects/lockabea/gallery/desktop-02.webp",
        alt: "Lockabea statement section about personal security and communication.",
        caption: "Brand statement on what the watch is for",
        width: 1440,
        height: 900,
      },
      {
        device: "desktop",
        src: "/projects/lockabea/gallery/desktop-03.webp",
        alt: "Lockabea feature slider explaining the band that only a physical key can remove.",
        caption: "Feature slider: the key-locked band",
        width: 1440,
        height: 900,
      },
      {
        device: "desktop",
        src: "/projects/lockabea/gallery/desktop-04.webp",
        alt: "Lockabea founder story section titled When it matters most, a phone isn't always enough.",
        caption: "Founder story: why Lockabea was built",
        width: 1440,
        height: 900,
      },
      {
        device: "desktop",
        src: "/projects/lockabea/gallery/desktop-05.webp",
        alt: "Lockabea section explaining what personal means for the wearer's privacy.",
        caption: "Privacy promise: what personal means",
        width: 1440,
        height: 900,
      },
      {
        device: "desktop",
        src: "/projects/lockabea/gallery/desktop-06.webp",
        alt: "Lockabea hardware section with display, connectivity, camera and sensor specs.",
        caption: "Hardware specs laid out for buyers",
        width: 1440,
        height: 900,
      },
      {
        device: "mobile",
        src: "/projects/lockabea/gallery/mobile-01.webp",
        alt: "Lockabea homepage hero on mobile with the pre-order button.",
        caption: "Mobile hero",
        width: 600,
        height: 1298,
      },
      {
        device: "mobile",
        src: "/projects/lockabea/gallery/mobile-02.webp",
        alt: "Lockabea statement section on mobile.",
        caption: "Mobile statement",
        width: 600,
        height: 1298,
      },
      {
        device: "mobile",
        src: "/projects/lockabea/gallery/mobile-03.webp",
        alt: "Lockabea feature slider on mobile.",
        caption: "Mobile feature slider",
        width: 600,
        height: 1298,
      },
      {
        device: "mobile",
        src: "/projects/lockabea/gallery/mobile-04.webp",
        alt: "Lockabea key-lock feature card on mobile.",
        caption: "Mobile key-lock feature",
        width: 600,
        height: 1298,
      },
    ],
  },
  {
    slug: "oasis-house",
    title: "Oasis House",
    category: "web",
    shortDescription:
      "A care-focused website for children's residential services.",
    summary:
      "A website for a small children's residential home, written for two audiences at once: families, and the professionals who make placements.",
    services: [
      "Website Design",
      "Information Architecture",
      "Referral Journey Design",
    ],
    capabilities: [
      "Care Information",
      "Referral Journey",
      "Professionals Area",
      "Vacancies",
    ],
    status: "Client project",
    overview:
      "Oasis House is a small children's residential home for up to two young people aged five to seventeen, and its website has to speak to two audiences at once: families, and the local-authority professionals who make placements. The design leads with a child-centred tone — \"Somewhere a child can simply be a child\" — then separates care information for families from a referral route for professionals, with team, vacancies and contact sections held in a clear top-level navigation. A notice about the home's progress through Ofsted registration sits in the hero, so referrers see the current position before they enquire.",
    features: [
      "Child-Centred Content Structure",
      "Care & Support Information",
      "Referral & Placement Journey",
      "Professionals Information Area",
      "Team & Vacancies Sections",
      "Responsive Accessibility-Focused Design",
    ],
    liveUrl: "https://oasis-house.net/",
    clientReview: {
      name: "Margaret Firth",
      company: "Oasis House",
      quote:
        "You've been amazing. You've been very patient. Your professionalism speaks volumes, and I would not hesitate using your company and services again.",
    },
    thumbnail: {
      src: "/projects/oasis-house/thumbnail.webp",
      alt: "Oasis House project cover showing the children's residential care website on desktop and mobile.",
      width: 1440,
      height: 810,
    },
    gallery: [
      {
        device: "desktop",
        src: "/projects/oasis-house/gallery/desktop-01.webp",
        alt: "Oasis House homepage hero reading Somewhere a child can simply be a child, with placement and about buttons.",
        caption:
          "Homepage hero with the child-centred message and Ofsted status note",
        width: 1440,
        height: 900,
      },
      {
        device: "desktop",
        src: "/projects/oasis-house/gallery/desktop-02.webp",
        alt: "Oasis House care model section with three principles.",
        caption:
          "Care model: small by design, trauma-informed, relationship-based",
        width: 1440,
        height: 900,
      },
      {
        device: "desktop",
        src: "/projects/oasis-house/gallery/desktop-03.webp",
        alt: "Oasis House section showing the rooms of the home.",
        caption: "Rooms a child would live in",
        width: 1440,
        height: 900,
      },
      {
        device: "desktop",
        src: "/projects/oasis-house/gallery/desktop-04.webp",
        alt: "Oasis House statement section on a dark green background reading Behaviour is communication.",
        caption: "Behaviour is communication",
        width: 1440,
        height: 900,
      },
      {
        device: "desktop",
        src: "/projects/oasis-house/gallery/desktop-05.webp",
        alt: "Oasis House numbered list covering approach to care, education and safeguarding.",
        caption: "What a commissioner checks for and what a parent hopes for",
        width: 1440,
        height: 900,
      },
      {
        device: "desktop",
        src: "/projects/oasis-house/gallery/desktop-06.webp",
        alt: "Oasis House section for social workers and commissioning teams with a Discuss a Future Placement button.",
        caption: "Referral route for social workers and commissioners",
        width: 1440,
        height: 900,
      },
      {
        device: "mobile",
        src: "/projects/oasis-house/gallery/mobile-01.webp",
        alt: "Oasis House homepage hero on mobile.",
        caption: "Mobile hero",
        width: 600,
        height: 1298,
      },
      {
        device: "mobile",
        src: "/projects/oasis-house/gallery/mobile-02.webp",
        alt: "Oasis House registration position section on mobile.",
        caption: "Mobile registration position",
        width: 600,
        height: 1298,
      },
      {
        device: "mobile",
        src: "/projects/oasis-house/gallery/mobile-03.webp",
        alt: "Oasis House care model on mobile.",
        caption: "Mobile care model",
        width: 600,
        height: 1298,
      },
      {
        device: "mobile",
        src: "/projects/oasis-house/gallery/mobile-04.webp",
        alt: "Oasis House rooms section on mobile.",
        caption: "Mobile rooms section",
        width: 600,
        height: 1298,
      },
    ],
  },
  {
    slug: "tourch-reliable-rides",
    title: "Tourch — Reliable Rides",
    category: "apps",
    shortDescription:
      "A ride-hailing app with booking, live tracking and trip-sharing features.",
    summary:
      "A ride-hailing app for riders and drivers, released on both stores and operating in Houston and Dallas.",
    platform: ["iOS", "Android"],
    capabilities: [
      "Ride Booking",
      "Scheduled Rides",
      "Live Tracking",
      "Safety Center",
      "Cashless Payments",
    ],
    status: "Released on App Store & Google Play",
    overview:
      "Tourch is a ride-hailing app built around making a trip feel accounted for, currently operating in Houston and Dallas. Riders book on demand or schedule up to thirty days ahead, choose between the Tourch Go and Tourch Eco vehicle tiers, watch the driver arrive live and pay by card, while a Safety Center covers live-location sharing, a trip link for emergency contacts and a trip PIN. The app also handles booking a ride for someone else and weekly route subscriptions for a regular commute, alongside a driver side for going online, taking nearby requests and tracking earnings.",
    features: [
      "On-Demand & Scheduled Booking",
      "Live Driver Tracking",
      "Safety Center & Trip Sharing",
      "Cashless Card Payments",
      "Book for Someone Else",
      "Driver Request & Earnings Flow",
    ],
    links: [
      {
        label: "App Store",
        href: "https://apps.apple.com/us/app/tourch-reliable-rides/id6772714557",
        type: "app-store",
      },
      {
        label: "Google Play",
        href: "https://play.google.com/store/apps/details?id=com.tourchgo.rides",
        type: "google-play",
      },
    ],
    thumbnail: {
      src: "/projects/tourch-reliable-rides/thumbnail.webp",
      alt: "Tourch project cover showing the ride-hailing app booking and tracking screens.",
      width: 1440,
      height: 810,
    },
    gallery: [
      {
        device: "mobile",
        src: "/projects/tourch-reliable-rides/gallery/mobile-01.webp",
        alt: "Tourch rider home screen showing nearby cars on a map and a destination search.",
        caption: "Rider home: nearby cars and destination search",
        width: 600,
        height: 1300,
      },
      {
        device: "mobile",
        src: "/projects/tourch-reliable-rides/gallery/mobile-02.webp",
        alt: "Tourch ride options screen with Tourch Go and Tourch Eco prices and a card payment method.",
        caption: "Choosing a ride tier and paying by card",
        width: 600,
        height: 1300,
      },
      {
        device: "mobile",
        src: "/projects/tourch-reliable-rides/gallery/mobile-03.webp",
        alt: "Tourch onboarding screen titled Your Safety Matters.",
        caption: "Onboarding built around rider safety",
        width: 600,
        height: 1299,
      },
      {
        device: "mobile",
        src: "/projects/tourch-reliable-rides/gallery/mobile-04.webp",
        alt: "Tourch driver app quick ride request with pickup, drop-off, fare and accept and reject buttons.",
        caption: "Driver app: a quick ride request",
        width: 600,
        height: 1299,
      },
      {
        device: "mobile",
        src: "/projects/tourch-reliable-rides/gallery/mobile-05.webp",
        alt: "Tourch driver app online screen with nearby ride fares and auto-accept ride settings.",
        caption: "Driver app: online, with nearby fares and ride settings",
        width: 600,
        height: 1299,
      },
    ],
  },
  {
    slug: "ssp-statify",
    title: "SSP Statify",
    category: "apps",
    shortDescription:
      "The live scoring and broadcast engine behind SSP Esports' PUBG Mobile streams, plus the sspstatify.com tournament platform.",
    summary:
      "I built the engine that runs the live scoreboard, match standings and MVP overlays on SSP Esports' YouTube streams (12K subscribers, 500+ videos), and the sspstatify.com platform that holds the stats.",
    platform: ["Web"],
    capabilities: [
      "Broadcast Overlay Engine",
      "Live Match Data",
      "Player Analytics",
      "Tournament Records",
      "Data API",
    ],
    overview:
      "The same engine drives the graphics viewers see on SSP Esports' YouTube streams: the live in-game scoreboard, match standings after every game and the overall MVP card, updated from the match data rather than typed in by hand. SSP Statify turns competitive match activity into statistics an esports audience can actually use. The platform pulls live match data into one dashboard alongside player performance analytics and tournament insights, with browsable team, player and tournament records behind it. A public API exposes the same data for use outside the dashboard.",
    features: [
      "Live Broadcast Overlays: Scoreboard, Standings & MVP",
      "Live Match Data",
      "Player Performance Analytics",
      "Team & Roster Records",
      "Tournament Insights",
      "Analytics Dashboard",
      "Public Data API",
    ],
    gallery: [
      {
        device: "desktop",
        src: "/projects/ssp-statify/gallery/stream-7200.webp",
        alt: "Match standings overlay on an SSP Esports Juggernaut III grand finals stream, listing teams with place, eliminations and points.",
        caption: "Match standings overlay on a live SSP Esports stream",
        width: 1440,
        height: 810,
      },
      {
        device: "desktop",
        src: "/projects/ssp-statify/gallery/stream-5400.webp",
        alt: "Overall MVP overlay showing a player's eliminations, knocks, damage and assists.",
        caption: "Overall MVP card, filled from match data",
        width: 1440,
        height: 810,
      },
      {
        device: "desktop",
        src: "/projects/ssp-statify/gallery/stream-3600.webp",
        alt: "Live gameplay with the team scoreboard overlay down the right side of the stream.",
        caption: "Live in-game scoreboard during a match",
        width: 1440,
        height: 810,
      },
      {
        device: "desktop",
        src: "/projects/ssp-statify/gallery/stream-1800.webp",
        alt: "Map overlay showing team positions and the flight path before a match.",
        caption: "Map view with team positions",
        width: 1440,
        height: 810,
      },
      {
        device: "desktop",
        src: "/projects/ssp-statify/gallery/desktop-01.webp",
        alt: "sspstatify.com homepage reading This is esports ops, with the latest news panel.",
        caption: "sspstatify.com homepage",
        width: 1440,
        height: 900,
      },
    ],
    thumbnail: {
      src: "/projects/ssp-statify/thumbnail.webp",
      alt: "SSP Statify cover: the match standings overlay from an SSP Esports stream on a laptop.",
      width: 1440,
      height: 810,
    },
  },
  {
    slug: "cricket-analytics",
    title: "Cricket Analytics SaaS Platform",
    category: "apps",
    shortDescription:
      "A SaaS project for cricket data, performance analysis and insights.",
    summary:
      "A cricket analytics product for professional franchises, presenting match data as tactical intelligence rather than raw numbers.",
    platform: ["Web"],
    capabilities: [
      "Player Profiles",
      "Pitch & Catch Maps",
      "Scoring Zones",
      "Tactical Reports",
    ],
    overview:
      "A cricket analytics product aimed at professional franchises, framing match data as tactical intelligence rather than a table of numbers. Its analysis suite is built around individual player profiles carrying impact scores and role tags, supported by pitch maps, catch maps, wagon wheels and scoring-zone breakdowns. The public site presents the suite alongside the reporting service and a route to request a demo.",
    features: [
      "Player Performance Profiles",
      "Pitch & Catch Maps",
      "Wagon Wheel & Scoring Zones",
      "Tactical Analysis Reports",
      "Demo & Enquiry Flow",
    ],
    gallery: [
      {
        device: "desktop",
        src: "/projects/cricket-analytics/desktop.webp",
        alt: "The Cricket Analytics platform homepage with its tactical analysis panel.",
        caption: "Platform homepage with the tactical analysis panel.",
        width: 1037,
        height: 526,
      },
    ],
    thumbnail: {
      src: "/projects/cricket-analytics/thumbnail.webp",
      alt: "Cricket Analytics cover: the platform homepage on a laptop.",
      width: 1440,
      height: 810,
    },
  },
  {
    slug: "nutripak",
    title: "NutriPak",
    category: "apps",
    shortDescription:
      "A nutrition app combining Pakistani food logging and AI-assisted meal planning.",
    summary:
      "A nutrition app built around Pakistani foods, pairing meal logging and micronutrient tracking with AI-generated diet plans and nutritionist consultations.",
    platform: ["iOS", "Android", "Web admin"],
    services: [
      "Mobile App Development",
      "Backend & Cloud Setup",
      "AI Integration",
    ],
    techStack: ["Flutter", "Dart", "Firebase", "Gemini API"],
    capabilities: [
      "Local Food Database",
      "Meal Tracking",
      "Health Warnings",
      "AI Diet Plans",
      "Consultations",
    ],
    status: "In development",
    overview:
      "NutriPak is a nutrition app built for Pakistani eating habits, where generic calorie counters fall down because their food databases do not contain roti, daal or local snacks. It handles onboarding and target calculation, then meal logging with calorie, macro and micronutrient tracking, and raises food warnings tied to a user's own health conditions. On top of that sit AI-generated diet plans constrained to the local, halal-friendly food catalogue, a nutritionist consultation flow, and progress tracking for weight, activity and sleep.",
    features: [
      "Pakistani Food Database",
      "Meal Logging & Daily Summaries",
      "Macro & Micronutrient Tracking",
      "Health-Condition Food Warnings",
      "AI-Generated Diet Plans",
      "Nutritionist Consultation Flow",
    ],
    githubUrl: "https://github.com/Hammadahmad-ux/nutripak",
    thumbnail: {
      src: "/projects/nutripak/thumbnail.webp",
      alt: "NutriPak project cover showing the nutrition app home and AI diet plan screens.",
      width: 1440,
      height: 810,
    },
    gallery: [
      {
        device: "mobile",
        src: "/projects/nutripak/gallery/mobile-01.webp",
        alt: "NutriPak splash screen reading Assalam-o-Alaikum, AI-Powered Nutrition.",
        caption: "Splash screen with the NutriPak greeting",
        width: 600,
        height: 888,
      },
      {
        device: "mobile",
        src: "/projects/nutripak/gallery/mobile-02.webp",
        alt: "NutriPak profile setup step asking What's your goal, with weight loss selected.",
        caption: "Onboarding: choosing a health goal",
        width: 600,
        height: 888,
      },
      {
        device: "mobile",
        src: "/projects/nutripak/gallery/mobile-03.webp",
        alt: "NutriPak You're All Set screen with a 2052 kcal daily target and carb, protein and fat split.",
        caption: "Personal daily calorie and macro target",
        width: 600,
        height: 888,
      },
      {
        device: "mobile",
        src: "/projects/nutripak/gallery/mobile-04.webp",
        alt: "NutriPak food search suggesting chai, boiled egg, paratha and other local foods with calories.",
        caption: "Food search with Pakistani and halal foods",
        width: 600,
        height: 888,
      },
      {
        device: "mobile",
        src: "/projects/nutripak/gallery/mobile-05.webp",
        alt: "NutriPak food detail for anda paratha with calories, serving size and macronutrients.",
        caption: "Food detail with serving size and macros",
        width: 600,
        height: 888,
      },
      {
        device: "mobile",
        src: "/projects/nutripak/gallery/mobile-06.webp",
        alt: "NutriPak diary with calories consumed against the daily target and logged breakfast items.",
        caption: "Food diary with daily summary",
        width: 600,
        height: 888,
      },
      {
        device: "mobile",
        src: "/projects/nutripak/gallery/mobile-07.webp",
        alt: "NutriPak micronutrients screen showing vitamin and mineral intake against personal targets.",
        caption: "Micronutrient tracking against personal targets",
        width: 600,
        height: 888,
      },
      {
        device: "mobile",
        src: "/projects/nutripak/gallery/mobile-08.webp",
        alt: "NutriPak AI-generated 7-day Pakistani halal weight loss plan with daily meals and macros.",
        caption: "AI-generated 7-day Pakistani halal diet plan",
        width: 600,
        height: 888,
      },
      {
        device: "mobile",
        src: "/projects/nutripak/gallery/mobile-09.webp",
        alt: "NutriPak nutritionist profile with credentials, reviews and a request consultation button.",
        caption: "Nutritionist profile and consultation booking",
        width: 600,
        height: 888,
      },
      {
        device: "mobile",
        src: "/projects/nutripak/gallery/mobile-10.webp",
        alt: "NutriPak progress screen with a weight trend chart, weekly calories and macro rings.",
        caption: "Progress: weight trend and weekly calories",
        width: 600,
        height: 888,
      },
    ],
  },
  {
    slug: "instant-auto-shopper",
    title: "Instant Auto Shopper",
    category: "automation",
    shortDescription:
      "A daily pricing-intelligence system for Colonial Subaru in the USA that tracks competitor car discounts and emails the sales team a report every morning.",
    summary:
      "A full system for Colonial Subaru (USA): every morning it reads the stock and advertised discounts of nearby Subaru dealers, compares them with Colonial's own 25 models, flags where Colonial is losing deals and emails the report to the team.",
    client: "Colonial Subaru (USA)",
    year: "2026",
    platform: ["Web dashboard"],
    capabilities: [
      "Daily Competitor Scans",
      "Discount Gap Alerts",
      "Vehicle Lookup",
      "Daily Reports",
      "Customer Card",
    ],
    overview:
      "Built for Colonial Subaru, a family-owned Subaru dealer in the USA, and in daily use. Each morning around 10 AM Eastern it reads Colonial's own new inventory (about 165 cars) and the websites of four or five nearby Subaru dealers, then compares advertised discounts model by model after doc fees. Any car where Colonial is $300 or more behind the deepest competitor is flagged, and by about 10:30 AM the report is emailed to the team; 49 daily reports had gone out by early December 2026. Staff can also look up any car by stock number or VIN and print a customer card for the showroom. A pricing-intelligence dashboard for a car dealership. Every morning it reads the websites of competing dealers, compares their advertised discounts against the dealership's own across its vehicle range, and flags the cars where the gap is large enough to lose a sale. The team sees which vehicles need action first, which competitor is pushing hardest, and a trust panel showing when each dealer was last read and how many cars were captured.",
    features: [
      "Daily Dealer Website Scans",
      "Discount Gap Alerts",
      "Competitor Comparison",
      "Vehicle Lookup",
      "Daily Reports",
      "Scan Trust Summary",
      "Printable Customer Card",
    ],
    gallery: [
      {
        device: "desktop",
        src: "/projects/instant-auto-shopper/gallery/dashboard.webp",
        alt: "Colonial Subaru pricing dashboard showing today's scan time, losing deals, over-discounted cars, the biggest gap and dealers checked.",
        caption: "Daily dashboard: where Colonial's discounts stand today",
        width: 1512,
        height: 771,
      },
      {
        device: "desktop",
        src: "/projects/instant-auto-shopper/gallery/chart.webp",
        alt: "Bar chart of each vehicle's discount gap against the deepest competitor, with a $300 alert line.",
        caption:
          "Every model against the deepest competitor, with the $300 alert line",
        width: 1512,
        height: 771,
      },
      {
        device: "desktop",
        src: "/projects/instant-auto-shopper/gallery/dealers.webp",
        alt: "Ranking of competing dealers by how often they offer the deepest discount, with names replaced by Dealer A, B and C.",
        caption: "Which competitor pushes hardest (dealer names hidden)",
        width: 1512,
        height: 771,
      },
      {
        device: "desktop",
        src: "/projects/instant-auto-shopper/gallery/reports.webp",
        alt: "List of daily reports with alert counts, dealers checked and email sent status.",
        caption: "A report emailed to the team every morning",
        width: 1512,
        height: 771,
      },
    ],
    clientReview: {
      name: "Instant Auto Shopper",
      company: "AI & Automation client",
      quote:
        "I just wanted to personally thank you for helping me complete this automation project. It's really streamlined our processes, saved us a ton of time and made us much more competitive. I appreciate your professionalism, your communication, and just sharing your talent with our team.",
    },
    thumbnail: {
      src: "/projects/instant-auto-shopper/thumbnail.webp",
      alt: "Instant Auto Shopper cover: the Colonial Subaru pricing dashboard on a laptop.",
      width: 1440,
      height: 810,
    },
    workflow: [
      {
        kind: "trigger",
        title: "Every morning",
        detail: "The automation starts on a daily schedule.",
      },
      {
        kind: "step",
        title: "Read competitor websites",
        detail:
          "Opens each nearby dealer's site and reads the advertised offers.",
      },
      {
        kind: "step",
        title: "Compare discounts",
        detail:
          "Lines up each competitor's discount against the dealership's own, car by car.",
      },
      {
        kind: "step",
        title: "Flag the gaps",
        detail:
          "Marks the vehicles where the gap is big enough to lose a sale.",
      },
      {
        kind: "result",
        title: "Dashboard and daily report",
        detail:
          "The team sees which cars need action first and when each dealer was last read.",
      },
    ],
  },
  {
    slug: "whatsapp-ai-agent",
    title: "WhatsApp AI Agent",
    category: "automation",
    shortDescription:
      "Conversational automation for WhatsApp enquiries and lead capture.",
    summary:
      "A conversational automation that answers WhatsApp enquiries instantly, qualifies the job and books it, then hands the lead to the team.",
    platform: ["WhatsApp"],
    capabilities: [
      "Instant Replies",
      "Lead Qualification",
      "Appointment Booking",
      "CRM Handoff",
      "Human Escalation",
    ],
    overview:
      "A WhatsApp automation for service businesses that lose enquiries the moment the office closes. The agent replies to an incoming message straight away, asks the questions needed to qualify the job, offers real appointment slots and confirms the booking with a reminder, then writes the lead into the CRM and notifies the team. A customer can ask for a person at any point, which hands the conversation over rather than leaving them stuck with the bot.",
    features: [
      "Automated WhatsApp Conversations",
      "Lead Qualification",
      "Appointment Booking & Reminders",
      "CRM Handoff",
      "Human Escalation",
      "Team Notifications",
    ],
    gallery: [
      {
        device: "desktop",
        src: "/projects/whatsapp-ai-agent/desktop.webp",
        alt: "WhatsApp AI Agent overview showing an assistant conversation and its automation workflow.",
        caption: "Assistant conversation beside its automation workflow.",
        width: 1440,
        height: 810,
      },
    ],
    thumbnail: {
      src: "/projects/whatsapp-ai-agent/thumbnail.webp",
      alt: "WhatsApp AI Agent cover: diagram of the enquiry workflow, from the first message to the CRM.",
      width: 1440,
      height: 810,
    },
    workflow: [
      {
        kind: "trigger",
        title: "A WhatsApp message arrives",
        detail: "Any time of day, including after the office closes.",
        tools: ["WhatsApp"],
      },
      {
        kind: "step",
        title: "Instant reply",
        detail: "The agent answers straight away.",
      },
      {
        kind: "step",
        title: "Qualify the job",
        detail: "Asks the questions needed to understand the enquiry.",
      },
      {
        kind: "step",
        title: "Book a slot",
        detail: "Offers real appointment slots, confirms and sends a reminder.",
      },
      {
        kind: "branch",
        title: "Customer asks for a person",
        detail:
          "The chat is handed to a staff member instead of staying with the bot.",
      },
      {
        kind: "result",
        title: "Lead in the CRM, team notified",
        detail:
          "The lead is written into the CRM and the team gets a notification.",
      },
    ],
  },
  {
    slug: "home-services-ai-dispatcher",
    title: "Home Services AI Dispatcher",
    category: "automation",
    shortDescription:
      "A voice-agent and dispatch workflow for home-service enquiries.",
    summary:
      "An AI dispatcher for home-service businesses that answers inbound calls, qualifies the request and books the job into the schedule.",
    platform: ["Web dashboard", "Voice"],
    techStack: ["Twilio", "Calendly", "Airtable", "Google Sheets", "Zapier"],
    capabilities: [
      "AI Call Handling",
      "Job Qualification",
      "Scheduling",
      "Dispatch Tracking",
      "Live Notifications",
    ],
    overview:
      "An AI dispatcher for home-service businesses, where a missed call is usually a missed job. It answers inbound calls, qualifies the request, books the work into the schedule and keeps the office side in a single dashboard covering calls, leads, jobs, customers, team and analytics. Real-time notifications push new work out as it lands, and the workflow plugs into the tools these businesses already run on, including Twilio, Calendly, Airtable, Google Sheets and Zapier.",
    features: [
      "AI Call Handling",
      "Lead Qualification",
      "Smart Job Scheduling",
      "Dispatch & Job Tracking",
      "Real-Time Notifications",
      "Existing Tool Integrations",
    ],
    thumbnail: {
      src: "/projects/home-services-ai-dispatcher/thumbnail.webp",
      alt: "Home Services AI Dispatcher cover: diagram of the voice dispatch workflow with Twilio, Calendly, Airtable and Zapier.",
      width: 1440,
      height: 810,
    },
    workflow: [
      {
        kind: "trigger",
        title: "A customer calls",
        detail: "Inbound calls reach the AI dispatcher.",
        tools: ["Twilio"],
      },
      {
        kind: "step",
        title: "AI answers and qualifies",
        detail: "Takes the job type, details and contact information.",
      },
      {
        kind: "step",
        title: "Book the job",
        detail: "Puts the work into the schedule.",
        tools: ["Calendly"],
      },
      {
        kind: "step",
        title: "Track the job",
        detail: "Calls, leads, jobs and customers sit in one dashboard.",
        tools: ["Airtable", "Google Sheets"],
      },
      {
        kind: "result",
        title: "Team notified in real time",
        detail: "New work is pushed to the team as it lands.",
        tools: ["Zapier"],
      },
    ],
  },
  {
    slug: "real-estate-speed-to-lead",
    title: "Real Estate Speed-to-Lead / CRM Dashboard",
    category: "automation",
    shortDescription:
      "A CRM dashboard and response workflow for real estate leads.",
    summary:
      "A lead-management dashboard for real-estate teams, built around how fast an enquiry gets answered rather than how many arrive.",
    platform: ["Web dashboard"],
    capabilities: [
      "Multi-Channel Capture",
      "Response-Time Tracking",
      "Lead Pipeline",
      "Automated Follow-Ups",
      "Team Reporting",
    ],
    overview:
      "A lead-management dashboard for real-estate teams built around response time, on the premise that the agent who replies first usually keeps the lead. Enquiries arrive from the website, Facebook, Instagram and Zillow into a single pipeline, each one timestamped so speed-to-lead can be read as a live figure and a trend instead of a guess. From there the workflow runs capture, respond, nurture and convert, with lead assignment, automated follow-ups, tasks and calendar, property and contact records, and reporting on conversion and team performance.",
    features: [
      "Multi-Channel Lead Capture",
      "Speed-to-Lead Tracking",
      "Lead Pipeline & Assignment",
      "Automated Follow-Ups",
      "Property & Contact Records",
      "Conversion & Team Reporting",
    ],
    gallery: [
      {
        device: "desktop",
        src: "/projects/real-estate-speed-to-lead/desktop.webp",
        alt: "Real estate CRM overview showing the lead dashboard, speed-to-lead trend and mobile view.",
        caption:
          "Lead dashboard with the speed-to-lead trend and the mobile view.",
        width: 1440,
        height: 960,
      },
    ],
    thumbnail: {
      src: "/projects/real-estate-speed-to-lead/thumbnail.webp",
      alt: "Real Estate Speed-to-Lead cover: diagram of the lead response workflow.",
      width: 1440,
      height: 810,
    },
    workflow: [
      {
        kind: "trigger",
        title: "A lead comes in",
        detail: "From the website, Facebook, Instagram or Zillow.",
      },
      {
        kind: "step",
        title: "Timestamp and assign",
        detail: "Every enquiry is timed and given an owner.",
      },
      {
        kind: "step",
        title: "Respond",
        detail: "The first reply goes out and the response time is recorded.",
      },
      {
        kind: "step",
        title: "Nurture",
        detail:
          "Automated follow-ups, tasks and calendar keep the lead moving.",
      },
      {
        kind: "result",
        title: "Speed-to-lead reporting",
        detail:
          "Response time, conversion and team performance as live figures.",
      },
    ],
  },
];

type ExternalLink = { label: string; href: string; accessibleName: string };

/** Every verified external destination a project has. Never invented. */
export function getProjectLinks(project: Project): ExternalLink[] {
  const links: ExternalLink[] = [];
  if (project.liveUrl) {
    links.push({
      label: "Visit live project",
      href: project.liveUrl,
      accessibleName: `Open the live ${project.title} site`,
    });
  }
  for (const link of project.links ?? []) {
    links.push({
      label: link.label,
      href: link.href,
      accessibleName: `Open ${project.title} on ${link.label}`,
    });
  }
  if (project.githubUrl) {
    links.push({
      label: "View source",
      href: project.githubUrl,
      accessibleName: `Open the ${project.title} repository on GitHub`,
    });
  }
  return links;
}

export function getProject(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

export function getCategory(id: ProjectCategory) {
  return projectCategories.find((category) => category.id === id);
}

/** Everything except the project being viewed, in the authored order. */
export function getOtherProjects(slug: string): Project[] {
  return projects.filter((project) => project.slug !== slug);
}

/** `category` is the project filter a service row opens in Selected Work. */
type Service = {
  number: string;
  title: string;
  description: string;
  category: ProjectCategory;
};

export const services: Service[] = [
  {
    number: "01",
    title: "Web Design & Development",
    description:
      "Premium responsive websites and high-converting digital experiences.",
    category: "web",
  },
  {
    number: "02",
    title: "Full Stack Development",
    description: "Modern web applications built from frontend through backend.",
    category: "apps",
  },
  {
    number: "03",
    title: "AI & Automation",
    description:
      "AI agents, business workflows and automation systems that reduce manual work.",
    category: "automation",
  },
  {
    number: "04",
    title: "E-commerce",
    description:
      "Modern Shopify and custom e-commerce experiences built around usability and conversion.",
    category: "web",
  },
];

/** Any published screenshot by its src, with its size and device, for reuse on other pages. */
export function findScreen(
  src: string,
): (ProjectImage & { device: "desktop" | "mobile" }) | undefined {
  for (const project of projects) {
    for (const screen of project.gallery ?? []) {
      if (screen.src === src) return screen;
    }
    for (const image of [project.thumbnail, project.desktopImage]) {
      if (image?.src === src) return { ...image, device: "desktop" };
    }
  }
  return undefined;
}
