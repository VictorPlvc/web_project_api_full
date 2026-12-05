# API de Around

Consulta el [README del proyecto](../README.md) para ejecutar la API y el frontend.

`POST /signup` y `POST /signin` son públicos. Las rutas de usuarios y tarjetas requieren `Authorization: Bearer <JWT>`. El perfil y avatar se actualizan en las rutas `PATCH /users/me` y `PATCH /users/me/avatar`. Los likes se agregan y quitan con `PUT` y `DELETE /cards/:cardId/likes`.
