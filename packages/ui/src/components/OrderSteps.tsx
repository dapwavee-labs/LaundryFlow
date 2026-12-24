import React from 'react';
import type { OrderStepItem } from '@laundryflow/shared-types';

export interface OrderStepsProps {
  steps: OrderStepItem[];
}

export const OrderSteps: React.FC<OrderStepsProps> = ({ steps }) => {
  return (
    <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
      {steps.map((step, idx) => (
        <li
          key={step.number}
          className="relative flex flex-col rounded-[var(--lf-radius-md)] border border-[var(--lf-line)] bg-white p-6 shadow-[var(--lf-shadow-card)] transition-transform duration-300 hover:-translate-y-0.5"
        >
          <div className="mb-5 flex items-center justify-between">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[var(--lf-soft-blue)] text-sm font-bold text-[var(--lf-ink)]">
              {step.number}
            </span>
            {idx < steps.length - 1 && (
              <span
                aria-hidden="true"
                className="hidden h-px flex-1 ml-3 bg-[var(--lf-line-strong)] lg:block"
              />
            )}
          </div>
          <h3 className="text-[17px] font-bold tracking-[-0.015em] text-[var(--lf-ink)]">
            {step.title}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-[var(--lf-muted)]">
            {step.description}
          </p>
        </li>
      ))}
    </ol>
  );
};
