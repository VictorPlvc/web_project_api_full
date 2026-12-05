const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const helmet = require('helmet');
const { frontendOrigin } = require('./config');
const User = require('./models/user');
const { createUser, login } = require('./controllers/users');
const users = require('./routes/users');
const cards = require('./routes/cards');
const auth = require('./middlewares/auth');
const validate = require('./middlewares/validate');
const errorHandler = require('./middlewares/errorHandler');
const { requestLogger } = require('./middlewares/logger');
const { httpError } = require('./utils/requestErrors');

const { PORT = 3000, MONGODB_URI = 'mongodb://127.0.0.1:27017/aroundb' } = process.env;
const app = express();

app.use(requestLogger);
app.use(helmet());
app.use(cors({ origin: frontendOrigin }));
app.use(express.json());

// Prueba de recuperación con PM2 para la revisión. Eliminar después de aprobarse.
app.get('/crash-test', () => {
  setTimeout(() => {
    throw new Error('El servidor va a caer');
  }, 0);
});

app.post('/signup', validate.signup, createUser);
app.post('/signin', validate.signin, login);
app.use('/users', auth, users);
app.use('/cards', auth, cards);
app.use((req, res, next) => next(httpError(404, 'Recurso solicitado no encontrado')));
app.use(errorHandler);

async function start() {
  await mongoose.connect(MONGODB_URI);
  await User.init();
  app.listen(PORT, '127.0.0.1');
}

if (require.main === module) {
  start().catch(async (error) => {
    console.error(error);
    process.exitCode = 1;
    await mongoose.disconnect();
  });
}

module.exports = app;
