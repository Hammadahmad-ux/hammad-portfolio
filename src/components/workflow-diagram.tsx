import type { WorkflowStep } from "@/lib/portfolio";
import styles from "./workflow-diagram.module.css";

const kindLabel: Record<WorkflowStep["kind"], string> = {
  trigger: "Starts when",
  step: "Then",
  branch: "If needed",
  result: "Result",
};

/**
 * An automation drawn as its steps, from the case study's own description.
 * It is a diagram, labelled as one, never presented as a screenshot.
 */
export function WorkflowDiagram({
  steps,
  title,
}: {
  steps: WorkflowStep[];
  title: string;
}) {
  const main = steps.filter((step) => step.kind !== "branch");
  const branches = steps.filter((step) => step.kind === "branch");

  return (
    <figure className={styles.diagram}>
      <ol className={styles.flow} aria-label={`${title} workflow`}>
        {main.map((step) => (
          <li
            className={`${styles.node} ${styles[step.kind]}`}
            key={step.title}
          >
            <span className={styles.kind}>{kindLabel[step.kind]}</span>
            <strong className={styles.title}>{step.title}</strong>
            <span className={styles.detail}>{step.detail}</span>
            {step.tools?.length ? (
              <span className={styles.tools}>
                {step.tools.map((tool) => (
                  <span key={tool}>{tool}</span>
                ))}
              </span>
            ) : null}
          </li>
        ))}
      </ol>
      {branches.map((step) => (
        <p className={styles.branch} key={step.title}>
          <span className={styles.kind}>{kindLabel.branch}</span>
          <strong>{step.title}:</strong> {step.detail}
        </p>
      ))}
      <figcaption className={styles.caption}>
        Diagram of how the {title} automation works.
      </figcaption>
    </figure>
  );
}
