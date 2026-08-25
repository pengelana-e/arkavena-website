/**
 * Uppercase monospace micro-label — eyebrows, step counters, field captions.
 * This is the system's strongest non-logo brand signal; use it liberally.
 */
export interface LabelProps {
  tone?: 'accent' | 'muted' | 'inverse' | 'primary';
  as?: keyof JSX.IntrinsicElements;
  children?: React.ReactNode;
  style?: React.CSSProperties;
}
export function Label(props: LabelProps): JSX.Element;

