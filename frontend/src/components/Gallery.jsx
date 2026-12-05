import { useEffect, useState } from "react";
import Main from "./Main/Main.jsx";
import Footer from "./Footer/Footer.jsx";
import CurrentUserContext from "../contexts/CurrentUserContext.js";

export default function Gallery({ api, user }) {
  const [currentUser, setCurrentUser] = useState(user);
  const [cards, setCards] = useState([]);
  const [popup, setPopup] = useState(null);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let active = true;
    Promise.allSettled([api.getUserInfo(), api.getCardList()])
      .then(([profile, cardList]) => {
        if (!active) return;
        if (profile.status === "fulfilled") setCurrentUser((previous) => ({ ...previous, ...profile.value }));
        if (cardList.status === "fulfilled") setCards(cardList.value);
        else setError("No se pudieron cargar las tarjetas. Revisa la conexión o recarga la página.");
      })
      .catch(() => {
        if (!active) return;
        setError("No se pudieron cargar los datos. Revisa la conexión y recarga la página.");
      })
      .finally(() => {
        if (active) setIsLoading(false);
      });
    return () => { active = false; };
  }, [api]);

  async function handleUpdateUser(data) {
    const profile = await api.setUserInfo(data);
    setCurrentUser((previous) => ({ ...previous, ...profile }));
  }

  async function handleUpdateAvatar(data) {
    const profile = await api.setUserAvatar(data);
    setCurrentUser((previous) => ({ ...previous, ...profile }));
  }

  async function handleAddPlaceSubmit(data) {
    const card = await api.addCard(data);
    setCards((previousCards) => [card, ...previousCards]);
  }

  async function handleCardLike(card) {
    const liked = card.likes.includes(currentUser._id);
    const updatedCard = await api.changeLikeCardStatus(card._id, !liked);
    setCards((previousCards) => previousCards.map((item) =>
      item._id === updatedCard._id ? updatedCard : item
    ));
  }

  async function handleCardDelete(card) {
    await api.deleteCard(card._id);
    setCards((previousCards) => previousCards.filter((item) => item._id !== card._id));
  }

  function handleClosePopup() {
    setPopup((currentPopup) => currentPopup === popup ? null : currentPopup);
  }

  return (
    <CurrentUserContext.Provider value={{ currentUser, handleUpdateUser, handleUpdateAvatar }}>
      <Main
        cards={cards}
        popup={popup}
        onOpenPopup={setPopup}
        onClosePopup={handleClosePopup}
        onCardLike={handleCardLike}
        onCardDelete={handleCardDelete}
        onAddPlace={handleAddPlaceSubmit}
        isLoading={isLoading}
        error={error}
      />
      <Footer />
    </CurrentUserContext.Provider>
  );
}
