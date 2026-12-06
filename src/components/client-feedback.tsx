import { contactMethods } from "@/lib/site";
import styles from "./homepage-sections.module.css";

type VideoTestimonial = {
  project: string;
  engagement: string;
  video: string;
  poster?: string;
  // Name and transcript as published on sadaworks.com/testimonials.
  client?: string;
  transcript?: string;
};

const videoTestimonials: VideoTestimonial[] = [
  {
    project: "Alter Academy",
    engagement: "Website Design & Development",
    video: "/testimonials/alter-academy-client-review.mp4",
    poster: "/testimonials/alter-academy-client-review.jpg",
    client: "Tyler Steadman",
    transcript:
      "This is a quick video to let you know if you are looking for a web developer, someone to take on your projects, build an app, website, shop, etc. Look no further, Hammad from SadaWorks is your man. I'm Tyler from Alter Academy and Access Denied. I currently had a full-time web developer that was working for us on this project. The item that we are selling is a high-ticket item and does need to be quite formal. As you'll see that our old website is very informal, information is scattered. I let him go, I actually stumbled across Hammad from SadaWorks and we actually built this new website here. This has lots of information on it, easy to navigate, it has a very very good call to action and it's just easy to digest information from. With this being a high-ticket item, we need it to be formal, we need customers to know exactly what they're purchasing and we can just show them the outcome afterwards. Hammad has done an exceptional job laying out this website, so honestly guys, I've generally worked with a lot of website developers in the past, Hammad is now taking on various projects that we are giving to him and he's doing exceptionally well. So if you're looking for a website developer, look no further, check out our website. Check out our website, this is it. You'll see the work, the response rate and he's real genuine and good at what he does. Peace from Tyler at Access Denied.",
  },
  {
    project: "Fractional Leaders Group",
    engagement: "Homepage Design",
    video: "/testimonials/fractional-leaders-group-client-review.mp4",
    poster: "/testimonials/fractional-leaders-group-client-review.jpg",
    client: "Beth",
    transcript:
      "I just wanted to say a big thank you to Hammad at SadaWorks. You've been really great from start to finish. We were looking for someone who could help explain what our company, Fractional Leaders Group, did to business owners a bit more clearly than what we already had on our homepage. We also really wanted someone with some real technical expertise around animation and just making the page a little bit more dynamic. Hammad has been an absolute joy to work with. From the get-go his whole proposal was brilliant and he has been really patient with us going back and forth, going through various different designs. Our page is now slick, professional looking and really easy to work with. He also has gone above and beyond in terms of showing how the page works, producing a video and also having multiple calls back and forth with myself to ensure everything is going smoothly. He's also helped with some technical elements like some cookie issues that we were having, or added extras, which we're really grateful for. We would love to work with Hammad again for each of our pages on the website, and hopefully this is going to be a lasting relationship that we can continue. Thank you.",
  },
  {
    project: "Everfit",
    engagement: "App Integration",
    video: "/testimonials/everfit-client-review.mp4",
    poster: "/testimonials/everfit-client-review.jpg",
  },
  {
    project: "Transparent Living",
    engagement: "Website Design & Development",
    video: "/testimonials/transparent-living-client-review.mp4",
    poster: "/testimonials/transparent-living-client-review.jpg",
  },
  {
    project: "Instant Auto Shopper",
    engagement: "AI & Automation",
    video: "/testimonials/instant-auto-shopper-client-review.mp4",
    poster: "/testimonials/instant-auto-shopper-client-review.jpg",
  },
  {
    project: "BOVI Access",
    engagement: "Website Redesign",
    video: "/testimonials/bovi-client-review.mp4",
    poster: "/testimonials/bovi-client-review.jpg",
    client: "Renan Borges Vieira",
    transcript:
      "Hi, my name is Renan from BOVI Access. Hammad Ahmed did a great job on my new website. I'm very happy with the result. It was always helpful and easy to work with. I really recommend him. Great job Hammad! Cheers!",
  },
  {
    project: "Oasis House",
    engagement: "Website Design",
    video: "/testimonials/oasis-client-review.mp4",
    poster: "/testimonials/oasis-client-review.jpg",
    client: "Margaret Firth",
    transcript:
      "Hi there. This is Margaret. I'm reaching out to say thank you so, so much to Hammad, who works for SadaWorks, for the website that he's designed for oasishouse.net. You've been amazing. You've been very patient. Your professionalism speaks volumes, and I would not hesitate using your company and services again. Thank you so much. We're so pleased the website reflects our values and ethos. You took the time to listen to what we needed and you've executed it. So thank you. If anyone's looking for website designing, please do not hesitate to reach out to Hammad at SadaWorks. Thank you ever so much. Take care. Bye bye.",
  },
  {
    project: "Wiggles Pizza",
    engagement: "Website Support",
    video: "/testimonials/wiggles-pizza-client-review.mp4",
    poster: "/testimonials/wiggles-pizza-client-review.jpg",
    client: "Stephanie Cameron",
    transcript:
      "Hello, this is just a short video from Wiggles Pizza talking about our experience with SadaWorks. Over the last 24 hours Hammad has helped us with our website. We've had issues loading our website and receiving bookings etc. from our clients. Hammad has been amazing. Nothing has ever been too much trouble, always responsive, and has done a great job and we are very pleased and we look forward to using his services in the future.",
  },
];

