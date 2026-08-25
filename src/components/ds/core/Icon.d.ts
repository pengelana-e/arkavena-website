/**
 * Lucide glyph wrapper — the official ARKAVENA icon set. 1.5px stroke, currentColor,
 * never filled, never two-tone. Emoji are never used as icons.
 */
export interface IconProps {
  /** Lucide kebab-case name, e.g. "target", "file-pen", "hard-hat". */
  name: string;
  /** 16 inline with body, 20 in tiles and buttons, 24 standalone. */
  size?: number;
  strokeWidth?: number;
  style?: React.CSSProperties;
}
export function Icon(props: IconProps): JSX.Element;

