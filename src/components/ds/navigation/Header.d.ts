/**
 * Sticky navy site header: logo left, nav right, one gold CTA. Active item carries a
 * 2px gold underline. Use `transparent` when it sits over a hero photograph.
 * @startingPoint section="Layout" subtitle="Sticky navy header with gold CTA" viewport="1280x120"
 */
export interface HeaderProps {
  items?: Array<{ id: string; label: string }>;
  active?: string;
  onNavigate?: (id: string) => void;
  /** CTA label — always a conversation, e.g. "Konsultasikan proyek". */
  cta?: string;
  onCta?: () => void;
  logoSrc?: string;
  /** 92% navy + 12px blur, for use over hero imagery. */
  transparent?: boolean;
  style?: React.CSSProperties;
}
export function Header(props: HeaderProps): JSX.Element;

