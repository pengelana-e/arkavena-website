/**
 * The standard section opener: mono label, 40px gold rule, display title, body copy.
 * Sits in the left 5/12 of an asymmetric section; `align="center"` only for the closing CTA band.
 */
export interface SectionHeadingProps {
  /** Uppercase eyebrow, e.g. "METODE 04". */
  label?: string;
  title: React.ReactNode;
  /** Body paragraphs — pass <p> elements; they are gapped automatically. */
  children?: React.ReactNode;
  align?: 'left' | 'center';
  /** Show the 40px gold rule under the label. */
  rule?: boolean;
  level?: 1 | 2 | 3;
  style?: React.CSSProperties;
}
export function SectionHeading(props: SectionHeadingProps): JSX.Element;

