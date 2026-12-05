import AuthForm from "./AuthForm.jsx";

export default function Login({ onSubmit, submitting }) {
  return <AuthForm title="Iniciar sesión" action="Iniciar sesión"
    onSubmit={onSubmit} submitting={submitting} />;
}
