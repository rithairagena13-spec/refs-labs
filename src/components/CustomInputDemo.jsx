
import { useRef } from "react";
import MyInput from "./MyInput";

export default function CustomInputDemo() {
  const customInputRef = useRef(null);

  function handleFocus() {
    customInputRef.current?.focus();
  }

  return (
    <div className="max-w-xl space-y-4">
      <MyInput
        label="Your name"
        placeholder="Enter your name..."
        ref={customInputRef}
      />

      <button
        onClick={handleFocus}
        className="rounded-lg bg-teal-700 px-5 py-2.5 font-medium text-white hover:bg-teal-800"
      >
        Focus Custom Input
      </button>
    </div>
  );
}
