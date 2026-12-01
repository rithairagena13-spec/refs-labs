
import { useRef } from "react";

export default function FocusInput() {
  const inputRef = useRef(null);

  function handleFocus() {
    inputRef.current?.focus();
  }

  return (
    <div className="max-w-xl space-y-4">
      <div>
        <label
          htmlFor="search"
          className="mb-2 block text-sm font-medium text-slate-700"
        >
          Search something
        </label>

        <input
          ref={inputRef}
          id="search"
          type="text"
          placeholder="Type here..."
          className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-teal-600 focus:ring-2 focus:ring-teal-100"
        />
      </div>

      <button
        onClick={handleFocus}
        className="rounded-lg bg-teal-700 px-5 py-2.5 font-medium text-white transition hover:bg-teal-800"
      >
        Focus Input
      </button>
    </div>
  );
}
