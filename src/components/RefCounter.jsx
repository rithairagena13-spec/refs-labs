
import { useRef, useState } from "react";

export default function RefCounter() {
  let localCount = 0;

  const [stateCount, setStateCount] = useState(0);
  const refCount = useRef(0);

  return (
    <div className="space-y-5">
      <div className="grid gap-4 md:grid-cols-3">
        <div className="rounded-lg bg-slate-100 p-4">
          <h3 className="font-semibold">Local Variable</h3>
          <p className="my-3 text-3xl font-bold">{localCount}</p>
          <button
            onClick={() => localCount++}
            className="rounded-lg bg-slate-800 px-4 py-2 text-white"
          >
            Increment
          </button>
          <p className="mt-3 text-sm text-slate-600">
            Resets whenever the component renders.
          </p>
        </div>

        <div className="rounded-lg bg-teal-50 p-4">
          <h3 className="font-semibold">useState</h3>
          <p className="my-3 text-3xl font-bold">{stateCount}</p>
          <button
            onClick={() => setStateCount((count) => count + 1)}
            className="rounded-lg bg-teal-700 px-4 py-2 text-white"
          >
            Increment
          </button>
          <p className="mt-3 text-sm text-slate-600">
            Updates the value and triggers a re-render.
          </p>
        </div>

        <div className="rounded-lg bg-amber-50 p-4">
          <h3 className="font-semibold">useRef</h3>
          <p className="my-3 text-3xl font-bold">{refCount.current}</p>
          <button
            onClick={() => {
              refCount.current++;
              console.log("Ref count:", refCount.current);
            }}
            className="rounded-lg bg-amber-600 px-4 py-2 text-white"
          >
            Increment
          </button>
          <p className="mt-3 text-sm text-slate-600">
            Persists between renders but does not trigger one.
          </p>
        </div>
      </div>

      <p className="rounded-lg border border-slate-200 p-4 text-sm text-slate-600">
        Try incrementing each value. The ref value changes internally, but
        its displayed value will not update until another render happens.
        The local variable resets on every render.
      </p>
    </div>
  );
}
