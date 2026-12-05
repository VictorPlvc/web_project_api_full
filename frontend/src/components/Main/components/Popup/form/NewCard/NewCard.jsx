import { useState } from "react";
import ValidatedInput from "../../../../../forms/ValidatedInput.jsx";
import PopupForm from "../PopupForm.jsx";

export default function NewCard({ onSave, onClose }) {
  const [name, setName] = useState("");
  const [link, setLink] = useState("");

  return (
    <PopupForm name="card-form" label="Crear" onSave={() => onSave({ name: name.trim(), link: link.trim() })} onClose={onClose}>
      <ValidatedInput
        className="popup__input popup__input_type_card-name"
        type="text"
        name="name"
        value={name}
        onChange={(event) => setName(event.target.value)}
        placeholder="Título"
        aria-label="Título"
        required
        id="card-name-input"
        minLength={2}
        maxLength={30}
      />

      <ValidatedInput
        className="popup__input popup__input_type_url"
        type="url"
        name="link"
        value={link}
        onChange={(event) => setLink(event.target.value)}
        placeholder="Enlace a la imagen"
        aria-label="Enlace a la imagen"
        required
        id="url-input"
      />

    </PopupForm>
  );
}
