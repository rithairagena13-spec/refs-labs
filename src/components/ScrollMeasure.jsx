
import { useRef, useState } from "react";

export default function ScrollMeasure() {
  const sectionRef = useRef(null);
  const [dimensions, setDimensions] = useState(null);

  function handleScroll() {
    sectionRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "center",
    });
  }

  function handleMeasure() {
    if (!sectionRef.current) return;

    const rect = sectionRef.current.getBoundingClientRect();

    setDimensions({
      width: rect.width,
      height: rect.height,
      top: rect.top,
      left: rect.left,
    });
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap gap-3">
        <button
          onClick={handleScroll}
          className="rounded-lg bg-teal-700 px-5 py-2.5 text-white hover:bg-teal-800"
        >
          Scroll to Section
        </button>

        <button
          onClick={handleMeasure}
          className="rounded-lg bg-slate-800 px-5 py-2.5 text-white hover:bg-slate-900"
        >
          Measure Section
        </button>
      </div>

      <div className="h-40 rounded-lg bg-slate-100 p-5 text-slate-500">
        Scroll demonstration area
      </div>

      <div
        ref={sectionRef}
        className="min-h-48 rounded-xl border-2 border-teal-600 bg-teal-50 p-6"
      >
        <h3 className="text-lg font-semibold text-teal-900">
          Target Section
        </h3>
        <p className="mt-2 text-slate-700">
          This section is accessed and measured using a DOM reference.
        </p>
      </div>

      {dimensions && (
        <div className="rounded-lg bg-slate-100 p-4">
          <h3 className="mb-3 font-semibold">Section Measurements</h3>
          <p>Width: {dimensions.width.toFixed(2)}px</p>
          <p>Height: {dimensions.height.toFixed(2)}px</p>
          <p>Top: {dimensions.top.toFixed(2)}px</p>
          <p>Left: {dimensions.left.toFixed(2)}px</p>
        </div>
      )}
    </div>
  );
}
