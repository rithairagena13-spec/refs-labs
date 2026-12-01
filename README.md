# ⚛️ React useRef Lab

A hands-on React learning project focused on understanding **`useRef`**, accessing DOM elements, and managing mutable values without triggering unnecessary re-renders.

## 📌 About the Project

React useRef Lab is a practical exercise project developed as part of **Week 8 – Day 4: useRef & Direct DOM Access**.

The project demonstrates how React refs work, when to use them, and how they differ from ordinary JavaScript variables and React state.

It provides interactive examples that help learners understand how to reference DOM elements, control browser features, and manage values that persist between renders.

## 🎯 Learning Objectives

- Understand how `useRef` works.
- Compare local variables, `useState`, and `useRef`.
- Access and interact with DOM elements directly.
- Programmatically focus input fields.
- Scroll to and measure DOM elements.
- Control native HTML dialogs.
- Manage timers using refs.
- Pass refs to reusable components using the React 19 `ref` prop.
- Understand callback refs and previous-value tracking.
- Recognize when to use refs instead of state.

## ✨ Features

### 1. Local Variable vs useState vs useRef
Compare how local variables, state, and refs behave when a component re-renders.

### 2. Input Focus
Use `useRef` to focus an input field programmatically.

### 3. DOM Scrolling and Measurement
Scroll to a particular section and measure its dimensions using `getBoundingClientRect()`.

### 4. Native Dialog
Open and close a native HTML dialog using `showModal()` and `close()`.

### 5. Stopwatch
Build an interactive stopwatch using `useRef` to store the interval ID, prevent duplicate timers, and clean up the interval.

### 6. React 19 Ref Prop
Create a reusable input component that receives a ref directly through props.

### 7. Callback Refs
Store references to multiple DOM elements and navigate to them.

### 8. Previous Value Tracking
Use a ref and an effect to remember the previous state value.

## 🛠️ Technologies Used

- **React** – Building interactive user interfaces.
- **JavaScript (ES6+)** – Application logic.
- **Vite** – Development server and build tool.
- **Tailwind CSS** – Styling and responsive layouts.
- **Git & GitHub** – Version control and project hosting.

## 📁 Project Structure

```text
refs-lab/
│
├── public/
│
├── src/
│   ├── assets/
│   │
│   ├── components/
│   │   ├── SectionCard.jsx
│   │   ├── RefCounter.jsx
│   │   ├── FocusInput.jsx
│   │   ├── ScrollMeasure.jsx
│   │   ├── DialogDemo.jsx
│   │   ├── Stopwatch.jsx
│   │   ├── MyInput.jsx
│   │   ├── CustomInputDemo.jsx
│   │   ├── CallbackRefs.jsx
│   │   └── PreviousValue.jsx
│   │
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
│
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## 🚀 Getting Started

Follow these steps to run the project locally.

### Prerequisites

- Node.js
- npm
- A code editor such as Visual Studio Code

### 1. Clone the Repository

```bash
git clone https://github.com/rithairagena13-spec/refs-labs.git
```

### 2. Navigate to the Project

```bash
cd refs-lab
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Start the Development Server

```bash
npm run dev
```

### 5. Open in Your Browser

Visit:

```text
http://localhost:5173/
```

## 📚 Key React Concepts Demonstrated

| Concept | Purpose |
|---|---|
| `useRef()` | Stores mutable values between renders |
| `ref.current` | Accesses or updates the stored value |
| `useState()` | Manages values that affect the UI |
| `useEffect()` | Handles effects and cleanup |
| DOM References | Accesses DOM elements |
| `setInterval()` | Creates a repeating timer |
| Callback Refs | Assigns references dynamically |

## 💡 Important Lessons

- Updating `ref.current` does not trigger a re-render.
- State should be used when a value needs to update the rendered UI.
- Refs are useful for accessing DOM elements and storing values such as timer IDs.
- DOM references are normally available after React commits the element to the DOM.
- DOM operations such as `focus()` should happen in event handlers or effects, not during rendering.
- Effects should clean up timers when necessary.

## 🎓 Project Information

**Course:** SheCanCODE  
**Topic:** React – useRef & Direct DOM Access  
**Week:** 8  
**Day:** 4  
**Project Type:** Practical React Learning Lab

---

**Built with React, curiosity, and hands-on learning.** 💚