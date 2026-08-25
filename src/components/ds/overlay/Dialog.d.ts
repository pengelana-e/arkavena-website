/**
 * Modal for approvals and forms. 6px radius, hairline border, the one place
 * `--shadow-overlay` is allowed.
 */
export interface DialogProps {
  open?: boolean;
  title?: React.ReactNode;
  /** Mono uppercase eyebrow above the title, e.g. "PERSETUJUAN PERUBAHAN". */
  label?: string;
  onClose?: () => void;
  /** Action row; right-aligned on a sunken band. */
  footer?: React.ReactNode;
  width?: number;
  children?: React.ReactNode;
  style?: React.CSSProperties;
}
export function Dialog(props: DialogProps): JSX.Element;

