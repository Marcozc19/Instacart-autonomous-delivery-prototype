import { Fragment } from 'react';

type StepState = 'done' | 'active' | 'pending';

interface StepItem {
  label: string[];
  emoji: string;
  state: StepState;
}

export function StepTracker({ steps }: { steps: StepItem[] }) {
  return (
    <div className="flex items-start px-3 py-5">
      {steps.map((step, i) => (
        <Fragment key={i}>
          <div className="flex flex-col items-center text-center" style={{ minWidth: 60 }}>
            <div
              className={`w-9 h-9 rounded-full flex items-center justify-center text-sm mb-1.5 flex-shrink-0
                ${step.state === 'done'
                  ? 'bg-green-600 text-white'
                  : step.state === 'active'
                  ? 'bg-green-600 text-white ring-4 ring-green-100'
                  : 'bg-gray-100 text-gray-400'
                }`}
            >
              {step.state === 'done' ? '✓' : step.emoji}
            </div>
            <span
              className={`text-xs leading-tight
                ${step.state === 'active' ? 'text-green-700 font-medium' : 'text-gray-400'}`}
            >
              {step.label[0]}
              <br />
              {step.label[1]}
            </span>
          </div>
          {i < steps.length - 1 && (
            <div
              className={`flex-1 h-px mt-[18px] ${step.state === 'done' ? 'bg-green-600' : 'bg-gray-200'}`}
            />
          )}
        </Fragment>
      ))}
    </div>
  );
}
