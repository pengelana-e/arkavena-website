/**
 * Section opener with an editorial hierarchy: mono eyebrow, optional short gold rule,
 * semibold (not bold) title capped at --measure-title, a lede at --step-lede, then
 * optional supporting paragraphs. Replaces SectionHeading, which hardcoded 700 weight
 * and a mandatory gold rule on every heading.
 */
export interface SectionIntroProps {
  eyebrow?: string;
  title: React.ReactNode;
  /** One sentence at --step-lede. This is the hierarchy step most pages are missing. */
  lede?: React.ReactNode;
  /** Further paragraphs, gapped automatically. */
  meta?: React.ReactNode;
  align?: 'left' | 'center';
  /** Off by default — gold is rationed; do not spend it on every heading. */
  rule?: boolean;
  level?: 1 | 2 | 3;
  size?: 'h1' | 'h2' | 'h3';
  style?: React.CSSProperties;
}
export function SectionIntro(props: SectionIntroProps): JSX.Element;

