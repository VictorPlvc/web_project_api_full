import { useState } from "react";
import ValidatedInput from "../forms/ValidatedInput.jsx";
import useFormValidation from "../forms/useFormValidation.js";

export default function AuthForm({ title, action, submitting, onSubmit, registration, children }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { formRef, isValid, validate } = useFormValidation();

  function handleSubmit(event) {
    event.preventDefault();
    if (submitting || !validate(event.currentTarget)) return;
    onSubmit({ email: email.trim(), password });
  }

  return (
    <main className="auth">
      <h1 className="auth__title">{title}</h1>
      <form className="auth__form" ref={formRef} noValidate
        onInput={(event) => validate(event.currentTarget)} onSubmit={handleSubmit}>
        <ValidatedInput id="auth-email" theme="auth" className="auth__input" type="email" name="email" placeholder="Correo electrónico"
          aria-label="Correo electrónico" autoComplete="email" required
          value={email} onChange={(event) => setEmail(event.target.value)} />
        <ValidatedInput id="auth-password" theme="auth" className="auth__input" type="password" name="password" placeholder="Contraseña"
          aria-label="Contraseña" autoComplete={registration ? "new-password" : "current-password"}
          required value={password} onChange={(event) => setPassword(event.target.value)} />
        <button className="auth__submit" disabled={submitting || !isValid} type="submit">
          {submitting ? "Enviando…" : action}
        </button>
      </form>
      {children}
    </main>
  );
}
