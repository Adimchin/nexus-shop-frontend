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

  const focusInput = (index: number) => {
    const target = Math.max(0, Math.min(index, values.length - 1));
    inputRefs.current[target]?.focus();
    inputRefs.current[target]?.select();
  };

  // Put every digit in `text` into consecutive boxes, starting at `startIndex`.
  // Typing sends one digit here; pasting/autofill sends the whole code, so both
  // paths share this one function instead of duplicating the logic.
  const fillFrom = (startIndex: number, text: string) => {
    const digits = text.replace(/\D/g, "").slice(0, values.length - startIndex);
    if (!digits) return;

    const newValues = [...values];
    digits.split("").forEach((digit, offset) => {
      newValues[startIndex + offset] = digit;
    });
    setValues(newValues);

    // Land on the first empty box after what was filled (or the last box).
    focusInput(startIndex + digits.length);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement>,
    index: number,
  ) => {
    const value = e.target.value;

    if (value === "") {
      const newValues = [...values];
      newValues[index] = "";
      setValues(newValues);
      return;
    }

    fillFrom(index, value);
  };

  const handlePaste = (
    e: React.ClipboardEvent<HTMLInputElement>,
    index: number,
  ) => {
    // Stop the browser putting the whole code into this one box (maxLength
    // would truncate it to a single digit); we distribute it ourselves.
    e.preventDefault();
    fillFrom(index, e.clipboardData.getData("text"));
  };

  const onKeyDown = (
    e: React.KeyboardEvent<HTMLInputElement>,
    index: number,
  ) => {
    if (e.key === "Backspace" && !values[index] && index > 0) {
      // Current box already empty: clear and step into the previous one,
      // so holding Backspace walks backwards deleting as it goes.
      e.preventDefault();
      const newValues = [...values];
      newValues[index - 1] = "";
      setValues(newValues);
      focusInput(index - 1);
    }
    if (e.key === "ArrowLeft") focusInput(index - 1);
    if (e.key === "ArrowRight") focusInput(index + 1);
  };

  return (
    <div className="flex items-center justify-between gap-2 sm:gap-3">
      {values.map((value, index) => (
        <input
          key={index}
          ref={(el) => {
            inputRefs.current[index] = el;
          }}
          aria-label={`Digit ${index + 1} of ${values.length}`}
          autoComplete={index === 0 ? "one-time-code" : "off"}
          className="w-12 h-12 text-center text-lg font-semibold text-slate-900 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-600 focus:border-indigo-600 transition duration-150"
          inputMode="numeric"
          maxLength={1}
          name={`otp-${index + 1}`}
          onChange={(e) => handleChange(e, index)}
          onFocus={(e) => e.target.select()}
          onKeyDown={(e) => onKeyDown(e, index)}
          onPaste={(e) => handlePaste(e, index)}
          placeholder="•"
          required
          type="text"
          value={value}
        />
      ))}
    </div>
  );
}
