import Popup from "../Main/components/Popup/Popup.jsx";

export default function InfoTooltip({ success, onClose }) {
  return (
    <Popup title={success ? "Registro completado" : "No se pudo completar"} onClose={onClose} kind="tooltip">
      <div className="auth-tooltip">
        <span className={`auth-tooltip__icon auth-tooltip__icon_${success ? "success" : "error"}`}
          aria-hidden="true">{success ? "✓" : "×"}</span>
        <p>{success ? "¡Correcto! Ya estás registrado." : "Uy, algo salió mal. Por favor, inténtalo de nuevo."}</p>
      </div>
    </Popup>
  );
}
