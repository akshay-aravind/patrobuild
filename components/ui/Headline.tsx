import type { CSSProperties, ElementType } from "react";

type Props = {
  lines: string[];
  as?: ElementType;
  className?: string;
  /** Index of the line whose text uses the italic serif accent. */
  accentLine?: number;
  /** Play on page load (above the fold) instead of when scrolled into view. */
  intro?: boolean;
  /** Extra delay before the first line, in ms. */
  delay?: number;
};

/** Multi-line heading. Each line rises out of its own mask, one after another. */
export default function Headline({ lines, as: Tag = "h2", className = "", accentLine, intro, delay = 0 }: Props) {
  return (
    <Tag
      className={className}
      {...(intro ? { "data-intro": "lines" } : { "data-reveal": "lines" })}
      style={delay ? ({ "--d": `${delay}ms` } as CSSProperties) : undefined}
    >
      {lines.map((line, i) => (
        <span key={i} className="ln" style={{ "--i": i } as CSSProperties}>
          <span className={accentLine === i ? "t-serif" : undefined}>
            {line}
            {i < lines.length - 1 ? " " : ""}
          </span>
        </span>
      ))}
    </Tag>
  );
}
