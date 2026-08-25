/**
 * Action control. Every state reads from --btn-* tokens, so the whole button system
 * is retuned from tokens/semantic.css rather than component code.
 *
 * Ration: at most ONE `primary` per section. Gold is the accent, not the page.
 */
export interface ButtonProps {
  /** primary = gold fill; secondary = outlined on bone; tertiary = text + underline on hover; inverse = outlined on navy. */
  variant?: 'primary' | 'secondary' | 'tertiary' | 'inverse';
  size?: 'sm' | 'md' | 'lg';
  disabled?: boolean;
  /** Always set on mobile — CTAs go full width, never a shrunken desktop button. */
  fullWidth?: boolean;
  iconLeft?: React.ReactNode;
  iconRight?: React.ReactNode;
  href?: string;
  onClick?: (e: React.MouseEvent) => void;
  style?: React.CSSProperties;
  children?: React.ReactNode;
}
export function Button(props: ButtonProps): JSX.Element;

