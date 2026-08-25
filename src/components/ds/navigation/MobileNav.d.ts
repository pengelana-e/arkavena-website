/**
 * Full-screen navy nav drawer for small viewports. 56px minimum row height (real hit
 * targets), gold active edge, one full-width CTA pinned at the bottom. Escape closes.
 */
export interface MobileNavProps {
  open?: boolean;
  items?: Array<{ id: string; label: string }>;
  active?: string;
  onNavigate?: (id: string) => void;
  onClose?: () => void;
  cta?: string;
  onCta?: () => void;
  logoSrc?: string;
}
export function MobileNav(props: MobileNavProps): JSX.Element | null;

