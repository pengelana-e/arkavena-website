/**
 * Underlined tab row. Selection is a 2px gold rule, never a filled background.
 */
export interface TabsProps {
  items?: Array<{ id: string; label: string }>;
  value?: string;
  onChange?: (id: string) => void;
  tone?: 'default' | 'inverse';
  style?: React.CSSProperties;
}
export function Tabs(props: TabsProps): JSX.Element;

