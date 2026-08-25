/**
 * A glyph in a squared 38px tile. `quiet` is the default — a bare hairline square.
 * The gold-filled `accent` tone is opt-in and rare: repeating it across every feature
 * cell spends the gold ration on decoration and reads as a SaaS feature card.
 */
export interface IconTileProps {
  name: string;
  size?: number;
  tone?: 'quiet' | 'accent' | 'solid' | 'inverse';
  style?: React.CSSProperties;
}
export function IconTile(props: IconTileProps): JSX.Element;

