const session = require('express-session');
const PostgresSessionStore = require('connect-pg-simple')(session);

const SESSION_COOKIE_NAME = 'sweety.sid';
const sessionCookieOptions = {
  httpOnly: true,
  sameSite: 'lax',
  secure: process.env.NODE_ENV === 'production',
  path: '/',
};

function createSessionMiddleware() {
  const secret = process.env.SESSION_SECRET;

  if (!secret) {
    throw new Error('SESSION_SECRET is required for authentication.');
  }

  return session({
    name: SESSION_COOKIE_NAME,
    secret,
    store: new PostgresSessionStore({
      conString: process.env.DATABASE_URL,
      createTableIfMissing: true,
    }),
    resave: false,
    saveUninitialized: false,
    cookie: { ...sessionCookieOptions, maxAge: 24 * 60 * 60 * 1000 },
  });
}

function requireAuthentication(req, res, next) {
  if (req.session?.userId == null) {
    return res.status(401).json({ message: 'Authentication required.' });
  }

  return next();
}

module.exports = { createSessionMiddleware, requireAuthentication, SESSION_COOKIE_NAME, sessionCookieOptions };
