const bcrypt = require('bcrypt');
const { SALT_ROUNDS } = require('../config');
const { findUserById, findUserByEmail, updateUserById, deleteUserById } = require('../queries/users');
const { clearAuthCookie } = require('../middleware/auth');

const updateProfile = async (req, res, next) => {
  try {
    const { currentPassword, newEmail, newPassword } = req.body;

    const user = await findUserById(req.userId);

    const isPasswordCorrect = await bcrypt.compare(currentPassword, user.hashed_password);
    if (!isPasswordCorrect) {
      return res.status(400).json({ error: 'Current password is wrong.' });
    }

    const email = newEmail || user.email;

    if (newEmail && email === user.email && !newPassword) {
      return res.status(400).json({ error: 'This is already your email.' });
    }

    if (email !== user.email) {
      const existingUser = await findUserByEmail(email);
      if (existingUser) {
        return res.status(409).json({ error: 'An account with this email already exists.' });
      }
    }

    const hashedPassword = newPassword
      ? await bcrypt.hash(newPassword, SALT_ROUNDS)
      : user.hashed_password;

    await updateUserById(user.id, email, hashedPassword);

    res.json({ email });
  } catch (error) {
    next(error);
  }
};

const deleteAccount = async (req, res, next) => {
  try {
    await deleteUserById(req.userId);

    clearAuthCookie(res);
    res.status(204).end();
  } catch (error) {
    next(error);
  }
};

module.exports = { updateProfile, deleteAccount };
