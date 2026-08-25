/**
 * A block of cells bounded by one outer border with shared internal rules — the
 * drawing-sheet card grid. Collapses toward one column as its own width shrinks
 * (`minCell`), so it behaves on mobile without breakpoint CSS at the call site.
 */
export interface RuledGridProps {
  /** Maximum columns at full width. */
  columns?: number;
  /** Minimum comfortable cell width in px before dropping a column. Default 280. */
  minCell?: number;
  tone?: 'default' | 'inverse';
  padding?: string;
  children?: React.ReactNode;
  style?: React.CSSProperties;
}
export function RuledGrid(props: RuledGridProps): JSX.Element;

