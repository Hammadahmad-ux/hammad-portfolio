import type { CSSProperties, ReactNode } from "react";
import type { GuideBlock, GuideIcon } from "@/lib/guides";
import styles from "./guide-visuals.module.css";

type Visual<T extends GuideBlock["type"]> = Extract<GuideBlock, { type: T }>;

/** Line icons drawn on a 24px grid, like tool-icon.tsx. */
const ICONS: Record<GuideIcon, ReactNode> = {
  phone: (
    <path d="M6.5 3.5h3l1.5 4-2 1.5a11 11 0 0 0 6 6l1.5-2 4 1.5v3a2 2 0 0 1-2.2 2A16.5 16.5 0 0 1 4.5 5.7a2 2 0 0 1 2-2.2z" />
  ),
  chat: <path d="M4 5h16v11H10l-4 3.5V16H4zM8 9h8M8 12h5" />,
  question: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M9.6 9.6a2.4 2.4 0 1 1 3.4 2.2c-.7.3-1 .8-1 1.6M12 16.4v.1" />
    </>
  ),
  pin: (
    <>
      <path d="M12 20.5s6.5-5.6 6.5-10.6a6.5 6.5 0 0 0-13 0c0 5 6.5 10.6 6.5 10.6z" />
      <circle cx="12" cy="10" r="2.2" />
    </>
  ),
  calendar: (
    <path d="M4 6h16v14H4zM4 10.5h16M8.5 3.5V8M15.5 3.5V8M9 15l2 2 4-4" />
  ),
  bell: (
    <path d="M6 16.5V11a6 6 0 0 1 12 0v5.5l1.5 1.5h-15zM10 20.5h4M12 5V3.2" />
  ),
  alert: <path d="M12 4 2.8 19.5h18.4zM12 10v4.5M12 17v.1" />,
  person: (
    <>
      <circle cx="12" cy="8" r="3.8" />
      <path d="M4.5 20.5a7.5 7.5 0 0 1 15 0" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 7v5.2l3.4 2" />
    </>
  ),
  list: (
    <path d="M9 6.5h11M9 12h11M9 17.5h11M4.5 6.5h.1M4.5 12h.1M4.5 17.5h.1" />
  ),
  missed: (
    <path d="M4 14a11.5 11.5 0 0 1 16 0l-1.6 3-3.6-1v-2.4a9 9 0 0 0-5.6 0V16l-3.6 1zM8 4l4 4 4.5-4.5" />
  ),
  mail: <path d="M3.5 5.5h17v13h-17zM3.5 7l8.5 6.5L20.5 7" />,
  chart: <path d="M4 4v16h16M8.5 16v-4M12.5 16V8M16.5 16v-6" />,
  server: (
    <path d="M4 4.5h16v6H4zM4 13.5h16v6H4zM7.5 7.5h.1M7.5 16.5h.1M12 7.5h5M12 16.5h5" />
  ),
  cloud: (
    <path d="M7 18.5a4.2 4.2 0 0 1-.4-8.4 5.6 5.6 0 0 1 10.8 1.2A3.7 3.7 0 0 1 17 18.5z" />
  ),
  spark: <path d="M12 3.5 14 10l6.5 2-6.5 2-2 6.5-2-6.5-6.5-2L10 10z" />,
  link: (
    <path d="M10 14a4 4 0 0 0 5.7 0l3-3A4 4 0 0 0 13 5.300l-1.200 1.200M14 10a4 4 0 0 0-5.700 0l-3 3A4 4 0 0 0 11 18.700l1.200-1.200" />
  ),
  branch: (
    <>
      <circle cx="6" cy="5.500" r="2" />
      <circle cx="6" cy="18.500" r="2" />
      <circle cx="18" cy="8.500" r="2" />
      <path d="M6 7.500v9M18 10.500c0 4-12 1.500-12 6" />
    </>
  ),
  shield: (
    <path d="M12 3.500 19 6v5.500c0 4.500-3 7.500-7 9-4-1.500-7-4.500-7-9V6zM9 12l2.200 2.200L15.200 10" />
  ),
  pencil: (
    <path d="M4 20l1-4.500L16 4.500l3.500 3.500L8.500 19zM13.500 7l3.500 3.500" />
  ),
  code: (
    <path d="M9 7.500 4.500 12 9 16.500M15 7.500l4.500 4.500-4.500 4.500" />
  ),
  home: <path d="M4 11.500 12 4.500l8 7M6 10v10h12V10M10 20v-5.500h4V20" />,
  video: <path d="M3.500 6.500h12v11h-12zM15.500 11l5-3v8l-5-3" />,
  trash: (
    <path d="M4.500 7h15M9 7V4.500h6V7M6.500 7l1 13h9l1-13M10.500 11v5.500M13.500 11v5.500" />
  ),
  card: <path d="M3.500 6h17v12.500h-17zM3.500 10h17M7 15h4" />,
  box: <path d="M4 8l8-4 8 4v8.500l-8 4-8-4zM4 8l8 4 8-4M12 12v8.500" />,
  stop: <path d="M8.500 3.500h7l5 5v7l-5 5h-7l-5-5v-7zM8.500 12h7" />,
};

