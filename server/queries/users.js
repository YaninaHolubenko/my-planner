const pool = require('../db');

const findUserById = async (id) => {
  const result = await pool.query('SELECT * FROM users WHERE id = $1', [id]);
  // Return an object with the user's data, or undefined if not found;
  return result.rows[0];
};

const findUserByEmail = async (email) => {
  const result = await pool.query('SELECT * FROM users WHERE email = $1', [email]);
  // Find the user by email. Return the user object, or undefined;
  return result.rows[0];
};

const insertUser = async (email, hashedPassword) => {
  const result = await pool.query(
    'INSERT INTO users (email, hashed_password) VALUES ($1, $2) RETURNING *',
    [email, hashedPassword],
  );
  // Return an object with the new user's data;
  return result.rows[0];
};

const updateUserById = async (id, email, hashedPassword) => {
  await pool.query(
    'UPDATE users SET email = $1, hashed_password = $2 WHERE id = $3',
    [email, hashedPassword, id],
  );
};

const deleteUserById = async (id) => {
  await pool.query('DELETE FROM users WHERE id = $1', [id]);
};

module.exports = { findUserById, findUserByEmail, insertUser, updateUserById, deleteUserById };
