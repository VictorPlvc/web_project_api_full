import { useContext, useState } from "react";
import CurrentUserContext from "../../../../contexts/CurrentUserContext.js";

export default function Card({ card, onImageClick, onRemoveClick, onLike }) {
  const { currentUser } = useContext(CurrentUserContext);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState("");
  const ownerId = typeof card.owner === "string" ? card.owner : card.owner?._id;
  const isOwner = Boolean(currentUser?._id && ownerId === currentUser._id);

  async function handleLikeClick() {
    setIsSaving(true);
    setError("");
    try {
      await onLike(card);
    } catch {
      setError("No se pudo actualizar el Me gusta. Inténtalo de nuevo.");
    } finally {
      setIsSaving(false);
    }
  }

  const { name, link } = card;
  const isLiked = card.likes.includes(currentUser?._id);
  const likeClass = isLiked ? "card__like-button card__like-button_active" : "card__like-button";

  return (
    <li className="card">
      <button className="card__image-button" type="button" onClick={() => onImageClick(card)}>
        <img className="card__image" src={link} alt={name} />
      </button>
      {isOwner && (
        <button aria-label="Eliminar" className="card__delete-button" type="button" onClick={() => onRemoveClick(card)} />
      )}
      <div className="card__info">
        <h2 className="card__title">{name}</h2>
        <button aria-label="Me gusta" aria-pressed={isLiked} className={likeClass} type="button" disabled={isSaving} onClick={handleLikeClick} />
      </div>
      {error && <p className="card__error" role="alert">{error}</p>}
    </li>
  );
}
