import { useEffect } from "react";

export default function Popup({ title, children, onClose, kind }) {
  useEffect(() => {
    function handleKeyDown(event) {
      if (event.key === "Escape") onClose();
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  function handleOverlayClick(event) {
    if (event.target === event.currentTarget) onClose();
  }

  return (
    <div
      className={title ? `popup popup_opened${kind ? ` popup_type_${kind}` : ""}` : "popup popup_opened popup_type_image"}
      onClick={handleOverlayClick}
    >
      <div
        className={title ? "popup__container" : "popup__figure"}
        role="dialog"
        aria-modal="true"
        aria-label={title || "Vista ampliada"}
      >
        <button
          aria-label="Cerrar"
          className="popup__close-button"
          type="button"
          onClick={onClose}
          autoFocus
        />
        {title && kind !== "tooltip" && <h2 className="popup__title">{title}</h2>}
        {children}
      </div>
    </div>
  );
}
