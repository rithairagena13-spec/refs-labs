
import { useRef } from "react";

export default function DialogDemo() {
  const dialogRef = useRef(null);

  function openDialog() {
    dialogRef.current?.showModal();
  }

  function closeDialog() {
    dialogRef.current?.close();
  }

  return (
    <div>
      <button
        onClick={openDialog}
        className="rounded-lg bg-teal-700 px-5 py-2.5 font-medium text-white hover:bg-teal-800"
      >
        Open Dialog
      </button>

      <dialog
        ref={dialogRef}
        className="m-auto w-[90%] max-w-md rounded-xl p-6 shadow-xl backdrop:bg-black/50"
      >
        <h3 className="text-xl font-bold text-slate-900">
          Native Dialog
        </h3>

        <p className="my-4 text-slate-600">
          This dialog is opened and closed through a DOM reference.
        </p>

        <button
          onClick={closeDialog}
          className="rounded-lg bg-slate-800 px-5 py-2.5 text-white hover:bg-slate-900"
        >
          Close Dialog
        </button>
      </dialog>
    </div>
  );
}
