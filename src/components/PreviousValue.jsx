
import { useEffect, useRef, useState } from "react";

export default function PreviousValue() {
  const [count, setCount] = useState(0);
  const [previous, setPrevious] = useState(null);
  const previousCount = useRef(null);

  useEffect(() => {
    previousCount.current = count;
  }, [count]);

  function increaseCount() {
    setPrevious(previousCount.current);
    setCount((value) => value + 1);
  }

  function resetCount() {
    previousCount.current = null;
    setPrevious(null);
    setCount(0);
  }

  return (
    <div className="space-y-5">
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-lg bg-teal-50 p-5">
          <p className="text-sm text-slate-600">Current value</p>
          <p className="mt-2 text-3xl font-bold text-teal-800">{count}</p>
        </div>

        <div className="rounded-lg bg-amber-50 p-5">
          <p className="text-sm text-slate-600">Previous value</p>
          <p className="mt-2 text-3xl font-bold text-amber-700">
            {previous ?? "None"}
          </p>
        </div>
      </div>

      <button
        onClick={increaseCount}
        className="rounded-lg bg-teal-700 px-5 py-2.5 text-white hover:bg-teal-800"
      >
        Increase Count
      </button>

      <button
        onClick={resetCount}
        className="ml-3 rounded-lg bg-slate-800 px-5 py-2.5 text-white hover:bg-slate-900"
      >
        Reset
      </button>
    </div>
  );
}
