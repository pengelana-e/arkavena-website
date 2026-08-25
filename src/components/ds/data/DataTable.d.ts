/**
 * Squared record table — mono uppercase headers on a sunken band, hairline row rules.
 * Numeric and identifier columns are set in mono via `mono: true`.
 */
export interface DataTableColumn { key: string; label: string; align?: 'left'|'right'|'center'; mono?: boolean }
export interface DataTableProps {
  columns?: DataTableColumn[];
  rows?: Array<Record<string, React.ReactNode>>;
  tone?: 'default' | 'inverse';
  style?: React.CSSProperties;
}
export function DataTable(props: DataTableProps): JSX.Element;

