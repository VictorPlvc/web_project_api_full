import { useState } from "react";
import { getFieldError } from "./useFormValidation.js";

export default function ValidatedInput({ id, className, onChange, theme = "popup", ...props }) {
  const [error, setError] = useState("");

  function handleChange(event) {
    setError(getFieldError(event.currentTarget));
    onChange?.(event);
  }

  return (
    <>
      <input
        {...props}
        id={id}
        className={`${className}${error ? ` ${theme}__input_type_error` : ""}`}
        aria-invalid={Boolean(error)}
        aria-describedby={`${id}-error`}
        onChange={handleChange}
        onBlur={(event) => setError(getFieldError(event.currentTarget))}
      />
      <span id={`${id}-error`}
        className={`${theme}__error${error ? ` ${theme}__error_visible` : ""}`}
        aria-live="polite">
        {error}
      </span>
    </>
  );
}
