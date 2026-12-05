# Alrededor de los EE. UU. · Proyecto 19

Aplicación full stack para registrarse, iniciar sesión, editar el perfil y el avatar, y compartir fotos con likes. Es la versión final del proyecto «Alrededor de los EE. UU.» del bootcamp de Desarrollo Web de TripleTen.

**Aplicación:** https://victor-around19.chickenkiller.com
**API:** https://victor-around19-api.chickenkiller.com

## Funcionalidad

- Registro e inicio de sesión con correo y contraseña. La contraseña se guarda como hash con bcrypt.
- Sesión con JWT válido por 7 días, guardado en `localStorage` y enviado en el encabezado `Authorization`.
- Rutas protegidas: sin sesión, la app redirige a `/signin`, y la API responde 401 sin un token válido.
- Edición de nombre, descripción y avatar del usuario.
- Creación y eliminación de tarjetas. Solo el autor puede borrar una tarjeta; si otra persona lo intenta, la API responde 403.
- Likes y quitar likes.
- Validación de solicitudes con Celebrate/Joi y `validator.isURL` para los enlaces.
- Manejo centralizado de errores: 400, 401, 403, 404, 409 y 500, siempre con un único campo `message`.
- Registros en JSON de solicitudes (`request.log`) y errores (`error.log`).

## Tecnologías y técnicas

- **Frontend:** React, React Router, Context, Vite, CSS con metodología BEM.
- **Backend:** Node.js, Express, MongoDB, Mongoose, bcryptjs, jsonwebtoken, Celebrate, validator, Helmet, CORS, dotenv.
- **Despliegue:** Google Cloud (Debian), NGINX como servidor web y proxy inverso, PM2, certificados HTTPS de Let's Encrypt con Certbot, dominio de FreeDNS.
- **Calidad:** ESLint (configuración Airbnb en el backend).

## Ejecutar localmente

Requisitos: Node.js 20.19 o posterior y MongoDB en ejecución.

```sh
cd backend
npm ci
PORT=3001 npm start
```

En otra terminal:

```sh
cd frontend
npm ci
npm run dev
```

Abre http://localhost:3000. El frontend usa http://localhost:3001 como API local. Para ejecutar ESLint, usa `npm run lint` en cada directorio.

## Despliegue

- Aplicación: [victor-around19.chickenkiller.com](https://victor-around19.chickenkiller.com/)
- API: [victor-around19-api.chickenkiller.com](https://victor-around19-api.chickenkiller.com/)

- Compila el frontend con `VITE_API_URL=https://<subdominio-api> npm run build`.
- Configura NGINX para servir `frontend/dist` en el dominio de la aplicación. Usa `try_files $uri $uri/ /index.html` para que React Router gestione las rutas.
- En el subdominio de la API, configura el proxy hacia `127.0.0.1:3000`. Configura HTTPS para ambos nombres con Certbot.
- En `backend/.env` del servidor, establece `NODE_ENV=production`, `FRONTEND_ORIGIN` con la URL HTTPS del frontend y `JWT_SECRET` con una clave aleatoria de al menos 32 caracteres. Define `MONGODB_URI` si la base de datos se encuentra en otra dirección.
- Inicia el backend desde su directorio con `pm2 start app.js --name around-api`. Usa `pm2 startup` y `pm2 save` para restaurar el proceso tras reiniciar el servidor.
- Desde el servidor, `GET /crash-test` en `127.0.0.1:3000` permite comprobar que PM2 reinicia el proceso tras una caída. NGINX bloquea el acceso público a esa ruta.

Las solicitudes y los errores se guardan como JSON en `backend/request.log` y `backend/error.log`. Los registros no incluyen cuerpos ni encabezados. El repositorio excluye estos archivos y las variables privadas.
