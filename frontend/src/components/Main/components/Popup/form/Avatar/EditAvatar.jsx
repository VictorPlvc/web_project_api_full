import { useContext, useRef } from "react";
import CurrentUserContext from "../../../../../../contexts/CurrentUserContext.js";
import ValidatedInput from "../../../../../forms/ValidatedInput.jsx";
import PopupForm from "../PopupForm.jsx";

export default function EditAvatar({ onClose }) {
  const { handleUpdateAvatar } = useContext(CurrentUserContext);
  const avatarInput = useRef(null);

  return (
    <PopupForm name="avatar-form" label="Guardar" onSave={() => handleUpdateAvatar({ avatar: avatarInput.current.value.trim() })} onClose={onClose}>
      <ValidatedInput
        className="popup__input popup__input_type_url"
        type="url"
        name="avatar"
        ref={avatarInput}
        placeholder="Enlace a la imagen"
        aria-label="Enlace a la imagen"
        required
        id="avatar-input"
      />

    </PopupForm>
  );
}
