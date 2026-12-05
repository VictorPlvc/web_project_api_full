// Clase Api: contiene todas las solicitudes al servidor
export default class Api {
  constructor({ baseUrl, headers }) {
    this._baseUrl = baseUrl;
    this._headers = headers;
  }

  // Comprueba la respuesta del servidor
  async _checkResponse(res) {
    if (res.ok) {
      if (res.status === 204) return null;
      const result = await res.json();
      return result?.data ?? result;
    }
    // si el servidor devuelve un error, rechaza el promise
    throw Object.assign(new Error(`Error: ${res.status}`), { status: res.status });
  }

  // Hace una solicitud al servidor y comprueba la respuesta
  _request(endpoint, options = {}) {
    return fetch(`${this._baseUrl}${endpoint}`, {
      headers: this._headers,
      ...options,
    }).then(this._checkResponse);
  }

  getUserInfo() {
    return this._request("/users/me");
  }

  getCardList() {
    return this._request("/cards");
  }

  // Devuelve la información del usuario y las tarjetas iniciales a la vez
  getAppInfo() {
    return Promise.all([this.getUserInfo(), this.getCardList()]);
  }

  setUserInfo({ name, about }) {
    return this._request("/users/me", {
      method: "PATCH",
      body: JSON.stringify({ name, about }),
    });
  }

  setUserAvatar({ avatar }) {
    return this._request("/users/me/avatar", {
      method: "PATCH",
      body: JSON.stringify({ avatar }),
    });
  }

  addCard({ name, link }) {
    return this._request("/cards", {
      method: "POST",
      body: JSON.stringify({ name, link }),
    });
  }

  deleteCard(cardId) {
    return this._request(`/cards/${cardId}`, {
      method: "DELETE",
    });
  }

  // Añade o elimina el "me gusta" según el estado actual
  changeLikeCardStatus(cardId, shouldLike) {
    return this._request(`/cards/${cardId}/likes`, {
      method: shouldLike ? "PUT" : "DELETE",
    });
  }
}
