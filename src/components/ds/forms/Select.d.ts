/**
 * Native select with the brand shell and a Lucide chevron.
 */
export interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  /** Strings, or {value,label} pairs. */
  options?: Array<string | { value: string; label: string }>;
  tone?: 'default' | 'inverse';
  placeholder?: string;
}
export function Select(props: SelectProps): JSX.Element;

