"use client";

import { useRef } from "react";

export function VerifyInputs({
  values,
  setValues,
}: {
  values: string[];
  setValues: (values: string[]) => void;
}) {
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement>,
    index: number,
  ) => {
    const value = e.target.value;

    // Only allow digits
    if (!/^\d*$/.test(value)) return;

    const newValues = [...values];
    newValues[index] = value;
    setValues(newValues);

    // Move to next input if a digit was entered
    if (value && index < values.length - 1) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const onKeyDown = (
    e: React.KeyboardEvent<HTMLInputElement>,
    index: number,
  ) => {
    if (e.key === "Backspace" && !values[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  return (
    <div className="flex items-center justify-between gap-2 sm:gap-3">
      {Array.from({ length: 7 }, (_, index) => (
        <input
          key={index}
          ref={(el) => {
            inputRefs.current[index] = el;
          }}
          value={values[index]}
          autoComplete={index === 0 ? "one-time-code" : "off"}
          className="w-12 h-12 text-center text-lg font-semibold text-slate-900 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-600 focus:border-indigo-600 transition duration-150"
          inputMode="numeric"
          maxLength={1}
          name={`otp-${index + 1}`}
          onChange={(e) => {
            handleChange(e, index);
          }}
          onKeyDown={(e) => onKeyDown(e, index)}
          placeholder="•"
          required
          type="text"
        />
      ))}
    </div>
  );
}
