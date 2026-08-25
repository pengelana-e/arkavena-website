/**
 * Inline notice with a 2px semantic left edge over a soft tint — never a full colored card.
 */
export interface CalloutProps {
  status?: 'ok' | 'hold' | 'risk' | 'info';
  title?: React.ReactNode;
  children?: React.ReactNode;
  style?: React.CSSProperties;
}
export function Callout(props: CalloutProps): JSX.Element;

