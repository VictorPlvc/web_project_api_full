import { useState } from "react";
import useFormValidation from "../../../../forms/useFormValidation.js";

export default function PopupForm({ name, label, onSave, onClose, children }) {
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState("");
  const { formRef, isValid, validate } = useFormValidation();

  async function handleSubmit(event) {
    event.preventDefault();
    if (isSaving || !validate(event.currentTarget)) return;
    setIsSaving(true);
    setError("");
    try {
      await onSave(event.currentTarget);
      onClose();
    } catch {
      setError("No se pudo completar la solicitud. Inténtalo de nuevo.");
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <form className="popup__form" name={name} ref={formRef} noValidate
      onInput={(event) => validate(event.currentTarget)} onSubmit={handleSubmit}>
      {children}
      {error && <p className="popup__request-error" role="alert">{error}</p>}
      <button className={`popup__button${isValid && !isSaving ? "" : " popup__button_disabled"}`} disabled={isSaving || !isValid} type="submit">
        {isSaving ? "Guardando…" : label}
      </button>
    </form>
  );
}
