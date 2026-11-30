const { Pool, types } = require('pg');
const { DATABASE_URL } = require('./config');

// Keep task due dates as "YYYY-MM-DD" text, so they don't shift by a day in the calendar;
const DATE_TYPE_ID = 1082;

types.setTypeParser(DATE_TYPE_ID, (value) => value);

/* Pool keeps a few database connections ready to reuse.
SSL comes from the database address (sslmode=require in DATABASE_URL); */
const pool = new Pool({
  connectionString: DATABASE_URL,
});

pool.on('error', (error) => {
  console.error('Database connection error:', error.message);
});

module.exports = pool;
