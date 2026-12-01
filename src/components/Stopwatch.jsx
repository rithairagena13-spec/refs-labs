
import { useEffect, useRef, useState } from "react";

export default function Stopwatch() {
  const [seconds, setSeconds] = useState(0);
  const intervalRef = useRef(null);

  function startTimer() {
    if (intervalRef.current !== null) return;

    intervalRef.current = setInterval(() => {
      setSeconds((previous) => previous + 1);
    }, 1000);
  }

  function stopTimer() {
    clearInterval(intervalRef.current);
    intervalRef.current = null;
  }

  function resetTimer() {
    stopTimer();
    setSeconds(0);
  }

  useEffect(() => {
    return () => {
      clearInterval(intervalRef.current);
    };
  }, []);

  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = seconds % 60;

  return (
    <div className="space-y-5">
      <div className="rounded-xl bg-slate-100 p-8 text-center">
        <p className="text-5xl font-bold tabular-nums text-slate-900">
          {String(minutes).padStart(2, "0")}:
          {String(remainingSeconds).padStart(2, "0")}
        </p>
        <p className="mt-3 text-sm text-slate-500">Elapsed time</p>
      </div>

      <div className="flex flex-wrap justify-center gap-3">
        <button
          onClick={startTimer}
          className="rounded-lg bg-teal-700 px-5 py-2.5 text-white hover:bg-teal-800"
        >
          Start
        </button>

        <button
          onClick={stopTimer}
          className="rounded-lg bg-amber-600 px-5 py-2.5 text-white hover:bg-amber-700"
        >
          Stop
        </button>

        <button
          onClick={resetTimer}
          className="rounded-lg bg-slate-800 px-5 py-2.5 text-white hover:bg-slate-900"
        >
          Reset
        </button>
      </div>
    </div>
  );
}
