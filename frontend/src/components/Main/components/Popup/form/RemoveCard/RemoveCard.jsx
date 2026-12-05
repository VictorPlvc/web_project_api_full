import PopupForm from "../PopupForm.jsx";

export default function RemoveCard({ onSave, onClose }) {
  return <PopupForm name="confirm-form" label="Sí, eliminar" onSave={onSave} onClose={onClose} />;
}
