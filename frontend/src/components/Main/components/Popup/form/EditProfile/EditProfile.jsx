import { useContext, useState } from "react";
import CurrentUserContext from "../../../../../../contexts/CurrentUserContext.js";
import ValidatedInput from "../../../../../forms/ValidatedInput.jsx";
import PopupForm from "../PopupForm.jsx";

export default function EditProfile({ onClose }) {
  const { currentUser, handleUpdateUser } = useContext(CurrentUserContext);
  const [name, setName] = useState(currentUser.name);
  const [about, setAbout] = useState(currentUser.about);

  return (
    <PopupForm name="profile-form" label="Guardar" onSave={() => handleUpdateUser({ name: name.trim(), about: about.trim() })} onClose={onClose}>
      <ValidatedInput
        className="popup__input popup__input_type_name"
        type="text"
        name="name"
        value={name}
        onChange={(event) => setName(event.target.value)}
        placeholder="Nombre"
        aria-label="Nombre"
        required
        id="name-input"
        minLength={2}
        maxLength={30}
      />

      <ValidatedInput
        className="popup__input popup__input_type_description"
        type="text"
        name="about"
        value={about}
        onChange={(event) => setAbout(event.target.value)}
        placeholder="Acerca de mí"
        aria-label="Acerca de mí"
        required
        id="description-input"
        minLength={2}
        maxLength={30}
      />

    </PopupForm>
  );
}