// Real written feedback supplied directly by the portfolio owner.
const writtenTestimonials = [
  {
    name: "Renan Borges Vieira",
    service: "Website Development",
    feedback:
      "Hammad did a great job with my website. He was professional, responsive and very patient with all the changes and adjustments I requested. Communication was always easy, and I'm very happy with the final result. I'd definitely recommend him and would be happy to work with him again.",
    sourceUrl: "https://www.trustpilot.com/review/sadaworks.com",
  },
  {
    name: "Wiggles Pizza",
    service: "Website Support",
    feedback:
      "Excellent service from Hammad, easy to contact, very clear with his services, he's very responsive and patient. Our website was completely down, affecting our business — Hammad sorted this in less than 24hrs. Would definitely use again.",
    sourceUrl: "https://www.trustpilot.com/review/sadaworks.com",
  },
];

// Few reviews: repeat them inside each marquee group so the track is always
// wider than the screen and never shows an empty gap. Only the first pass is
// exposed to assistive tech.
const MARQUEE_REPEATS = 4;
const marqueeItems = Array.from(
  { length: MARQUEE_REPEATS * writtenTestimonials.length },
  (_, position) => ({
    testimonial: writtenTestimonials[position % writtenTestimonials.length],
    index: position % writtenTestimonials.length,
    position,
  }),
);

const trustpilotHref = "https://www.trustpilot.com/review/sadaworks.com";

function TrustpilotMark() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 2.5 14.7 10h7.9l-6.4 4.65L18.9 22 12 17.35 5.1 22l2.7-7.35L1.4 10h7.9Z" />
    </svg>
  );
}

