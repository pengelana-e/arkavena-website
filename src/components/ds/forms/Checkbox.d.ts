/**
 * Squared 19px checkbox — gold fill with a navy check when on. 2px radius, never a pill.
 */
export interface CheckboxProps {
  checked?: boolean;
  onChange?: (checked: boolean) => void;
  label?: React.ReactNode;
  tone?: 'default' | 'inverse';
  disabled?: boolean;
  style?: React.CSSProperties;
}
export function Checkbox(props: CheckboxProps): JSX.Element;

