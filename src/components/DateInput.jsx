import { useEffect, useId, useRef, useState } from "react";
import { displayToIso, formatDmyTyping, isoToDisplay } from "./dateFormat";

export default function DateInput({ id, name, value, onChange, required = false, "aria-label": ariaLabel }) {
  const autoId = useId();
  const inputId = id || autoId;
  const errorId = `${inputId}-error`;
  const inputRef = useRef(null);
  const [text, setText] = useState(() => isoToDisplay(value));
  const [touched, setTouched] = useState(false);
  const [prevValue, setPrevValue] = useState(value);

  if (value !== prevValue) {
    setPrevValue(value);
    if (displayToIso(text) !== (value || "")) setText(isoToDisplay(value));
  }

  useEffect(() => {
    const node = inputRef.current;
    if (!node) return;
    node.setCustomValidity(text && !displayToIso(text) ? "Enter a real calendar date as DD/MM/YYYY." : "");
  }, [text]);

  const invalid = Boolean(text) && !displayToIso(text);
  const showError = touched && invalid;

  function update(nextText) {
    setText(nextText);
    const nextIso = displayToIso(nextText);
    if (nextIso !== (value || "")) onChange(nextIso);
  }

  return (
    <span className="dz-date-field">
      <input
        ref={inputRef}
        id={inputId}
        name={name}
        type="text"
        inputMode="numeric"
        autoComplete="off"
        spellCheck={false}
        placeholder="DD/MM/YYYY"
        maxLength={10}
        required={required}
        aria-label={ariaLabel}
        aria-invalid={invalid || undefined}
        aria-describedby={showError ? errorId : undefined}
        title="Enter a valid date as DD/MM/YYYY"
        value={text}
        onChange={(event) => update(formatDmyTyping(event.target.value, text))}
        onBlur={() => setTouched(true)}
      />
      {showError && (
        <small className="dz-date-error" id={errorId} role="alert">
          Enter a real date as DD/MM/YYYY.
        </small>
      )}
    </span>
  );
}