export function Icon({ name }: { name: GuideIcon }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {ICONS[name]}
    </svg>
  );
}

const order = (index: number) => ({ "--i": index }) as CSSProperties;

/** Headline numbers, each with a plain label. */
export function Stats({ block }: { block: Visual<"stats"> }) {
  return (
    <dl className={styles.stats} data-reveal="stagger">
      {block.items.map((item) => (
        <div key={item.label}>
          <dt>{item.label}</dt>
          <dd>{item.value}</dd>
        </div>
      ))}
    </dl>
  );
}

/** Horizontal bars on one zero-based scale; `from` draws a price range. */
export function Bars({ block }: { block: Visual<"bars"> }) {
  const max = Math.max(...block.rows.map((row) => row.to));
  return (
    <figure className={styles.panel} data-reveal>
      <figcaption className={styles.heading}>{block.title}</figcaption>
      <ul className={styles.bars}>
        {block.rows.map((row, index) => {
          const from = row.from ?? 0;
          return (
            <li key={row.label} style={order(index)}>
              <span className={styles.barLabel}>{row.label}</span>
              <strong className={styles.barValue}>{row.display}</strong>
              <span className={styles.track} aria-hidden="true">
                <span
                  className={row.highlight ? styles.fillAccent : styles.fill}
                  style={{
                    left: `${(from / max) * 100}%`,
                    width: `${((row.to - from) / max) * 100}%`,
                  }}
                />
              </span>
            </li>
          );
        })}
      </ul>
      {block.note ? <p className={styles.small}>{block.note}</p> : null}
    </figure>
  );
}

/** Steps joined by a line that draws itself once. */
export function Flow({ block }: { block: Visual<"flow"> }) {
  return (
    <figure className={styles.panel} data-reveal>
      <figcaption className={styles.heading}>{block.title}</figcaption>
      <ol className={styles.flow}>
        {block.steps.map((step, index) => (
          <li key={step.title} style={order(index)}>
            <span className={styles.flowIcon}>
              <Icon name={step.icon} />
            </span>
            <span className={styles.flowText}>
              {step.tag ? <span className={styles.tag}>{step.tag}</span> : null}
              <strong>{step.title}</strong>
              {step.detail ? <span>{step.detail}</span> : null}
            </span>
          </li>
        ))}
      </ol>
    </figure>
  );
}

const channelLabel = {
  call: "Phone call",
  text: "Text message",
  whatsapp: "WhatsApp",
} as const;

/** A made-up conversation, always labelled as an example. */
export function Chat({ block }: { block: Visual<"chat"> }) {
  return (
    <figure className={styles.chat} data-channel={block.channel} data-reveal>
      <div className={styles.chatBar}>
        <span className={styles.chatIcon}>
          <Icon name={block.channel === "call" ? "phone" : "chat"} />
        </span>
        <span>
          <strong>{block.business}</strong>
          <span>{channelLabel[block.channel]}</span>
        </span>
        <span className={styles.example}>Example</span>
      </div>
      <ol className={styles.messages}>
        {block.messages.map((message, index) => (
          <li key={message.text} data-from={message.from} style={order(index)}>
            <span className="sr-only">
              {message.from === "customer" ? "Customer: " : "Assistant: "}
            </span>
            {message.text}
          </li>
        ))}
      </ol>
      {block.result ? (
        <p className={styles.chatResult} style={order(block.messages.length)}>
          <Icon name="calendar" />
          {block.result}
        </p>
      ) : null}
    </figure>
  );
}

/** Short points with an icon, in place of a long bullet list. */
export function Cards({ block }: { block: Visual<"cards"> }) {
  return (
    <ul
      className={styles.cards}
      data-pairs={block.items.length % 3 === 1 || undefined}
      data-reveal
    >
      {block.items.map((item) => (
        <li key={item.title}>
          <Icon name={item.icon} />
          <strong>{item.title}</strong>
          <span>{item.text}</span>
        </li>
      ))}
    </ul>
  );
}

const markLabel = { yes: "Yes", part: "Partly", no: "No" } as const;

/** Tick, half or cross in a comparison table. The words beside it say it too. */
export function Marked({
  mark,
  text,
}: {
  mark: keyof typeof markLabel;
  text: string;
}) {
  return (
    <span className={styles.marked}>
      <span className={styles.mark} data-mark={mark}>
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.600"
          strokeLinecap="round"
          aria-hidden="true"
        >
          {mark === "yes" ? (
            <path d="m6.500 12.500 3.700 3.700 7.300-8" />
          ) : mark === "no" ? (
            <path d="m8 8 8 8M16 8l-8 8" />
          ) : (
            <path d="M7.500 12h9" />
          )}
        </svg>
        <span className="sr-only">{markLabel[mark]}: </span>
      </span>
      <span>{text}</span>
    </span>
  );
}
