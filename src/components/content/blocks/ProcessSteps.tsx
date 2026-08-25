import * as React from "react";
import { ProcessStep as DSProcessStep } from "@/components/ds/surfaces/ProcessStep";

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
    <section className="my-10">
      {title && (
        <h3 className="mb-6 font-display text-2xl font-bold text-text">
          {title}
        </h3>
      )}
      <div className="grid gap-8 sm:grid-cols-2">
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
      </div>
    </section>
  );
}
