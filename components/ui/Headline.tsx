import type { ElementType } from "react";

type Props = {
  lines: string[];
  as?: ElementType;
  className?: string;
  /** Index of the line whose text uses the italic serif accent. */
  accentLine?: number;
};

/** Multi-line heading; one line can take the italic serif accent. */
export default function Headline({ lines, as: Tag = "h2", className = "", accentLine }: Props) {
  return (
    <Tag className={className}>
      {lines.map((line, i) => (
        <span key={i} className={`block ${accentLine === i ? "t-serif" : ""}`}>
          {line}
          {i < lines.length - 1 ? " " : ""}
        </span>
      ))}
    </Tag>
  );
}
