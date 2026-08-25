/**
 * Form row wrapper: mono uppercase label above the control, hint or error below.
 */
export interface FieldProps {
  label?: React.ReactNode;
  hint?: React.ReactNode;
  /** When set, replaces the hint and turns it risk-red. */
  error?: React.ReactNode;
  required?: boolean;
  tone?: 'default' | 'inverse';
  children?: React.ReactNode;
  style?: React.CSSProperties;
}
export function Field(props: FieldProps): JSX.Element;

