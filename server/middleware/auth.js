// jsonwebtoken creates and checks login tokens (JWT);
const jwt = require('jsonwebtoken');
const { IS_PRODUCTION, JWT_SECRET } = require('../config');
const { findUserById } = require('../queries/users');

const ONE_WEEK_IN_SECONDS = 7 * 24 * 60 * 60;

// Cookie settings: keep the login token safe and send it with every request;
const cookieOptions = {
  httpOnly: true, // JavaScript in the browser can't read the cookie;
  secure: IS_PRODUCTION, // On the live site the cookie is sent only over HTTPS;
  sameSite: IS_PRODUCTION ? 'none' : 'lax', // 'none' lets the client and server live on different domains;
  path: '/', // The cookie is sent with every request to the server;
};

const setAuthCookie = (res, userId) => {
  const token = jwt.sign({ userId }, JWT_SECRET, { expiresIn: ONE_WEEK_IN_SECONDS });
  res.cookie('token', token, { ...cookieOptions, maxAge: ONE_WEEK_IN_SECONDS * 1000 });
};

const clearAuthCookie = (res) => {
  res.clearCookie('token', cookieOptions);
};

const getUserIdFromToken = (token) => {
  try {
    const payload = jwt.verify(token, JWT_SECRET);
    return payload.userId;
  } catch (error) {
    return undefined;
  }
};

const getUserFromRequest = async (req) => {
  const userId = getUserIdFromToken(req.cookies.token);

  if (!userId) {
    return undefined;
  }

  return findUserById(userId);
};

const requireAuth = async (req, res, next) => {
  try {
    const user = await getUserFromRequest(req);

    if (!user) {
      clearAuthCookie(res);
      return res.status(401).json({ error: 'Your session has expired. Please log in again.' });
    }

    req.userId = user.id;
    next();
  } catch (error) {
    next(error);
  }
};

module.exports = {
  setAuthCookie,
  clearAuthCookie,
  getUserFromRequest,
  requireAuth,
};
