const fs = require('fs');
const path = require('path');
const pool = require('../db');

const initDatabase = async () => {
  try {
    const sql = fs.readFileSync(path.join(__dirname, '../db/schema.sql'), 'utf8');

    await pool.query(sql);
    console.log('Database is ready');
  } catch (error) {
    console.error('Database setup failed:', error.message);
    process.exitCode = 1;
  } finally {
    await pool.end();
  }
};

initDatabase();
