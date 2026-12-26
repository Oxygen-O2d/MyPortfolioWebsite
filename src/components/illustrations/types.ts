export interface IllustrationStep {
  num: string;
  label: string;
  detail: string;
}

export interface DiagramProps {
  /** Active step index (0..4), or -1 when all steps should show statically (reduced motion) */
  activeStep: number;
  isStatic: boolean;
}

export function stepActive(activeStep: number, index: number, isStatic: boolean) {
  return isStatic || activeStep === index;
}

export function stepDone(activeStep: number, index: number, isStatic: boolean) {
  return isStatic || activeStep > index;
}
