import { Link } from "react-router-dom";
import AuthForm from "./AuthForm.jsx";

export default function Register({ onSubmit, submitting }) {
  return (
    <AuthForm title="Regístrate" action="Registrarse" registration
      onSubmit={onSubmit} submitting={submitting}>
      <p className="auth__switch">¿Ya eres miembro? <Link to="/signin">Inicia sesión aquí</Link></p>
    </AuthForm>
  );
}
