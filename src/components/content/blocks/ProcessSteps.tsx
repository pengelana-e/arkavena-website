import * as React from "react";
import { ProcessStep as DSProcessStep } from "@/components/ds/surfaces/ProcessStep";
import { RuledGrid } from "@/components/ds/surfaces/RuledGrid";

export interface ProcessStepData {
  title: string;
  description: string;
  output?: string;
}

export interface ProcessStepsProps {
  title?: string;
  steps: ProcessStepData[];
}

export function ProcessSteps({ title, steps }: ProcessStepsProps) {
  if (steps.length === 0) return null;

  return (
    <section className="my-12">
      {title && (
        <h3 className="mb-7 max-w-[var(--measure-title)] font-display text-[length:var(--step-h3)] font-semibold leading-snug tracking-snug text-text">
          {title}
        </h3>
      )}
      <RuledGrid columns={2} minCell={260} padding="var(--space-7)">
        {steps.map((step, index) => (
          <DSProcessStep 
            key={step.title}
            index={index + 1}
            icon="arrow-right"
            title={step.title}
            body={
              <>
                {step.description}
                {step.output && (
                  <span className="block mt-2 text-xs font-medium text-text-muted">
                    Keluaran: {step.output}
                  </span>
                )}
              </>
            }
          />
        ))}
      </RuledGrid>
    </section>
  );
}
