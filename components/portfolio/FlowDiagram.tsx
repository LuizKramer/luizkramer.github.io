"use client";

import { Fragment, useId, useState } from "react";
import { ArrowDown, ArrowRight } from "lucide-react";
import type { DiagramStep } from "@/data/portfolio";
import { AreaIcon } from "./AreaIcon";

export function FlowDiagram({ steps, label, note }: { steps: DiagramStep[]; label: string; note?: string }) {
  const [selected, setSelected] = useState(0);
  const detailId = useId();
  const step = steps[selected];

  return (
    <div className="flow-diagram">
      <ol className="flow-steps" aria-label={label}>
        {steps.map((item, index) => (
          <Fragment key={item.label}>
            {index > 0 && (
              <li className="flow-connection" aria-hidden="true">
                <ArrowRight className="connection-right" size={23} />
                <ArrowDown className="connection-down" size={19} />
                {item.connection && <span>{item.connection}</span>}
              </li>
            )}
            <li className="flow-node">
              <button type="button" aria-pressed={selected === index} aria-controls={detailId} onClick={() => setSelected(index)}>
                <AreaIcon area={item.area} size={26} />
                <span>{item.label}</span>
              </button>
            </li>
          </Fragment>
        ))}
      </ol>
      <div id={detailId} className="flow-detail" aria-live="polite" aria-atomic="true">
        <span className="flow-detail-icon"><AreaIcon area={step.area} size={23} /></span>
        <div>
          <h3>{step.label}</h3>
          <p>{step.detail}</p>
          <span className="flow-tech">{step.tech}</span>
        </div>
      </div>
      {note && <p className="flow-note">{note}</p>}
    </div>
  );
}
