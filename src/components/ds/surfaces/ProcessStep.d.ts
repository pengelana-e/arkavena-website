/**
 * One numbered step in the engagement sequence: icon + STEP NN over a rule,
 * then title and one-sentence description.
 */
export interface ProcessStepProps {
  /** 1-based; rendered zero-padded as "STEP 03". */
  index: number;
  icon: string;
  title: React.ReactNode;
  body?: React.ReactNode;
  tone?: 'default' | 'inverse';
  style?: React.CSSProperties;
}
export function ProcessStep(props: ProcessStepProps): JSX.Element;

