import { useId, useState, type KeyboardEvent } from 'react';

export interface MethodStep {
  title: string;
  question: string;
  description: string;
  output: string;
}

interface Props {
  steps: MethodStep[];
}

export default function MethodTabs({ steps }: Props) {
  const id = useId();
  const [active, setActive] = useState(0);

  function moveTab(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    let next: number;

    switch (event.key) {
      case 'ArrowRight':
        next = (index + 1) % steps.length;
        break;
      case 'ArrowLeft':
        next = (index - 1 + steps.length) % steps.length;
        break;
      case 'Home':
        next = 0;
        break;
      case 'End':
        next = steps.length - 1;
        break;
      default:
        return;
    }

    event.preventDefault();
    setActive(next);
    document.getElementById(`${id}-tab-${next}`)?.focus();
  }

  return (
    <div className="method-tabs">
      <div className="method-tablist" role="tablist" aria-label="Etapas de trabajo">
        {steps.map((step, index) => (
          <button
            key={step.title}
            type="button"
            role="tab"
            id={`${id}-tab-${index}`}
            aria-controls={`${id}-panel-${index}`}
            aria-selected={active === index}
            tabIndex={active === index ? 0 : -1}
            onClick={() => setActive(index)}
            onKeyDown={(event) => moveTab(event, index)}
          >
            <span className="mono" aria-hidden="true">0{index + 1}</span>
            {step.title}
          </button>
        ))}
      </div>
      {steps.map((step, index) => (
        <div
          className="method-panel"
          key={step.title}
          role="tabpanel"
          id={`${id}-panel-${index}`}
          aria-labelledby={`${id}-tab-${index}`}
          tabIndex={0}
          data-active={active === index}
        >
          <h3>{step.question}</h3>
          <p>{step.description}</p>
          <div className="method-output">
            <span className="mono">Entregable</span>
            <span>{step.output}</span>
          </div>
        </div>
      ))}
    </div>
  );
}