function TestimonialItem({
  testimonial,
  index,
  decorative = false,
}: {
  testimonial: (typeof writtenTestimonials)[number];
  index: number;
  decorative?: boolean;
}) {
  return (
    <li
      className={styles.feedbackMarqueeItem}
      {...(decorative ? { "aria-hidden": true } : {})}
    >
      <div className={styles.feedbackMarqueeHeader}>
        <span className={styles.feedbackMarqueeKicker}>
          Client Review / {String(index + 1).padStart(2, "0")}
        </span>
        <span className={styles.feedbackMarqueeService}>
          {testimonial.service}
        </span>
      </div>
      <q className={styles.feedbackMarqueeQuote}>{testimonial.feedback}</q>
      <div className={styles.feedbackMarqueeAuthor}>
        <span className={styles.feedbackMarqueeMonogram} aria-hidden="true">
          {testimonial.name
            .split(" ")
            .map((part) => part[0])
            .join("")}
        </span>
        <span className={styles.feedbackMarqueeAuthorCopy}>
          <strong>{testimonial.name}</strong>
          <span>Client</span>
        </span>
        {testimonial.sourceUrl && (
          <a
            className={styles.feedbackMarqueeSource}
            href={testimonial.sourceUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Read ${testimonial.name}'s review on Trustpilot`}
          >
            <TrustpilotMark />
            Trustpilot
          </a>
        )}
      </div>
    </li>
  );
}

const emailHref =
  contactMethods.find((method) => method.id === "email")?.href ?? "#contact";
const feedbackHref = `${emailHref}?subject=${encodeURIComponent(
  "Client Feedback — Hammad Ahmad",
)}&body=${encodeURIComponent("Name:\nCompany / Project:\nFeedback:\n")}`;

export function ClientFeedback() {
  return (
    <section
      className={styles.clientFeedback}
      id="client-feedback"
      aria-labelledby="client-feedback-title"
    >
      <div
        className={`${styles.shell} ${styles.clientFeedbackGrid}`}
        data-reveal="stagger"
      >
        <div className={styles.clientFeedbackCopy}>
          <p className={styles.eyebrow}>CLIENT</p>
          <h2
            className={styles.clientFeedbackHeading}
            id="client-feedback-title"
          >
            Client <span className={styles.outline}>Feedback</span>
          </h2>
          <p className={styles.clientFeedbackIntro}>
            Real feedback from clients I&apos;ve worked with.
          </p>
          <a
            className={styles.trustpilotBadge}
            href={trustpilotHref}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Read Hammad's reviews on Trustpilot"
          >
            <TrustpilotMark />
            <span>
              Read our <strong>reviews on Trustpilot</strong>
            </span>
          </a>
        </div>

        <div
          className={styles.clientFeedbackTestimonials}
          aria-label="Client video testimonials"
        >
          {videoTestimonials.map((testimonial) => (
            <figure
              className={styles.clientFeedbackCard}
              key={testimonial.video}
            >
              <div className={styles.clientFeedbackFrame}>
                <video
                  className={styles.clientFeedbackVideo}
                  controls
                  playsInline
                  preload="metadata"
                  poster={testimonial.poster}
                  aria-label={`${testimonial.project} client video testimonial`}
                >
                  <source src={testimonial.video} type="video/mp4" />
                  Your browser does not support HTML5 video playback for the
                  {` ${testimonial.project}`} client testimonial.
                </video>
              </div>
              <figcaption>
                <span>{testimonial.project}</span>
                <span>
                  {testimonial.client && `${testimonial.client} · `}
                  {testimonial.engagement}
                </span>
              </figcaption>
              {testimonial.transcript && (
                <details className={styles.clientFeedbackTranscript}>
                  <summary>Read transcript</summary>
                  <p>{testimonial.transcript}</p>
                </details>
              )}
            </figure>
          ))}
        </div>
      </div>

      <div
        className={styles.feedbackMarquee}
        aria-label="Written client feedback"
        data-reveal="scale"
      >
        <div className={styles.feedbackMarqueeTrack}>
          <ul className={styles.feedbackMarqueeGroup}>
            {marqueeItems.map(({ testimonial, index, position }) => (
              <TestimonialItem
                key={position}
                testimonial={testimonial}
                index={index}
                decorative={position >= writtenTestimonials.length}
              />
            ))}
          </ul>
          <ul
            className={`${styles.feedbackMarqueeGroup} ${styles.feedbackMarqueeClone}`}
            aria-hidden="true"
          >
            {marqueeItems.map(({ testimonial, index, position }) => (
              <TestimonialItem
                key={position}
                testimonial={testimonial}
                index={index}
              />
            ))}
          </ul>
        </div>
      </div>

      <div className={styles.shell}>
        <div className={styles.feedbackCta} data-reveal>
          <p>Worked with me before?</p>
          <a
            className={styles.feedbackCtaLink}
            href={feedbackHref}
            aria-label="Email client feedback to Hammad Ahmad"
          >
            Leave Feedback <span aria-hidden="true">→</span>
          </a>
        </div>
      </div>
    </section>
  );
}

/** Filmed client reviews on the homepage, counted where other pages cite the number. */
export const videoReviewCount = videoTestimonials.length;
