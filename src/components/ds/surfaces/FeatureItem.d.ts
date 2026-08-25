/**
 * Icon tile + title + one-sentence mechanism. The atom inside RuledGrid and method lists.
 */
export interface FeatureItemProps {
  /** Lucide glyph name. */
  icon?: string;
  title: React.ReactNode;
  body?: React.ReactNode;
  tone?: 'default' | 'inverse';
  /** "stack" puts the tile above the title; "inline" puts it to the left. */
  layout?: 'stack' | 'inline';
  style?: React.CSSProperties;
}
export function FeatureItem(props: FeatureItemProps): JSX.Element;

