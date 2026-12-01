
import { useRef } from "react";

const items = ["React", "JavaScript", "Tailwind CSS"];

export default function CallbackRefs() {
  const itemRefs = useRef([]);

  function jumpToItem(index) {
    itemRefs.current[index]?.scrollIntoView({
      behavior: "smooth",
      block: "center",
    });
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-3">
        {items.map((item, index) => (
          <button
            key={item}
            onClick={() => jumpToItem(index)}
            className="rounded-lg bg-teal-700 px-4 py-2 text-white hover:bg-teal-800"
          >
            Go to {item}
          </button>
        ))}
      </div>

      <div className="space-y-3">
        {items.map((item, index) => (
          <div
            key={item}
            ref={(node) => {
              itemRefs.current[index] = node;
            }}
            className="flex min-h-32 items-center rounded-xl border border-slate-200 bg-slate-100 p-6"
          >
            <h3 className="text-xl font-semibold">{item}</h3>
          </div>
        ))}
      </div>
    </div>
  );
}
