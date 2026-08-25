/**
 * Site footer on navy-950 with the grid overlay, link columns, and the newsletter block.
 */
export interface FooterProps {
  logoSrc?: string;
  blurb?: string;
  columns?: Array<{ title: string; links: string[] }>;
  newsletter?: boolean;
  style?: React.CSSProperties;
}
export function Footer(props: FooterProps): JSX.Element;

