/**
 * Flat 6px progress bar with an optional plan tick. Turns risk-red when actual
 * trails plan by more than a point. No rounding, no gradient, no animation on load.
 */
export interface ProgressMeterProps {
  /** Actual percent complete. */
  value?: number;
  /** Planned percent at this date; drawn as a 1px tick. */
  plan?: number;
  label?: React.ReactNode;
  tone?: 'default' | 'inverse';
  style?: React.CSSProperties;
}
export function ProgressMeter(props: ProgressMeterProps): JSX.Element;

