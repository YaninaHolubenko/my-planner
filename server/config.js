require('dotenv').config();

const PORT = process.env.PORT || 8000;
const CLIENT_ORIGIN = process.env.CLIENT_ORIGIN || 'http://localhost:3000';
const DATABASE_URL = process.env.DATABASE_URL;
const JWT_SECRET = process.env.JWT_SECRET;
const IS_PRODUCTION = process.env.NODE_ENV === 'production';
const SALT_ROUNDS = 10;

module.exports = { PORT, CLIENT_ORIGIN, DATABASE_URL, JWT_SECRET, IS_PRODUCTION, SALT_ROUNDS };
