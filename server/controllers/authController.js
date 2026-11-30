// bcrypt turns passwords into hashes and checks a password against a hash;
const bcrypt = require('bcrypt');
const { SALT_ROUNDS } = require('../config');
const { findUserByEmail, insertUser } = require('../queries/users');
const { setAuthCookie, clearAuthCookie, getUserFromRequest } = require('../middleware/auth');

const signup = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    const existingUser = await findUserByEmail(email);
    if (existingUser) {
      return res.status(409).json({ error: 'An account with this email already exists.' });
    }

    const hashedPassword = await bcrypt.hash(password, SALT_ROUNDS);
    const user = await insertUser(email, hashedPassword);

    setAuthCookie(res, user.id);
    res.status(201).json({ email: user.email });
  } catch (error) {
    next(error);
  }
};

const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    const user = await findUserByEmail(email);
    const isPasswordCorrect = user ? await bcrypt.compare(password, user.hashed_password) : false;

    if (!isPasswordCorrect) {
      return res.status(401).json({ error: 'Wrong email or password.' });
    }

    setAuthCookie(res, user.id);
    res.json({ email: user.email });
  } catch (error) {
    next(error);
  }
};

const getCurrentUser = async (req, res, next) => {
  try {
    const user = await getUserFromRequest(req);
    res.json({ email: user ? user.email : null });
  } catch (error) {
    next(error);
  }
};

const logout = (req, res) => {
  clearAuthCookie(res);
  res.status(204).end();
};

module.exports = { signup, login, getCurrentUser, logout };
