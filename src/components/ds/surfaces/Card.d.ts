/**
 * Squared document surface — white on bone, hairline border, no shadow at rest.
 * Radius defaults to 0; use `--radius-sm` only for small standalone cards.
 */
export interface CardProps {
  tone?: 'default' | 'sunken' | 'inverse' | 'accent';
  /** Darkens the border on hover. The card never moves or gains a shadow. */
  interactive?: boolean;
  padding?: string;
  radius?: string;
  children?: React.ReactNode;
  style?: React.CSSProperties;
}
export function Card(props: CardProps): JSX.Element;

