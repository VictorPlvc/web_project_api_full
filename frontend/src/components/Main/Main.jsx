import { useContext } from "react";
import avatar from "../../images/avatar.jpg";
import CurrentUserContext from "../../contexts/CurrentUserContext.js";
import Card from "./components/Card/Card.jsx";
import Popup from "./components/Popup/Popup.jsx";
import EditAvatar from "./components/Popup/form/Avatar/EditAvatar.jsx";
import EditProfile from "./components/Popup/form/EditProfile/EditProfile.jsx";
import NewCard from "./components/Popup/form/NewCard/NewCard.jsx";
import ImagePopup from "./components/Popup/ImagePopup/ImagePopup.jsx";

import RemoveCard from "./components/Popup/form/RemoveCard/RemoveCard.jsx";

export default function Main({
  cards, popup, onOpenPopup, onClosePopup, onCardLike, onCardDelete,
  onAddPlace, isLoading, error,
}) {
  const { currentUser } = useContext(CurrentUserContext);

  function handleImageClick(card) {
    onOpenPopup({ children: <ImagePopup card={card} /> });
  }

  function handleRemoveCardClick(card) {
    onOpenPopup({ title: "¿Estás seguro?", render: (close) => <RemoveCard onSave={() => onCardDelete(card)} onClose={close} /> });
  }

  return (
    <main className="content">
      <section className="profile">
        <div className="profile__avatar-container">
          <img className="profile__avatar" src={currentUser?.avatar || avatar} alt="Foto de perfil del usuario" />
          <button
            className="profile__avatar-edit-button"
            type="button"
            aria-label="Cambiar foto de perfil"
            disabled={!currentUser}
            onClick={() => onOpenPopup({ title: "Cambiar foto de perfil", render: (close) => <EditAvatar onClose={close} /> })}
          />
        </div>
        <div className="profile__info">
          <h1 className="profile__name">{currentUser?.name}</h1>
          <button
            className="profile__edit-button"
            type="button"
            aria-label="Editar perfil"
            disabled={!currentUser}
            onClick={() => onOpenPopup({ title: "Editar perfil", render: (close) => <EditProfile onClose={close} /> })}
          />
          <p className="profile__description">{currentUser?.about}</p>
        </div>
        <button
          className="profile__add-button"
          type="button"
          aria-label="Añadir tarjeta"
          onClick={() => onOpenPopup({ title: "Nuevo lugar", render: (close) => <NewCard onSave={onAddPlace} onClose={close} /> })}
        />
      </section>
      {isLoading && <p role="status">Cargando…</p>}
      {error && <p role="alert">{error}</p>}
      <section className="elements" aria-label="Lugares">
        <ul className="elements__list">
          {cards.map((card) => (
            <Card
              key={card._id}
              card={card}
              onImageClick={handleImageClick}
              onLike={onCardLike}
              onRemoveClick={handleRemoveCardClick}
            />
          ))}
        </ul>
      </section>
      {popup && (
        <Popup title={popup.title} onClose={onClosePopup}>
          {popup.render ? popup.render(onClosePopup) : popup.children}
        </Popup>
      )}
    </main>
  );
}
