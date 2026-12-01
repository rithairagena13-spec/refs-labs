
import SectionCard from "./components/SectionCard";
import RefCounter from "./components/RefCounter";
import FocusInput from "./components/FocusInput";
import ScrollMeasure from "./components/ScrollMeasure";
import DialogDemo from "./components/DialogDemo";
import Stopwatch from "./components/Stopwatch";
import CustomInputDemo from "./components/CustomInputDemo";
import CallbackRefs from "./components/CallbackRefs";
import PreviousValue from "./components/PreviousValue";

export default function App() {
  return (
    <main className="min-h-screen bg-slate-50 px-6 py-10 text-slate-900">
      <div className="mx-auto max-w-6xl">
        <header className="mb-10">
          <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-teal-700">
            Week 8 · Day 4
          </p>

          <h1 className="text-4xl font-bold tracking-tight">
            React useRef Lab
          </h1>

          <p className="mt-3 max-w-2xl text-slate-600">
            Explore references, direct DOM access, and mutable values in React.
          </p>
        </header>

        <div className="space-y-8">
          <SectionCard
            title="Part A: Local Variable vs useState vs useRef"
            description="Compare how each value behaves when a component renders."
          >
            <RefCounter />
          </SectionCard>

          <SectionCard
            title="Part B: Focus an Input"
            description="Use a DOM reference to focus an input programmatically."
          >
            <FocusInput />
          </SectionCard>

          <SectionCard
            title="Part C: Scroll and Measure"
            description="Scroll to a DOM element and inspect its dimensions."
          >
            <ScrollMeasure />
          </SectionCard>

          <SectionCard
            title="Part D: Native Dialog"
            description="Open and close a browser dialog using a ref."
          >
            <DialogDemo />
          </SectionCard>

          <SectionCard
            title="Part E: Stopwatch"
            description="Store and manage a timer ID with useRef."
          >
            <Stopwatch />
          </SectionCard>

          <SectionCard
            title="Part F: React 19 Ref Prop"
            description="Pass a ref directly into a reusable child component."
          >
            <CustomInputDemo />
          </SectionCard>

          <SectionCard
            title="Optional: Callback Refs"
            description="Store multiple DOM elements and navigate between them."
          >
            <CallbackRefs />
          </SectionCard>

          <SectionCard
            title="Optional: Previous Value"
            description="Remember the previous state value using a ref."
          >
            <PreviousValue />
          </SectionCard>
        </div>

        <footer className="mt-12 border-t border-slate-200 pt-6 text-center text-sm text-slate-500">
          React useRef Lab · Week 8, Day 4
        </footer>
      </div>
    </main>
  );
}
