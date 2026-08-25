/**
 * A documented hole for a real ARKAVENA photograph. Until `src` is supplied it renders
 * a labelled architectural placeholder showing the slot name, aspect ratio, focal point
 * and intent — so the composition can be judged now and filled later without redesign.
 * Never put a fabricated photograph in a slot.
 *
 * Every slot in the homepage is registered in `imagery.md` with its intent and crop rules.
 */
export interface ImageSlotProps {
  /** Semantic slot name in SCREAMING_SNAKE, e.g. "HERO_PROJECT_IMAGE". Shown on the placeholder. */
  name: string;
  /** Real photograph. Supplying it hides all placeholder chrome. */
  src?: string;
  alt?: string;
  ratio?: '21:9' | '16:9' | '3:2' | '4:3' | '1:1' | '4:5' | '3:4' | '2:3';
  /** Ratio below 600px — portrait crops usually read better on mobile. */
  ratioMobile?: ImageSlotProps['ratio'];
  /** CSS object-position; the part of the frame that must survive any crop. */
  focal?: string;
  /** strong = navy left-to-right for headline type; soft = bottom-up for captions; flat = even 52% wash. */
  overlay?: 'none' | 'strong' | 'soft' | 'flat';
  /** Placeholder value — dark for navy grounds, light for bone. */
  tone?: 'dark' | 'light';
  /** One short phrase on what the photograph must show. */
  intent?: string;
  /** Placeholder chrome. "full" = name + ratio/focal/intent caption (default);
   * "name" = name only, for a stretched full-bleed slot whose bottom edge is not
   * the image's own bottom edge; "none" = bare placeholder. */
  chrome?: 'full' | 'name' | 'none';
  /** Content composited over the image (headline, caption, metadata). */
  children?: React.ReactNode;
  style?: React.CSSProperties;
}
export function ImageSlot(props: ImageSlotProps): JSX.Element;

