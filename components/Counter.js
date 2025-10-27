"use client";

import { useState } from "react";

export default function Counter({ initialCount = 0, initialStep = 1 }) {
  const [count, setCount] = useState(initialCount);
  const [step, setStep] = useState(initialStep);

  const increment = () => setCount((c) => c + step);
  const decrement = () => setCount((c) => Math.max(0, c - step));
  const reset = () => setCount(initialCount);

  const handleStepChange = (e) => {
    const value = Number(e.target.value);
    setStep(value >= 1 ? value : 1);
  };

  return (
    <div className="border rounded-2xl p-6 max-w-xs mx-auto text-center bg-white shadow-md">
      <h2 className="text-xl font-semibold mb-3">Counter</h2>

      <div className="text-lg mb-3" aria-live="polite">
        Count: <span className="font-bold">{count}</span>
      </div>

      <div className="flex justify-center gap-2 mb-3">
        <button
          onClick={increment}
          className="bg-blue-600 text-white px-3 py-1 rounded hover:bg-blue-700"
        >
          +{step}
        </button>
        <button
          onClick={decrement}
          disabled={count - step < 0}
          className={`px-3 py-1 rounded ${
            count - step < 0
              ? "bg-gray-300 text-gray-600 cursor-not-allowed"
              : "bg-red-500 text-white hover:bg-red-600"
          }`}
        >
          -{step}
        </button>
        <button
          onClick={reset}
          className="bg-gray-500 text-white px-3 py-1 rounded hover:bg-gray-600"
        >
          Reset
        </button>
      </div>

      <div>
        <label htmlFor="step" className="mr-2 font-medium">
          Step:
        </label>
        <input
          id="step"
          type="number"
          min="1"
          value={step}
          onChange={handleStepChange}
          className="border rounded px-2 w-20 text-center"
        />
      </div>
    </div>
  );
}

