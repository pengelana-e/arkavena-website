/**
 * Small pill carrying project state. The only component allowed a full pill radius.
 */
export interface StatusTagProps {
  status?: 'ok' | 'hold' | 'risk' | 'info' | 'neutral';
  children?: React.ReactNode;
  style?: React.CSSProperties;
}
export function StatusTag(props: StatusTagProps): JSX.Element;

