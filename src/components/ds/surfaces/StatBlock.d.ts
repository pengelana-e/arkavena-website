/**
 * Mono figure over a mono uppercase caption — the hero proof bar.
 */
export interface StatBlockProps {
  /** e.g. "100%", "Overrun 0%", "Real-time", "Surabaya+". */
  figure: React.ReactNode;
  caption: React.ReactNode;
  tone?: 'inverse' | 'default';
  style?: React.CSSProperties;
}
export function StatBlock(props: StatBlockProps): JSX.Element;

