/**
 * Every page section goes through this. It owns the ground (bone / alt bone / navy /
 * deep navy), the rhythm tier, the single canonical container width, responsive page
 * gutters, the optional drafting overlay, and the hairline gold seam used at a
 * dark-to-light boundary. Routing all sections through one shell is what makes the
 * underlying grid felt without being seen.
 */
export interface SectionShellProps {
  ground?: 'light' | 'alt' | 'dark' | 'deep';
  /** open = the page's leading beat; standard = default; tight = this section belongs to the one above it. */
  rhythm?: 'open' | 'standard' | 'tight';
  /** Drafting overlay. Two sections per page maximum — it must be felt, not seen. */
  grid?: boolean;
  /** 1px gold rule at the top edge, for an intentional dark/light transition. */
  seam?: boolean;
  /** "text" narrows to --container-text for prose-led sections. */
  width?: 'full' | 'text';
  id?: string;
  children?: React.ReactNode;
  style?: React.CSSProperties;
  innerStyle?: React.CSSProperties;
}
export function SectionShell(props: SectionShellProps): JSX.Element;

