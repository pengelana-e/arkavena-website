/**
 * Text input or textarea. Squared to 4px, hairline border, border darkens on focus —
 * no glow, no shadow.
 */
export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  tone?: 'default' | 'inverse';
  error?: boolean;
  /** Renders a <textarea>. */
  multiline?: boolean;
  rows?: number;
}
export function Input(props: InputProps): JSX.Element;

