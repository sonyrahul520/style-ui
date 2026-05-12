import React, { useState } from "react";

type TabOption = {
  id: number;
  label: string;
};

type TabSectionProps = {
  options: TabOption[];
  initialId?: number;
  className?: string;
};

const TabSection: React.FC<TabSectionProps> = ({ options, initialId, className = "" }) => {
  const firstId = initialId ?? (options[0] && options[0].id) ?? "";
  const [activeId, setActiveId] = useState<number>(firstId);

  return (
    <div className={className}>
      <div className="flex space-x-2">
        {options.map((opt) => {
          const selected = opt.id === activeId;
          return (
            <button
              key={opt.id}
              onClick={() => setActiveId(opt.id)}
              className={`px-3 py-1 text-black${selected ? " border-b-2 border-b-black-700" : ""}`}>
              {opt.label}
            </button>
          );
        })}
      </div>

      <div className="mt-4">
        {options.map((opt) => (
          <div key={opt.id} style={{ display: opt.id === activeId ? undefined : "none" }}>
            "Content for {opt.label}"
          </div>
        ))}
      </div>
    </div>
  );
};

export default TabSection;
