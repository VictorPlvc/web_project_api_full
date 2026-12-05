require('dotenv').config({ quiet: true });

const { NODE_ENV, JWT_SECRET, FRONTEND_ORIGIN } = process.env;

if (NODE_ENV === 'production' && (!JWT_SECRET || JWT_SECRET.length < 32)) {
  throw new Error('Define JWT_SECRET con al menos 32 caracteres.');
}

module.exports = {
  jwtSecret: JWT_SECRET || 'around-local-development-secret-not-for-production',
  frontendOrigin: FRONTEND_ORIGIN || 'http://localhost:3000',
};
