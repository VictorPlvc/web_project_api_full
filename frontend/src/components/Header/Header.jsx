import { Link, useLocation } from "react-router-dom";
import logo from "../../images/logo.svg";

export default function Header({ email, checking, onSignOut }) {
  const isRegister = useLocation().pathname === "/signup";

  return (
    <header className="header">
      <img className="header__logo" src={logo} alt="Alrededor de los EE.UU." />
      {!checking && (
        <nav className="header__session" aria-label="Cuenta">
          {email ? (
            <>
              <span className="header__email">{email}</span>
              <button className="header__session-button" type="button" onClick={onSignOut}>Cerrar sesión</button>
            </>
          ) : (
            <Link className="header__session-link" to={isRegister ? "/signin" : "/signup"}>
              {isRegister ? "Iniciar sesión" : "Regístrate"}
            </Link>
          )}
        </nav>
      )}
    </header>
  );
}
